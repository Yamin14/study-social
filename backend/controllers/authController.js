const bcyrpt = require('bcryptjs');
const User = require('../models/User');
const { genToken } = require('../utils/generateToken');

//google login
exports.googleAuth = (req, res) => {
    const token = genToken(req.user.id);
    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000
    });
    res.redirect('http://localhost:5173/auth/callback');
}

//register
exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcyrpt.hash(password, 10);
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword,
            authProvider: 'local'
        });

        const token = genToken(newUser.id);
        let userData = newUser.toObject();
        delete userData.password;

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        }).status(201).json({
            message: 'User created successfully',
            user: userData
        });

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

//login
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: 'Invalid credentials' });
        }

        const isMatch = await bcyrpt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const token = genToken(user._id);
        let userData = user.toObject();
        delete userData.password;

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        }).status(200).json({
            message: 'Logged in successfully',
            user: userData
        });

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

exports.logout = (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict'
    });

    res.status(200).json({ message: 'Logged out successfully' });
}