const { 
  CreateMultipartUploadCommand, 
  GetMultipartUploadStatusCommand, 
  UploadPartCommand, 
  CompleteMultipartUploadCommand, 
  AbortMultipartUploadCommand 
} = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
const { s3Client } = require('../config/s3');
const Upload = require('../models/Upload');
const { v4: uuidv4 } = require('uuid');

const initiateUpload = async (req, res) => {
  try {
    const { fileName, fileSize, contentType, chunkSize } = req.body;
    
    // 1. Calculate parts (if not provided)
    const numParts = Math.ceil(fileSize / chunkSize);
    const key = `uploads/${uuidv4()}-${fileName}`;

    // 2. Start Multipart Upload on S3
    const multipartParams = {
      Bucket: process.env.AWS_BUCKET_NAME,
      Key: key,
      ContentType: contentType || 'application/octet-stream',
    };

    const command = new CreateMultipartUploadCommand(multipartParams);
    const multipartData = await s3Client.send(command);

    const s3UploadId = multipartData.UploadId;

    // 3. Save to MongoDB
    const uploadId = uuidv4(); // internal reference
    const newUpload = new Upload({
      uploadId,
      fileName,
      fileSize,
      chunkSize,
      totalParts: numParts,
      s3UploadId: s3UploadId,
      s3Key: key,
      status: 'in_progress',
      userId: req.userId,
      uploadedParts: []
    });

    await newUpload.save();

    res.status(200).json({
      uploadId,
      s3Key: key,
      s3UploadId,
      totalParts: numParts,
      chunkSize
    });

  } catch (error) {
    console.error('Initiate upload error:', error);
    res.status(500).json({ error: error.message });
  }
};

const getUploadUrls = async (req, res) => {
  try {
    const { uploadId, partNumbers } = req.body; // partNumbers is an array of part numbers to sign
    
    const upload = await Upload.findOne({ uploadId });
    if (!upload) return res.status(404).json({ error: 'Upload not found' });

    const urls = await Promise.all(
        partNumbers.map(async (partNumber) => {
            const command = new UploadPartCommand({
                Bucket: process.env.AWS_BUCKET_NAME,
                Key: upload.s3Key,
                UploadId: upload.s3UploadId,
                PartNumber: partNumber,
            });
            
            // Sign URL with expiration (e.g., 1 hour)
            const url = await getSignedUrl(s3Client, command, { expiresIn: 3600 });
            return { partNumber, url };
        })
    );

    res.status(200).json({ urls });

  } catch (error) {
    console.error('Get URLs error:', error);
    res.status(500).json({ error: error.message });
  }
};

const updateProgress = async (req, res) => {
    try {
        const { uploadId, partNumber, etag } = req.body;
        
        // Find upload and append part to uploadedParts if not already present
        const upload = await Upload.findOneAndUpdate(
            { uploadId, 'uploadedParts.partNumber': { $ne: partNumber } },
            { $push: { uploadedParts: { partNumber, etag } } },
            { new: true }
        );

        if (!upload) {
            // Already updated or upload not found
            return res.status(200).json({ message: 'Progress already updated or upload not found' });
        }

        res.status(200).json({ 
            uploadedPartsCount: upload.uploadedParts.length,
            totalParts: upload.totalParts 
        });

    } catch (error) {
        console.error('Update progress error:', error);
        res.status(500).json({ error: error.message });
    }
};

const getUploadStatus = async (req, res) => {
    try {
        const { uploadId } = req.query;
        const upload = await Upload.findOne({ uploadId });

        if (!upload) return res.status(404).json({ error: 'Upload not found' });

        res.status(200).json({
            uploadId: upload.uploadId,
            fileName: upload.fileName,
            fileSize: upload.fileSize,
            chunkSize: upload.chunkSize,
            totalParts: upload.totalParts,
            uploadedParts: upload.uploadedParts, // [{ partNumber, etag }]
            status: upload.status
        });

    } catch (error) {
        console.error('Get status error:', error);
        res.status(500).json({ error: error.message });
    }
};

const completeUpload = async (req, res) => {
    try {
        const { uploadId } = req.body;
        const upload = await Upload.findOne({ uploadId });

        if (!upload) return res.status(404).json({ error: 'Upload not found' });

        // Sort parts as required by S3
        const sortedParts = upload.uploadedParts
            .sort((a, b) => a.partNumber - b.partNumber)
            .map(p => ({
                ETag: p.etag,
                PartNumber: p.partNumber
            }));

        if (sortedParts.length < upload.totalParts) {
            return res.status(400).json({ error: 'Not all parts uploaded' });
        }

        const completeParams = {
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: upload.s3Key,
            UploadId: upload.s3UploadId,
            MultipartUpload: {
                Parts: sortedParts
            }
        };

        const command = new CompleteMultipartUploadCommand(completeParams);
        await s3Client.send(command);

        upload.status = 'completed';
        await upload.save();

        // Optional: Generate a signed URL for viewing/downloading the complete file
        // Or integrate with CloudFront here.

        res.status(200).json({ 
            message: 'Upload completed successfully', 
            s3Key: upload.s3Key 
        });

    } catch (error) {
        console.error('Complete upload error:', error);
        res.status(500).json({ error: error.message });
    }
};

const abortUpload = async (req, res) => {
    try {
        const { uploadId } = req.body;
        const upload = await Upload.findOne({ uploadId });

        if (!upload) return res.status(404).json({ error: 'Upload not found' });

        const abortParams = {
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: upload.s3Key,
            UploadId: upload.s3UploadId,
        };

        const command = new AbortMultipartUploadCommand(abortParams);
        await s3Client.send(command);

        upload.status = 'aborted';
        await upload.save();

        res.status(200).json({ message: 'Upload aborted' });

    } catch (error) {
        console.error('Abort upload error:', error);
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
  initiateUpload,
  getUploadUrls,
  updateProgress,
  getUploadStatus,
  completeUpload,
  abortUpload
};
