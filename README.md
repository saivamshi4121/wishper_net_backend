# WhisperNet Backend

A blockchain-based messaging system backend built with Node.js and Express.

## Features

- **Blockchain Data Model**: Secure message storage using blockchain technology
- **Data Integrity**: Cryptographic hashing and digital signatures for message verification
- **Sync Endpoint**: Synchronize blockchain data across multiple clients
- **Validation**: Comprehensive validation of blockchain integrity
- **Storage**: File-based persistence with in-memory caching
- **Health Monitoring**: Built-in health check endpoint

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Navigate to the backend directory:
   ```bash
   cd whispernet-backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on port 3001 by default. You can change this by setting the `PORT` environment variable.

## API Endpoints

### 1. Health Check
- **GET** `/`
- **Description**: Check if the server is running and get basic status information
- **Response**: Server status, timestamp, and current blockchain length

### 2. Blockchain Sync
- **POST** `/sync`
- **Description**: Synchronize blockchain data with the server
- **Request Body**:
  ```json
  {
    "blockchain": [
      {
        "index": 0,
        "timestamp": "2024-01-01T00:00:00.000Z",
        "senderId": "user@example.com",
        "message": "Hello World",
        "previousHash": "0000000000000000000000000000000000000000000000000000000000000000",
        "signature": "abc123...",
        "hash": "def456..."
      }
    ]
  }
  ```
- **Response**: Success status and blockchain update information

### 3. Get Blockchain
- **GET** `/blockchain`
- **Description**: Retrieve the current blockchain data
- **Response**: Complete blockchain array and metadata

## Blockchain Data Structure

Each block in the blockchain contains:

```json
{
  "index": 0,                    // Block position in the chain
  "timestamp": "2024-01-01T00:00:00.000Z",  // ISO timestamp
  "senderId": "user@example.com",            // Sender identifier
  "message": "Message content",              // Encrypted or plaintext message
  "previousHash": "abc123...",              // Hash of previous block
  "signature": "def456...",                 // Digital signature
  "hash": "ghi789..."                       // Current block hash
}
```

## Validation Features

- **Block Structure**: Ensures all required fields are present
- **Hash Linking**: Verifies each block links to the previous one
- **Digital Signatures**: Validates message authenticity
- **Timestamp Order**: Ensures chronological consistency
- **Data Integrity**: Prevents tampering through cryptographic verification

## Storage

The backend uses a hybrid storage approach:
- **In-Memory**: Fast access for active operations
- **File Storage**: Persistent storage in `blockchain.json`
- **Automatic Persistence**: Changes are automatically saved to disk

## Security Features

- **SHA-256 Hashing**: Cryptographically secure block identification
- **Digital Signatures**: Message authenticity verification
- **Hash Chaining**: Tamper-evident data structure
- **Input Validation**: Comprehensive request validation

## Error Handling

The API provides detailed error messages for:
- Invalid blockchain data
- Missing required fields
- Hash mismatches
- Signature verification failures
- Server errors

## Development

### Project Structure
```
whispernet-backend/
├── index.js              # Main server file
├── utils/
│   └── blockchain.js     # Blockchain utility functions
├── sample-blockchain.json # Example blockchain data
├── package.json          # Dependencies and scripts
└── README.md            # This file
```

### Adding New Features
1. Extend the blockchain utility functions in `utils/blockchain.js`
2. Add new routes in `index.js`
3. Update validation logic as needed
4. Test with the provided sample data

## Testing

You can test the API endpoints using tools like:
- **Postman**: Import the endpoints and test with sample data
- **cURL**: Command-line testing
- **Frontend Integration**: Connect with the WhisperNet frontend

### Sample cURL Commands

**Health Check:**
```bash
curl http://localhost:3001/
```

**Get Blockchain:**
```bash
curl http://localhost:3001/blockchain
```

**Sync Blockchain:**
```bash
curl -X POST http://localhost:3001/sync \
  -H "Content-Type: application/json" \
  -d @sample-blockchain.json
```

## Environment Variables

- `PORT`: Server port (default: 3001)
- `NODE_ENV`: Environment mode (development/production)

## Contributing

1. Follow the existing code structure
2. Add proper error handling
3. Include validation for new features
4. Update documentation as needed

## License

ISC License
