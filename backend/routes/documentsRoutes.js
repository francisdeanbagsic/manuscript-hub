const express = require('express');
const path = require('path');
const multer = require('multer');
const Document = require('../models/Document');
const { isConnected } = require('../db');

const router = express.Router();

const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, path.join(__dirname, '../uploads'));
    },
    filename: (req, file, cb) => {
      const timestamp = Date.now();
      const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
      cb(null, `${timestamp}-${safeName}`);
    },
  }),
  fileFilter: (req, file, cb) => {
    const allowed = [
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only Word documents (.doc/.docx) are allowed'));
    }
  },
});

// Get all documents
router.get('/', async (req, res) => {
  if (!isConnected()) {
    return res.status(503).json({ error: 'Database not connected' });
  }

  try {
    const docs = await Document.find().sort({ createdAt: -1 }).lean();
    res.json(docs);
  } catch (error) {
    console.error('Error fetching documents:', error);
    res.status(500).json({ error: 'Failed to load documents' });
  }
});

// Get a single document by ID
router.get('/:id', async (req, res) => {
  if (!isConnected()) {
    return res.status(503).json({ error: 'Database not connected' });
  }

  try {
    const doc = await Document.findById(req.params.id).lean();
    if (!doc) {
      return res.status(404).json({ error: 'Document not found' });
    }
    res.json(doc);
  } catch (error) {
    console.error('Error fetching document:', error);
    res.status(500).json({ error: 'Failed to load document' });
  }
});

// Create a new document (supports Word file upload)
router.post('/', upload.single('file'), async (req, res) => {
  if (!isConnected()) {
    return res.status(503).json({ error: 'Database not connected' });
  }

  const { title, authors, datePublished, proponent, category, description, status } = req.body;

  if (!title || !authors || !datePublished || !proponent) {
    return res.status(400).json({ error: 'Missing required fields: title, authors, datePublished, proponent' });
  }

  let fileUrl;
  let fileName;

  if (req.file) {
    fileName = req.file.originalname;
    fileUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
  }

  try {
    const doc = new Document({
      title,
      authors,
      datePublished,
      proponent,
      category,
      description,
      status,
      fileUrl,
      fileName,
    });

    const saved = await doc.save();
    res.status(201).json(saved);
  } catch (error) {
    console.error('Error creating document:', error);
    res.status(500).json({ error: 'Failed to create document' });
  }
});

// Update a document (supports file upload)
router.put('/:id', upload.single('file'), async (req, res) => {
  if (!isConnected()) {
    return res.status(503).json({ error: 'Database not connected' });
  }

  const { title, authors, datePublished, proponent, category, description, status } = req.body;

  try {
    const updateData = {
      title,
      authors,
      datePublished,
      proponent,
      category,
      description,
      status,
    };

    if (req.file) {
      updateData.fileName = req.file.originalname;
      updateData.fileUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
    }

    const updated = await Document.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!updated) {
      return res.status(404).json({ error: 'Document not found' });
    }
    res.json(updated);
  } catch (error) {
    console.error('Error updating document:', error);
    res.status(500).json({ error: 'Failed to update document' });
  }
});
// Delete a document by ID
router.delete('/:id', async (req, res) => {
  if (!isConnected()) {
    return res.status(503).json({ error: 'Database not connected' });
  }

  try {
    const deleted = await Document.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Document not found' });
    }
    res.json({ message: 'Document deleted successfully' });
  } catch (error) {
    console.error('Error deleting document:', error);
    res.status(500).json({ error: 'Failed to delete document' });
  }
});

module.exports = router;
