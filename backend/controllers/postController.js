const Post = require('../models/Post');
const Connection = require('../models/Connection');
const cloudinary = require('cloudinary').v2;

//get one post
exports.getPost = async (req, res) => {
    const { id } = req.params;

    try {
        const post = await Post.findById(id).populate('author', 'name avatar');

        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        res.status(200).json({ message: "Post fetched successfully", post });

    } catch (error) {
        console.log("Error: ", error.message);
        res.status(500).json({ message: 'Server Error' });
    }
}

//get all posts
exports.getPosts = async (req, res) => {
    const { userId } = req.query;

    try {
        let posts;
        if (userId) {
            posts = await Post.find({ author: userId }).populate("author", "name avatar").sort({ createdAt: -1 });
        } else {
            posts = await Post.find().populate("author", "name avatar").sort({ createdAt: -1 });
        }

        if (!posts) {
            return res.status(404).json({ message: "No posts found", posts });
        }

        res.status(200).json({ message: "Posts fetched successfully", posts });

    } catch (error) {
        console.log("Error: ", error.message);
        res.status(500).json({ message: 'Server Error' });
    }
}

//get feed
exports.getFeed = async (req, res) => {
    try {
        // get connections ids
        const connections = await Connection.find({
            status: 'accepted',
            $or: [
                { requester: req.user.id },
                { recipient: req.user.id }
            ]
        });

        let connectionsIds = connections.map(conn => {
            const isRequester = conn.requester.toString() === req.user.id.toString();
            const otherUser = isRequester ? conn.recipient : conn.requester;
            return otherUser.toString();
        });
        connectionsIds.push(req.user.id.toString());
        
        // get feed
        const posts = await Post.find().populate("author", "name avatar").sort({ createdAt: -1 });
  
        const feed = posts.filter(post => connectionsIds.includes(post.author.id.toString()));
        if (!feed) {
            return res.status(404).json({ message: "No posts found" });
        }

        res.status(200).json({ message: "Posts fetched successfully", posts: feed });

    } catch (error) {
        console.log("Error: ", error.message);
        res.status(500).json({ message: 'Server Error' });
    }
}

//create post
exports.createPost = async (req, res) => {
    try {
        const { text } = req.body;
        const authorId = req.user.id;
        const file = req.file;

        if (!text) {
            return res.status(400).json({ message: "Text is required" });
        }

        let fileData = {};
        if (file) {
            const result = await cloudinary.uploader.upload(req.file.path, {
                folder: 'posts',
                resource_type: 'auto'
            });

            fileData = {
                url: result.secure_url,
                public_id: result.public_id,
                fileType: result.resource_type,
                fileName: req.file.originalname
            }
        }

        let newPost = await Post.create({
            author: authorId,
            text,
            file: fileData
        });
        newPost = await newPost.populate('author', 'name avatar');

        res.status(201).json({ message: "Post created successfully", post: newPost });

    } catch (error) {
        console.log("Error: ", error.message);
        res.status(500).json({ message: 'Server Error' });
    }
}

//edit post
exports.editPost = async (req, res) => {
    try {
        const { id } = req.params;

        const post = await Post.findById(id);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        if (req.user.id !== post.author.toString()) {
            return res.status(403).json({ message: "Unauthorized to edit this post" });
        }

        const { text } = req.body;

        if (!text) {
            return res.status(400).json({ message: "Text is required" });
        }

        post.text = text;
        await post.save()

        res.status(200).json({ message: "Post updated successfully", post });

    } catch (error) {
        console.log("Error: ", error.message);
        res.status(500).json({ message: 'Server Error' });
    }
}

//delete post
exports.deletePost = async (req, res) => {
    const { id } = req.params;

    try {
        const post = await Post.findById(id);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        if (req.user.role !== 'admin' && req.user.id !== post.author.toString()) {
            return res.status(403).json({ message: "Unauthorized to delete this post" });
        }

        await Post.findByIdAndDelete(id);
        res.status(204).json({ message: "Post deleted successfully" });

    } catch (error) {
        console.log("Error: ", error.message);
        res.status(500).json({ message: 'Server Error' });
    }
}