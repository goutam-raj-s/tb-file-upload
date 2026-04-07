const mongoose = require('mongoose');

const uploadSchema = new mongoose.Schema({
  uploadId: { type: String, required: true, unique: true },
  fileName: { type: String, required: true },
  fileSize: { type: Number, required: true },
  chunkSize: { type: Number, required: true },
  totalParts: { type: Number, required: true },
  uploadedParts: [
    {
      partNumber: { type: Number },
      etag: { type: String },
    }
  ],
  status: { 
    type: String, 
    enum: ['in_progress', 'completed', 'aborted'], 
    default: 'in_progress' 
  },
  userId: { type: String, required: false }, // Optional if anonymous for now
  s3UploadId: { type: String, required: true }, // S3's internal uploadId
  s3Key: { type: String, required: true }, // S3 path
}, { timestamps: true });

module.exports = mongoose.model('Upload', uploadSchema);
