const crypto = require('crypto');

/**
 * Blockchain utility functions for WhisperNet
 */

// Create a new block
function createBlock(index, senderId, message, previousHash, privateKey = null) {
    const timestamp = new Date().toISOString();
    
    const block = {
        index,
        timestamp,
        senderId,
        message,
        previousHash,
        signature: '',
        hash: ''
    };

    // Generate signature (for demo purposes, using hash as signature)
    // In production, you'd use proper cryptographic signatures
    const dataToSign = JSON.stringify({
        index: block.index,
        timestamp: block.timestamp,
        senderId: block.senderId,
        message: block.message,
        previousHash: block.previousHash
    });
    
    block.signature = crypto.createHash('sha256').update(dataToSign).digest('hex');
    
    // Calculate block hash
    block.hash = calculateBlockHash(block);
    
    return block;
}

// Calculate hash for a block
function calculateBlockHash(block) {
    const blockString = JSON.stringify({
        index: block.index,
        timestamp: block.timestamp,
        senderId: block.senderId,
        message: block.message,
        previousHash: block.previousHash,
        signature: block.signature
    });
    
    return crypto.createHash('sha256').update(blockString).digest('hex');
}

// Create genesis block
function createGenesisBlock() {
    return createBlock(
        0,
        'genesis',
        'Genesis block - Welcome to WhisperNet',
        '0000000000000000000000000000000000000000000000000000000000000000'
    );
}

// Add a new block to the blockchain
function addBlock(blockchain, senderId, message) {
    const previousBlock = blockchain[blockchain.length - 1];
    const newIndex = previousBlock ? previousBlock.index + 1 : 0;
    const previousHash = previousBlock ? previousBlock.hash : '0000000000000000000000000000000000000000000000000000000000000000';
    
    const newBlock = createBlock(newIndex, senderId, message, previousHash);
    return newBlock;
}

// Verify blockchain integrity
function verifyBlockchainIntegrity(blockchain) {
    if (!Array.isArray(blockchain) || blockchain.length === 0) {
        return { valid: false, error: 'Empty or invalid blockchain' };
    }

    // Check genesis block
    if (blockchain[0].index !== 0 || blockchain[0].previousHash !== '0000000000000000000000000000000000000000000000000000000000000000') {
        return { valid: false, error: 'Invalid genesis block' };
    }

    // Check each block
    for (let i = 0; i < blockchain.length; i++) {
        const block = blockchain[i];
        const previousBlock = i > 0 ? blockchain[i - 1] : null;

        // Validate block structure
        if (!validateBlockStructure(block)) {
            return { valid: false, error: `Block ${i} has invalid structure` };
        }

        // Validate hash linkage
        if (previousBlock && block.previousHash !== previousBlock.hash) {
            return { valid: false, error: `Block ${i} has invalid previous hash` };
        }

        // Validate block hash
        const calculatedHash = calculateBlockHash(block);
        if (block.hash !== calculatedHash) {
            return { valid: false, error: `Block ${i} has invalid hash` };
        }

        // Validate signature
        if (!verifyBlockSignature(block)) {
            return { valid: false, error: `Block ${i} has invalid signature` };
        }
    }

    return { valid: true };
}

// Validate block structure
function validateBlockStructure(block) {
    const requiredFields = ['index', 'timestamp', 'senderId', 'message', 'previousHash', 'signature', 'hash'];
    
    for (const field of requiredFields) {
        if (!(field in block) || block[field] === null || block[field] === undefined) {
            return false;
        }
    }

    // Validate types
    if (typeof block.index !== 'number' || block.index < 0) return false;
    if (typeof block.timestamp !== 'string') return false;
    if (typeof block.senderId !== 'string') return false;
    if (typeof block.message !== 'string') return false;
    if (typeof block.previousHash !== 'string') return false;
    if (typeof block.signature !== 'string') return false;
    if (typeof block.hash !== 'string') return false;

    return true;
}

// Verify block signature
function verifyBlockSignature(block) {
    try {
        const dataToVerify = JSON.stringify({
            index: block.index,
            timestamp: block.timestamp,
            senderId: block.senderId,
            message: block.message,
            previousHash: block.previousHash
        });
        
        const expectedSignature = crypto.createHash('sha256').update(dataToVerify).digest('hex');
        return block.signature === expectedSignature;
    } catch (error) {
        return false;
    }
}

// Get blockchain statistics
function getBlockchainStats(blockchain) {
    if (!Array.isArray(blockchain) || blockchain.length === 0) {
        return {
            totalBlocks: 0,
            uniqueSenders: 0,
            totalMessages: 0,
            firstBlock: null,
            lastBlock: null
        };
    }

    const uniqueSenders = new Set(blockchain.map(block => block.senderId)).size;
    const totalMessages = blockchain.reduce((sum, block) => sum + block.message.length, 0);

    return {
        totalBlocks: blockchain.length,
        uniqueSenders,
        totalMessages,
        firstBlock: blockchain[0],
        lastBlock: blockchain[blockchain.length - 1],
        averageMessageLength: Math.round(totalMessages / blockchain.length)
    };
}

// Export functions
module.exports = {
    createBlock,
    calculateBlockHash,
    createGenesisBlock,
    addBlock,
    verifyBlockchainIntegrity,
    validateBlockStructure,
    verifyBlockSignature,
    getBlockchainStats
};
