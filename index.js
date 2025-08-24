const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-memory storage for demo (in production, use a proper database)
let blockchain = [];
let connectedPeers = new Map(); // Store connected peer information
let peerMessages = new Map(); // Store messages for each peer

// Blockchain file path
const blockchainFile = path.join(__dirname, 'blockchain.json');

// Load existing blockchain from file
try {
    if (fs.existsSync(blockchainFile)) {
        const data = fs.readFileSync(blockchainFile, 'utf8');
        blockchain = JSON.parse(data);
        console.log('Blockchain loaded from file');
    }
} catch (error) {
    console.error('Error loading blockchain:', error);
}

// Save blockchain to file
function saveBlockchainToFile() {
    try {
        fs.writeFileSync(blockchainFile, JSON.stringify(blockchain, null, 2));
        console.log('Blockchain saved to file');
    } catch (error) {
        console.error('Error saving blockchain:', error);
    }
}

// Generate unique peer ID
function generatePeerId() {
    return 'peer_' + Math.random().toString(36).substr(2, 9);
}

// Health check route
app.get('/', (req, res) => {
    res.json({
        message: 'WhisperNet Backend Running',
        status: 'connected',
        peers: connectedPeers.size,
        blockchainLength: blockchain.length,
        timestamp: new Date().toISOString()
    });
});

// Peer discovery and connection
app.post('/peer/connect', (req, res) => {
    const { peerId, deviceName, location } = req.body;
    
    if (!peerId) {
        return res.status(400).json({ error: 'Peer ID is required' });
    }

    // Store peer information
    connectedPeers.set(peerId, {
        id: peerId,
        deviceName: deviceName || 'Unknown Device',
        location: location || 'Unknown',
        connectedAt: new Date().toISOString(),
        lastSeen: new Date().toISOString(),
        status: 'online'
    });

    // Initialize peer messages if not exists
    if (!peerMessages.has(peerId)) {
        peerMessages.set(peerId, []);
    }

    console.log(`Peer connected: ${peerId} (${deviceName || 'Unknown'})`);
    
    res.json({
        success: true,
        message: 'Peer connected successfully',
        peerId: peerId,
        connectedPeers: Array.from(connectedPeers.values())
    });
});

// Get connected peers
app.get('/peers', (req, res) => {
    const peers = Array.from(connectedPeers.values()).map(peer => ({
        ...peer,
        messageCount: peerMessages.get(peer.id)?.length || 0
    }));
    
    res.json({
        peers: peers,
        totalPeers: peers.length
    });
});

// Send message to specific peer
app.post('/peer/message', (req, res) => {
    const { fromPeerId, toPeerId, message, timestamp } = req.body;
    
    if (!fromPeerId || !toPeerId || !message) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    // Create message block
    const messageBlock = {
        index: blockchain.length,
        timestamp: timestamp || Date.now(),
        senderId: fromPeerId,
        recipientId: toPeerId,
        message: message,
        previousHash: blockchain.length > 0 ? blockchain[blockchain.length - 1].hash : '0',
        signature: `sig_${fromPeerId}_${Date.now()}`,
        hash: `hash_${fromPeerId}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };

    // Add to blockchain
    blockchain.push(messageBlock);
    
    // Store in peer messages
    if (!peerMessages.has(toPeerId)) {
        peerMessages.set(toPeerId, []);
    }
    peerMessages.get(toPeerId).push(messageBlock);

    // Save to file
    saveBlockchainToFile();

    console.log(`Message sent from ${fromPeerId} to ${toPeerId}: ${message.substring(0, 50)}...`);
    
    res.json({
        success: true,
        message: 'Message sent successfully',
        block: messageBlock
    });
});

// Get messages for a specific peer
app.get('/peer/:peerId/messages', (req, res) => {
    const { peerId } = req.params;
    
    if (!peerMessages.has(peerId)) {
        return res.json({ messages: [] });
    }

    const messages = peerMessages.get(peerId);
    res.json({ messages: messages });
});

// Broadcast message to all connected peers
app.post('/peer/broadcast', (req, res) => {
    const { fromPeerId, message, timestamp } = req.body;
    
    if (!fromPeerId || !message) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    const broadcastBlock = {
        index: blockchain.length,
        timestamp: timestamp || Date.now(),
        senderId: fromPeerId,
        recipientId: 'broadcast',
        message: message,
        previousHash: blockchain.length > 0 ? blockchain[blockchain.length - 1].hash : '0',
        signature: `sig_${fromPeerId}_${Date.now()}`,
        hash: `hash_${fromPeerId}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };

    // Add to blockchain
    blockchain.push(broadcastBlock);
    
    // Store in all peer messages
    connectedPeers.forEach((peer, peerId) => {
        if (!peerMessages.has(peerId)) {
            peerMessages.set(peerId, []);
        }
        peerMessages.get(peerId).push(broadcastBlock);
    });

    // Save to file
    saveBlockchainToFile();

    console.log(`Broadcast message from ${fromPeerId}: ${message.substring(0, 50)}...`);
    
    res.json({
        success: true,
        message: 'Broadcast message sent successfully',
        block: broadcastBlock,
        recipients: connectedPeers.size
    });
});

// Peer disconnect
app.post('/peer/disconnect', (req, res) => {
    const { peerId } = req.body;
    
    if (connectedPeers.has(peerId)) {
        const peer = connectedPeers.get(peerId);
        peer.status = 'offline';
        peer.lastSeen = new Date().toISOString();
        
        console.log(`Peer disconnected: ${peerId}`);
        
        res.json({
            success: true,
            message: 'Peer disconnected successfully',
            peerId: peerId
        });
    } else {
        res.status(404).json({ error: 'Peer not found' });
    }
});

// Get blockchain
app.get('/blockchain', (req, res) => {
    res.json({
        blockchain: blockchain,
        length: blockchain.length,
        lastBlock: blockchain.length > 0 ? blockchain[blockchain.length - 1] : null
    });
});

// Sync blockchain (for when peers reconnect)
app.post('/sync', (req, res) => {
    const { peerId, lastKnownBlock } = req.body;
    
    if (!peerId) {
        return res.status(400).json({ error: 'Peer ID is required' });
    }

    // Update peer's last seen time
    if (connectedPeers.has(peerId)) {
        connectedPeers.get(peerId).lastSeen = new Date().toISOString();
    }

    // Find new blocks since last known
    let newBlocks = [];
    if (lastKnownBlock !== undefined && lastKnownBlock < blockchain.length - 1) {
        newBlocks = blockchain.slice(lastKnownBlock + 1);
    } else if (lastKnownBlock === undefined) {
        newBlocks = blockchain;
    }

    res.json({
        success: true,
        newBlocks: newBlocks,
        totalBlocks: blockchain.length,
        lastBlockIndex: blockchain.length - 1
    });
});

// Get peer statistics
app.get('/stats', (req, res) => {
    const totalMessages = blockchain.length;
    const uniqueSenders = new Set(blockchain.map(block => block.senderId)).size;
    const broadcastMessages = blockchain.filter(block => block.recipientId === 'broadcast').length;
    const directMessages = totalMessages - broadcastMessages;

    res.json({
        totalPeers: connectedPeers.size,
        totalMessages: totalMessages,
        uniqueSenders: uniqueSenders,
        broadcastMessages: broadcastMessages,
        directMessages: directMessages,
        onlinePeers: Array.from(connectedPeers.values()).filter(peer => peer.status === 'online').length
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 WhisperNet Backend running on port ${PORT}`);
    console.log(`📱 Bluetooth-like peer-to-peer messaging enabled`);
    console.log(`🔗 No internet required - local network only`);
    console.log(`👥 Connected peers: ${connectedPeers.size}`);
    console.log(`💬 Blockchain blocks: ${blockchain.length}`);
});

// Cleanup disconnected peers every 5 minutes
setInterval(() => {
    const now = new Date();
    const fiveMinutesAgo = new Date(now.getTime() - 5 * 60 * 1000);
    
    connectedPeers.forEach((peer, peerId) => {
        if (new Date(peer.lastSeen) < fiveMinutesAgo) {
            peer.status = 'offline';
        }
    });
}, 5 * 60 * 1000);
