const User = require('../models/User');
const Connection = require('../models/Connection');

//get connections
exports.getConnections = async (req, res) => {
    try {
        const { userId } = req.params;

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const connections = await Connection.find({
            $or: [
                { requester: userId, status: 'accepted' },
                { recipient: userId, status: 'accepted' },
                { recipient: userId, status: 'pending' }
            ]
        })
            .populate("requester", "name avatar")
            .populate("recipient", "name avatar");

        if (!connections) {
            return res.status(404).json({ message: "No connections", connections });
        }

        const connectionsRefined = connections.map(conn => {
            const isRequester = conn.requester.id.toString() === req.user.id.toString();
            const otherUser = isRequester ? conn.recipient : conn.requester;
            return {
                _id: conn._id,
                user: otherUser,
                status: conn.status
            }
        })

        res.status(200).json({ message: "Connections fetched", connections: connectionsRefined });

    } catch (error) {
        console.log("Error: ", error.message);
        res.status(500).json({ message: 'Server Error' });
    }
}

//find people
exports.findPeople = async (req, res) => {
    try {
        const connections = await Connection.find({
            $or: [
                { requester: req.user.id },
                { recipient: req.user.id }
            ]
        })
        
        const excluded = connections
            .filter(conn => conn.status === 'accepted' || (conn.recipient.toString() === req.user.id && conn.status === 'pending'))
            .map(conn => conn.requester.toString() === req.user.id ? conn.recipient : conn.requester);

        const people = await User.find({
            _id: { $nin: [...excluded, req.user.id] }
        });

        // sent requests
        const sentRequests = connections
            .filter(conn => conn.requester.toString() === req.user.id && conn.status === 'pending')
            .map(conn => conn.recipient.toString());

        const peopleWithStatus = people.map(person => ({
            ...person.toObject(),
            status: sentRequests.includes(person._id.toString()) ? 'requestSent': 'noConn' 
        }));

        res.status(200).json({ message: "People fetched", people: peopleWithStatus });

    } catch (error) {
        console.log("Error: ", error.message);
        res.status(500).json({ message: 'Server Error' });
    }
}

//get pending requests
exports.getPendingRequests = async (req, res) => {
    try {
        const connections = await Connection.find({
            status: 'pending',
            recipient: req.user.id
        })
            .populate("requester", "name avatar")

        res.status(200).json({ message: "Pending requests fetched", connections });

    } catch (error) {
        console.log("Error: ", error.message);
        res.status(500).json({ message: 'Server Error' });
    }
}

//add connection / send request
exports.addConnection = async (req, res) => {
    try {
        const { recipientId } = req.params;
        const recipient = await User.findById(recipientId);
        if (!recipient) {
            return res.status(404).json({ message: "User not found" });
        }

        const newConnection = await Connection.create({
            recipient: recipientId,
            requester: req.user.id
        });

        res.status(201).json({ message: "Request sent", connection: newConnection });

    } catch (error) {
        console.log("Error: ", error.message);
        res.status(500).json({ message: 'Server Error' });
    }
}

//accept connection
exports.acceptConnection = async (req, res) => {
    try {
        const { connectionId } = req.params;

        const connection = await Connection.findById(connectionId);
        if (!connection) {
            return res.status(404).json({ message: "Connection not found" });
        }

        if (req.user.id !== connection.recipient.toString()) {
            return res.status(403).json({ message: "Unauthorized to take this action" });
        }

        connection.status = 'accepted';
        await connection.save();

        res.status(200).json({ message: "Request accepted", connection });

    } catch (error) {
        console.log("Error: ", error.message);
        res.status(500).json({ message: 'Server Error' });
    }
}

//delete connection / reject request
exports.deleteConnection = async (req, res) => {
    try {
        const { connectionId } = req.params;

        const connection = await Connection.findById(connectionId);
        if (!connection) {
            return res.status(404).json({ message: "Connection not found" });
        }

        if (req.user.id !== connection.recipient.toString() && req.user.id !== connection.requester.toString()) {
            return res.status(403).json({ message: "Unauthorized to delete this connection" });
        }

        if (connection.status === 'accepted') {
            await Connection.findByIdAndDelete(connectionId);
        } else if (connection.status === 'pending' && req.user.id === connection.recipient.toString()) {
            await Connection.findByIdAndDelete(connectionId);
        }

        res.status(204).json({ message: "Connection deleted" });

    } catch (error) {
        console.log("Error: ", error.message);
        res.status(500).json({ message: 'Server Error' });
    }
}