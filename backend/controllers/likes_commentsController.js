const Post = require('../models/Post');
const Comment = require('../models/Comment');

//like a post
exports.likePost = async (req, res) => {
    const { id } = req.params;

    try {
        const post = await Post.findById(id);

        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        if (post.likes.includes(req.user.id)) {
            return res.status(400).json({ message: 'Post already liked' });
        }

        post.likes.unshift(req.user.id);
        await post.save()

        res.status(200).json({ message: "Post liked", likesCount: post.likes.length });

    } catch (error) {
        console.log("Error: ", error.message);
        res.status(500).json({ message: 'Server Error' });
    }
}

//unlike a post
exports.unlikePost = async (req, res) => {
    const { id } = req.params;

    try {
        const post = await Post.findById(id);

        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        if (!post.likes.includes(req.user.id)) {
            return res.status(400).json({ message: 'Post not liked' });
        }

        post.likes = post.likes.filter(userId => userId.toString() !== req.user.id);
        await post.save();

        res.status(200).json({ message: "Post unliked", likesCount: post.likes.length });

    } catch (error) {
        console.log("Error: ", error.message);
        res.status(500).json({ message: 'Server Error' });
    }
}

//get comments
exports.getComments = async (req, res) => {
    try {
        const { postId } = req.params;

        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        const comments = await Comment.find({post: postId}).populate("commentor", "name avatar");

        if (!comments) {
            return res.status(404).json({ message: "No comments found", comments });
        }

        res.status(200).json({ message: "Comments fetched successfully", comments });

    } catch (error) {
        console.log("Error: ", error.message);
        res.status(500).json({ message: 'Server Error' });
    }
}

//add comment
exports.addComment = async (req, res) => {
    try {
        const { postId } = req.params;
        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        const { text } = req.body;
        const commentor = req.user.id;

        if (!text) {
            return res.status(400).json({ message: "Text is required" });
        }

        const newComment = await Comment.create({
            commentor,
            text,
            post: postId
        });
        newComment.populate("commentor", "name avatar");
        post.comments.unshift(newComment.id);
        await post.save();

        res.status(201).json({ message: "Comment added", newComment });

    } catch (error) {
        console.log("Error: ", error.message);
        res.status(500).json({ message: 'Server Error' });
    }
}

//edit comment
exports.editComment = async (req, res) => {
    try {
        const { postId, commentId } = req.params;
        
        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        const comment = await Comment.findById(commentId).populate("commentor", "name avatar");
        if (!comment) {
            return res.status(404).json({ message: "Comment not found" });
        }

        if (req.user.id !== comment.commentor._id.toString()) {
            return res.status(403).json({ message: "Unauthorized to edit this comment" });
        }

        const { text } = req.body;

        if (!text) {
            return res.status(400).json({ message: "Text is required" });
        }

        comment.text = text;
        await comment.save();

        res.status(200).json({ message: "Comment updated successfully", comment });

    } catch (error) {
        console.log("Error: ", error.message);
        res.status(500).json({ message: 'Server Error' });
    }
}

//delete comment
exports.deleteComment = async (req, res) => {
    try {
        const { postId, commentId } = req.params;
        
        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        const comment = await Comment.findById(commentId);
        if (!comment) {
            return res.status(404).json({ message: "Comment not found" });
        }

        if (req.user.role !== 'admin' && req.user.id !== comment.commentor.toString()) {
            return res.status(403).json({ message: "Unauthorized to delete this comment" });
        }

        await Comment.findByIdAndDelete(commentId);
        res.status(204).json({ message: "Comment deleted" });

    } catch (error) {
        console.log("Error: ", error.message);
        res.status(500).json({ message: 'Server Error' });
    }
}