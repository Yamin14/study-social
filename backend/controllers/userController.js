const User = require('../models/User');
const Connection = require('../models/Connection');
const cloudinary = require('../config/cloudinary');

//get me
exports.getMe = async (req, res) => {
    res.status(200).json({ message: "User fetched successfully", user: req.user });
}

//get one user
exports.getUser = async (req, res) => {
    const { id } = req.params;

    try {
        const user = await User.findById(id).select("-password");

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        //count connections
        const connectionCount = await Connection.countDocuments({
            status: 'accepted',
            $or: [
                { requester: id },
                { recipient: id }
            ]
        });

        res.status(200).json({ 
            message: "User fetched successfully", 
            user: { ...user.toObject(), connectionCount } });

    } catch (error) {
        console.log("Error: ", error.message);
        res.status(500).json({ message: 'Server Error' });
    }
}

//get all users
exports.getUsers = async (req, res) => {
    const { name } = req.query;

    try {
        let users = [];
        if (name) {
            users = await User.find({ name }).select("-password");
        } else {
            users = await User.find().select("-password");
        }

        if (!users) {
            return res.status(404).json({ message: "No users found", users });
        }

        res.status(200).json({ message: "Users fetched successfully", users });

    } catch (error) {
        console.log("Error: ", error.message);
        res.status(500).json({ message: 'Server Error' });
    }
}

//edit user profile
exports.editUser = async (req, res) => {
    const { id } = req.params;
    const { name, bio } = req.body;

    if (req.user.role !== 'admin' && req.user.id !== id) {
        return res.status(403).json({ message: "Unauthorized to delete this user" });
    }

    try {
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // edit dp
        if (req.file) {
            // delete old dp
            if (user.avatarId) {
                await cloudinary.uploader.destroy(user.avatarId);
            }

            // upload new dp
            const uploadResult = await new Promise((resolve, reject) => {
                const stream = cloudinary.uploader.upload_stream(
                    { folder: 'profile_pics' },
                    (error, result) => {
                        if (error) return reject(error);
                        resolve(result);
                    }
                );
                stream.end(req.file.buffer);
            });

            user.avatar = uploadResult.secure_url;
            user.avatarId = uploadResult.public_id;

        }

        // update
        user.name = name;
        user.bio = bio;
        await user.save();

        res.status(200).json({ message: "User updated successfully", user });

    } catch (error) {
        console.log("Error: ", error.message);
        res.status(500).json({ message: 'Server Error' });
    }
}

//delete user
exports.deleteUser = async (req, res) => {
    const { id } = req.params;

    if (req.user.role !== 'admin' && req.user.id !== id) {
        return res.status(403).json({ message: "Unauthorized to delete this user" });
    }

    try {
        const user = await User.findByIdAndDelete(id).select('-password');
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(204).json({ message: "User deleted successfully" });

    } catch (error) {
        console.log("Error: ", error.message);
        res.status(500).json({ message: 'Server Error' });
    }
}