const express = require('express');
const router = express.Router();
const uploadController = require('../controllers/uploadController');

router.post('/initiate-upload', uploadController.initiateUpload);
router.post('/get-upload-urls', uploadController.getUploadUrls);
router.post('/upload-progress', uploadController.updateProgress);
router.get('/upload-status', uploadController.getUploadStatus);
router.post('/complete-upload', uploadController.completeUpload);
router.post('/abort-upload', uploadController.abortUpload);

module.exports = router;
