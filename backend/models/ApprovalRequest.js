const mongoose = require('mongoose');

const ApprovalRequestSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    documentId: { type: String, required: true },
    documentTitle: { type: String, required: true },
    reason: { type: String, required: true },
    fileName: { type: String },
    fileUrl: { type: String },
    status: {
      type: String,
      enum: ['pending', 'processing', 'approved', 'rejected'],
      default: 'pending',
    },
    resolvedAt: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ApprovalRequest', ApprovalRequestSchema);
