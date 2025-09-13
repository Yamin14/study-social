const express = require("express");
const passport = require('passport');

const {
    register,
    login,
    googleAuth,
    logout
} = require("../controllers/authController");

const router = express.Router();

//local
router.post('/register', register);
router.post('/login', login);

//google
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback', passport.authenticate('google', { session: false, failureRedirect: '/login' }),
    googleAuth);

//logout
router.post('/logout', logout);

module.exports = router;