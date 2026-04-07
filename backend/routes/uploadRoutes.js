const express = require('express');
const router = express.Router();
const uploadController = require('../controllers/uploadController');
const authMiddleware = require('../middlewares/auth');

router.use(authMiddleware); // Protect all upload routes

const fileMetadataLogger = (req, res, next) => {
    console.log(`\n[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
    
    // Log relevant metadata based on the route payload
    if (req.body && Object.keys(req.body).length > 0) {
        const { fileName, fileSize, chunkSize, uploadId, partNumber, totalParts } = req.body;
        
        let logMsg = [];
        if (fileName) logMsg.push(`File: ${fileName}`);
        if (fileSize) logMsg.push(`Size: ${fileSize} bytes`);
        if (chunkSize) logMsg.push(`ChunkSize: ${chunkSize} bytes`);
        if (uploadId) logMsg.push(`UploadId: ${uploadId}`);
        if (partNumber) logMsg.push(`PartNumber: ${partNumber}`);
        if (totalParts) logMsg.push(`TotalParts: ${totalParts}`);
        
        if (logMsg.length > 0) {
            console.log(`--> Metadata Logs: ${logMsg.join(' | ')}`);
        } else {
            console.log(`--> Body Keys: ${Object.keys(req.body).join(', ')}`);
        }
    }
    next();
};

router.use(fileMetadataLogger);

router.post('/initiate-upload', uploadController.initiateUpload);
router.post('/get-upload-urls', uploadController.getUploadUrls);
router.post('/upload-progress', uploadController.updateProgress);
router.get('/upload-status', uploadController.getUploadStatus);
router.post('/complete-upload', uploadController.completeUpload);
router.post('/abort-upload', uploadController.abortUpload);

module.exports = router;
