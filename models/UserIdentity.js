// UserIdentity model
const mongoose = require('mongoose');

const UserIdentitySchema = new mongoose.Schema({
    userId: { type: String, required: true },
    socialMediaScreenshots: { type: [String], required: true },
    faceScanVerification: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('UserIdentity', UserIdentitySchema);