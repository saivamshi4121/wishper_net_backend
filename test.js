const { createGenesisBlock, addBlock, verifyBlockchainIntegrity, getBlockchainStats } = require('./utils/blockchain');

// Test blockchain functionality
console.log('🧪 Testing WhisperNet Blockchain Backend...\n');

// Create a genesis block
console.log('1. Creating genesis block...');
const genesisBlock = createGenesisBlock();
console.log('✅ Genesis block created:', {
    index: genesisBlock.index,
    senderId: genesisBlock.senderId,
    message: genesisBlock.message,
    hash: genesisBlock.hash.substring(0, 16) + '...'
});

// Create a blockchain array
let blockchain = [genesisBlock];

// Add some test blocks
console.log('\n2. Adding test blocks...');
const testMessages = [
    { sender: 'alice@whispernet.com', message: 'Hello everyone! This is my first message.' },
    { sender: 'bob@whispernet.com', message: 'Hi Alice! Welcome to WhisperNet!' },
    { sender: 'charlie@whispernet.com', message: 'This blockchain messaging is really cool!' }
];

testMessages.forEach((msg, index) => {
    const newBlock = addBlock(blockchain, msg.sender, msg.message);
    blockchain.push(newBlock);
    console.log(`✅ Block ${newBlock.index} added:`, {
        sender: newBlock.senderId,
        message: newBlock.message.substring(0, 30) + '...',
        hash: newBlock.hash.substring(0, 16) + '...'
    });
});

// Verify blockchain integrity
console.log('\n3. Verifying blockchain integrity...');
const integrityCheck = verifyBlockchainIntegrity(blockchain);
if (integrityCheck.valid) {
    console.log('✅ Blockchain integrity verified successfully!');
} else {
    console.log('❌ Blockchain integrity check failed:', integrityCheck.error);
}

// Get blockchain statistics
console.log('\n4. Blockchain statistics:');
const stats = getBlockchainStats(blockchain);
console.log(`   📊 Total blocks: ${stats.totalBlocks}`);
console.log(`   👥 Unique senders: ${stats.uniqueSenders}`);
console.log(`   💬 Total messages: ${stats.totalMessages}`);
console.log(`   📏 Average message length: ${stats.averageMessageLength} characters`);

// Test data for API sync
console.log('\n5. Sample blockchain data for API testing:');
console.log('   You can use this data to test the /sync endpoint:');
console.log('   POST http://localhost:3001/sync');
console.log('   Content-Type: application/json');
console.log('\n   Request body:');
console.log(JSON.stringify({ blockchain }, null, 2));

console.log('\n🎉 Backend testing completed!');
console.log('🚀 Start the server with: npm run dev');
console.log('🔗 Test endpoints at: http://localhost:3001/');
