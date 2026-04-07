const Upload = require('../models/Upload');
const { s3Client } = require('../config/s3');
const { DeleteObjectCommand } = require('@aws-sdk/client-s3');

const getMyFiles = async (req, res) => {
  try {
    const files = await Upload.find({ userId: req.userId, status: 'completed' }).sort({ createdAt: -1 });
    res.status(200).json(files);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteFile = async (req, res) => {
  try {
    const { id } = req.params;
    const file = await Upload.findOne({ _id: id, userId: req.userId });
    if (!file) return res.status(404).json({ error: 'File not found' });

    // Delete from S3
    const deleteParams = {
      Bucket: process.env.AWS_BUCKET_NAME,
      Key: file.s3Key
    };
    await s3Client.send(new DeleteObjectCommand(deleteParams));

    // Delete from DB
    await file.deleteOne();
    
    res.status(200).json({ message: 'File deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const renameFile = async (req, res) => {
  try {
    const { id } = req.params;
    const { newName } = req.body;
    
    if (!newName) return res.status(400).json({ error: 'New name is required' });

    const file = await Upload.findOne({ _id: id, userId: req.userId });
    if (!file) return res.status(404).json({ error: 'File not found' });

    file.fileName = newName;
    await file.save();

    res.status(200).json({ message: 'File renamed successfully', file });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getMyFiles, deleteFile, renameFile };
