const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const {
    getPost,
    getPosts,
    getFeed,
    createPost,
    editPost,
    deletePost
} = require('../controllers/postController');

const {
    likePost,
    unlikePost,
    getComments,
    addComment,
    editComment,
    deleteComment
} = require('../controllers/likes_commentsController');

const upload = require('../config/multer');

const router = express.Router();

//posts
router.get('/feed', authMiddleware, getFeed);
router.get('/:id', authMiddleware, getPost);
router.get('/', authMiddleware, getPosts);
router.post('/', authMiddleware, upload.single('file'), createPost);
router.put('/:id', authMiddleware, editPost);
router.delete('/:id', authMiddleware, deletePost);

//likes
router.put('/:id/like', authMiddleware, likePost);
router.put('/:id/unlike', authMiddleware, unlikePost);

//comments
router.get('/:postId/comments', authMiddleware, getComments);
router.post('/:postId/comments', authMiddleware, addComment);
router.put('/:postId/comments/:commentId', authMiddleware, editComment);
router.delete('/:postId/comments/:commentId', authMiddleware, deleteComment);

module.exports = router;