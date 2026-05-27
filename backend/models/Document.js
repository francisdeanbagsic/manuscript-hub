const mongoose = require('mongoose');

const DocumentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    authors: { type: String, required: true },
    datePublished: { type: Date, required: true },
    proponent: { type: String, required: true },
    category: { type: String },
    description: { type: String },
    status: {
      type: String,
      enum: ['Draft', 'Published', 'Archived'],
      default: 'Published',
    },
    fileUrl: { type: String },
    fileName: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Document', DocumentSchema);
