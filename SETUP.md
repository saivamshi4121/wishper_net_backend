# WhisperNet Backend Setup Guide

## 🚀 Quick Start

### Option 1: Using the Startup Scripts (Recommended)
1. **Windows Batch File**: Double-click `start.bat`
2. **PowerShell**: Right-click `start.ps1` → "Run with PowerShell"

### Option 2: Manual Setup
1. Open terminal/command prompt
2. Navigate to the backend directory: `cd whispernet-backend`
3. Install dependencies: `npm install`
4. Start the server: `npm run dev`

## 📋 Prerequisites

- **Node.js**: Version 14 or higher
- **npm**: Usually comes with Node.js
- **Git**: For version control

## 🔧 Installation Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Verify Installation
```bash
npm test
```
This should show blockchain creation and validation tests.

### 3. Start the Server
```bash
npm run dev
```

The server will start on port 3001 with auto-reload enabled.

## 🧪 Testing the Backend

### Test Blockchain Functions
```bash
npm test
```

### Test Server Endpoints
```bash
npm run test-server
```

## 🌐 API Endpoints

Once the server is running, you can access:

- **Health Check**: http://localhost:3001/
- **Get Blockchain**: http://localhost:3001/blockchain
- **Sync Blockchain**: POST http://localhost:3001/sync

## 📁 Project Structure

```
whispernet-backend/
├── index.js                 # Main server file
├── utils/
│   └── blockchain.js        # Blockchain utilities
├── sample-blockchain.json   # Example data
├── test.js                  # Blockchain tests
├── test-server.js           # Server endpoint tests
├── start.bat                # Windows startup script
├── start.ps1                # PowerShell startup script
├── package.json             # Dependencies
└── README.md                # Detailed documentation
```

## 🚨 Troubleshooting

### Common Issues

1. **Port Already in Use**
   - Change port in `index.js`: `const PORT = process.env.PORT || 3002`
   - Or kill process using port 3001

2. **Dependencies Issues**
   - Delete `node_modules` folder
   - Run `npm install` again

3. **Server Won't Start**
   - Check Node.js version: `node --version`
   - Ensure you're in the correct directory
   - Check for syntax errors in console output

### Error Messages

- **"Missing parameter name"**: This was fixed by downgrading Express to v4
- **"ENOENT"**: File not found - check directory structure
- **"EADDRINUSE"**: Port already in use

## 🔒 Security Notes

- The backend includes comprehensive validation
- All blockchain data is cryptographically verified
- Input sanitization prevents injection attacks
- File-based storage is suitable for development

## 📊 Monitoring

The server provides:
- Console logging for all operations
- Health check endpoint
- Blockchain statistics
- Error tracking and reporting

## 🚀 Next Steps

1. **Frontend Integration**: Connect your React frontend
2. **Database**: Consider upgrading to SQLite or MongoDB
3. **Authentication**: Add user authentication system
4. **Encryption**: Implement end-to-end message encryption

## 📞 Support

If you encounter issues:
1. Check the console output for error messages
2. Verify all dependencies are installed
3. Ensure Node.js version is compatible
4. Check the README.md for detailed information

---

**Happy Coding! 🎉**
