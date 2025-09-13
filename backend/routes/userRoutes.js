const express = require('express');
const passport = require('passport');
const multer = require('multer');
const authMiddleware = require('../middleware/authMiddleware');
const {
    getMe,
    getUser,
    getUsers,
    editUser,
    deleteUser
} = require('../controllers/userController');

const router = express.Router();
const upload = multer({
    storage: multer.memoryStorage()
});

router.get('/me', authMiddleware, getMe);
router.get('/:id', authMiddleware, getUser);
router.get('/', authMiddleware, getUsers);
router.put('/:id', authMiddleware, upload.single('dp'), editUser);
router.delete('/:id', authMiddleware, deleteUser);

module.exports = router;