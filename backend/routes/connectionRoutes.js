const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const {
    getConnections,
    findPeople,
    getPendingRequests,
    addConnection,
    acceptConnection,
    deleteConnection
} = require('../controllers/connectionController');

const router = express.Router();

router.get('/find-people', authMiddleware, findPeople);
router.get('/pending', authMiddleware, getPendingRequests);
router.get('/:userId', authMiddleware, getConnections);
router.post('/:recipientId', authMiddleware, addConnection);
router.put('/:connectionId/accept', authMiddleware, acceptConnection);
router.delete('/:connectionId', authMiddleware, deleteConnection);

module.exports = router;