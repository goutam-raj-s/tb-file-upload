const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  otp: {
    type: String
  },
  isVerified: {
    type: Boolean,
    default: true // Setting to true for demo purposes if they just want immediate login
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
