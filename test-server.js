const http = require('http');

// Test the health check endpoint
function testHealthCheck() {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 3001,
            path: '/',
            method: 'GET'
        };

        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => {
                data += chunk;
            });
            res.on('end', () => {
                try {
                    const response = JSON.parse(data);
                    console.log('✅ Health check successful:', response);
                    resolve(response);
                } catch (error) {
                    console.log('❌ Failed to parse response:', error);
                    reject(error);
                }
            });
        });

        req.on('error', (error) => {
            console.log('❌ Health check failed:', error.message);
            reject(error);
        });

        req.end();
    });
}

// Test the blockchain endpoint
function testBlockchainEndpoint() {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 3001,
            path: '/blockchain',
            method: 'GET'
        };

        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => {
                data += chunk;
            });
            res.on('end', () => {
                try {
                    const response = JSON.parse(data);
                    console.log('✅ Blockchain endpoint successful:', response);
                    resolve(response);
                } catch (error) {
                    console.log('❌ Failed to parse blockchain response:', error);
                    reject(error);
                }
            });
        });

        req.on('error', (error) => {
            console.log('❌ Blockchain endpoint failed:', error.message);
            reject(error);
        });

        req.end();
    });
}

// Test the sync endpoint with sample data
function testSyncEndpoint() {
    return new Promise((resolve, reject) => {
        const sampleBlockchain = [
            {
                "index": 0,
                "timestamp": "2024-01-01T00:00:00.000Z",
                "senderId": "test@whispernet.com",
                "message": "Test message for sync endpoint",
                "previousHash": "0000000000000000000000000000000000000000000000000000000000000000",
                "signature": "test-signature",
                "hash": "test-hash"
            }
        ];

        const postData = JSON.stringify({ blockchain: sampleBlockchain });

        const options = {
            hostname: 'localhost',
            port: 3001,
            path: '/sync',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(postData)
            }
        };

        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => {
                data += chunk;
            });
            res.on('end', () => {
                try {
                    const response = JSON.parse(data);
                    console.log('✅ Sync endpoint response:', response);
                    resolve(response);
                } catch (error) {
                    console.log('❌ Failed to parse sync response:', error);
                    reject(error);
                }
            });
        });

        req.on('error', (error) => {
            console.log('❌ Sync endpoint failed:', error.message);
            reject(error);
        });

        req.write(postData);
        req.end();
    });
}

// Run all tests
async function runTests() {
    console.log('🧪 Testing WhisperNet Backend Server...\n');
    
    try {
        console.log('1. Testing health check endpoint...');
        await testHealthCheck();
        
        console.log('\n2. Testing blockchain endpoint...');
        await testBlockchainEndpoint();
        
        console.log('\n3. Testing sync endpoint...');
        await testSyncEndpoint();
        
        console.log('\n🎉 All server tests completed successfully!');
        console.log('🚀 Server is running and responding correctly.');
        
    } catch (error) {
        console.log('\n❌ Some tests failed. Server may not be running.');
        console.log('💡 Make sure to start the server with: npm run dev');
    }
}

// Wait a bit for server to start, then run tests
setTimeout(runTests, 2000);
