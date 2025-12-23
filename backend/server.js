const express = require('express');
const multer = require('multer');
const path = require('path');
const cors = require('cors');
const fs = require('fs');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = 'uploads/';
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'audio-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ 
    storage: storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('audio/')) {
            cb(null, true);
        } else {
            cb(new Error('Only audio files are allowed!'), false);
        }
    }
});

// Store uploaded files info
let uploadedFiles = [];

// Upload audio endpoint
app.post('/api/upload', upload.single('audio'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No audio file provided' });
        }
        
        const fileInfo = {
            id: Date.now(),
            filename: req.file.filename,
            originalname: req.file.originalname,
            path: req.file.path,
            size: req.file.size,
            mimetype: req.file.mimetype,
            uploadDate: new Date()
        };
        
        uploadedFiles.push(fileInfo);
        
        res.status(201).json({
            message: 'Audio uploaded successfully',
            file: fileInfo
        });
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ error: 'Error uploading file' });
    }
});

// Get all audio files
app.get('/api/audios', (req, res) => {
    try {
        // Return basic info without the full file data
        const filesInfo = uploadedFiles.map(file => ({
            id: file.id,
            filename: file.filename,
            originalname: file.originalname,
            size: file.size,
            mimetype: file.mimetype,
            uploadDate: file.uploadDate
        }));
        
        res.json(filesInfo);
    } catch (error) {
        console.error('Error fetching audio files:', error);
        res.status(500).json({ error: 'Error fetching audio files' });
    }
});

// Get specific audio file
app.get('/api/audio/:id', (req, res) => {
    try {
        const file = uploadedFiles.find(f => f.id === parseInt(req.params.id));
        
        if (!file) {
            return res.status(404).json({ error: 'Audio file not found' });
        }
        
        res.sendFile(path.join(__dirname, file.path));
    } catch (error) {
        console.error('Error fetching audio file:', error);
        res.status(500).json({ error: 'Error fetching audio file' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
