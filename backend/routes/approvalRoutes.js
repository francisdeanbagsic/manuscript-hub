const express = require('express');
const path = require('path');
const fs = require('fs');
const ApprovalRequest = require('../models/ApprovalRequest');
const Document = require('../models/Document');
const { isConnected } = require('../db');
const { sendEmail } = require('../utils/email');

const router = express.Router();

async function resolveAttachment(fileUrl) {
  if (!fileUrl) return null;

  const isHttp = /^https?:\/\//i.test(fileUrl);
  if (isHttp) {
    try {
      const url = new URL(fileUrl);
      const pathname = decodeURIComponent(url.pathname);

      // Prefer local uploads on same server
      if (pathname.includes('/uploads/')) {
        const uploadPathPart = pathname.split('/uploads/').pop();
        const localPath = path.join(__dirname, '..', 'uploads', uploadPathPart);
        if (fs.existsSync(localPath)) {
          return { path: localPath, filename: path.basename(localPath) };
        }
      }

      // Local file path mapping for any absolute path
      const localPath = path.join(__dirname, '..', pathname.replace(/^\/+/, ''));
      if (fs.existsSync(localPath)) {
        return { path: localPath, filename: path.basename(localPath) };
      }

      // Fall back to downloading remote file and attach buffer content
      const response = await fetch(fileUrl);
      if (response.ok) {
        const buffer = Buffer.from(await response.arrayBuffer());
        const filename = path.basename(url.pathname) || 'attachment';
        return { content: buffer, filename };
      }
    } catch (fetchError) {
      console.error('resolveAttachment remote error:', fetchError);
      return null;
    }
  } else {
    const localPath = path.join(__dirname, '..', fileUrl.replace(/^[\/]+/, ''));
    if (fs.existsSync(localPath)) {
      return { path: localPath, filename: path.basename(localPath) };
    }
  }

  return null;
}

async function sendApprovalEmailNotification(request) {
  const approved = request.status === 'approved';
  const downloadUrl = request.fileUrl || null;
  const subject = approved
    ? `Request Approved: ${request.documentTitle}`
    : `Request Rejected: ${request.documentTitle}`;
  const text = approved
    ? `Hello ${request.name},\n\nYour request for '${request.documentTitle}' has been approved.\nThank you.`
    : `Hello ${request.name},\n\nYour request for '${request.documentTitle}' has been rejected.\nPlease contact the administrator for more details.\n\nReason given: ${request.reason || 'N/A'}`;
  const html = approved
    ? `<p>Hello ${request.name},</p><p>Your request for '<strong>${request.documentTitle}</strong>' has been approved.</p>${downloadUrl ? `<p><a href="${downloadUrl}">Download file</a></p>` : ''}<p>Thank you.</p>`
    : `<p>Hello ${request.name},</p><p>Your request for '<strong>${request.documentTitle}</strong>' has been rejected.</p><p>Please contact the administrator for more details.</p><p><em>Reason:</em> ${request.reason || 'N/A'}</p>`;

  const attachments = [];
  if (approved) {
    let fileUrlToAttach = request.fileUrl;
    if (request.documentId) {
      const document = await Document.findById(request.documentId).lean();
      if (document?.fileUrl) {
        fileUrlToAttach = document.fileUrl;
      }
    }

    const attachment = await resolveAttachment(fileUrlToAttach);
    if (attachment) {
      const filename = request.fileName || attachment.filename || path.basename(fileUrlToAttach || 'attachment');
      attachments.push({ ...attachment, filename });
    }
  }

  await sendEmail({
    to: request.email,
    subject,
    text,
    html,
    ...(attachments.length > 0 ? { attachments } : {}),
  });
}

// Get all approval requests
router.get('/', async (req, res) => {
  if (!isConnected()) {
    return res.status(503).json({ error: 'Database not connected' });
  }

  try {
    const requests = await ApprovalRequest.find().sort({ createdAt: -1 }).lean();
    res.json(requests);
  } catch (error) {
    console.error('Error fetching approval requests:', error);
    res.status(500).json({ error: 'Failed to load approval requests' });
  }
});

// Create a new approval request (students request an existing document)
router.post('/', async (req, res) => {
  if (!isConnected()) {
    return res.status(503).json({ error: 'Database not connected' });
  }

  const { name, email, documentId, documentTitle, reason, fileUrl, fileName } = req.body;

  if (!name || !email || !documentId || !documentTitle || !reason) {
    return res.status(400).json({ error: 'Missing required fields: name, email, documentId, documentTitle, reason' });
  }

  try {
    const request = new ApprovalRequest({
      name,
      email,
      documentId,
      documentTitle,
      reason,
      fileUrl,
      fileName,
    });
    const saved = await request.save();
    res.status(201).json(saved);
  } catch (error) {
    console.error('Error creating approval request:', error);
    res.status(500).json({ error: 'Failed to create approval request' });
  }
});

// Update status of an approval request (approve/reject)
router.patch('/:id', async (req, res) => {
  if (!isConnected()) {
    return res.status(503).json({ error: 'Database not connected' });
  }

  const { id } = req.params;
  const { status } = req.body;

  if (!['approved', 'rejected'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status value' });
  }

  try {
    const request = await ApprovalRequest.findById(id);
    if (!request) {
      return res.status(404).json({ error: 'Approval request not found' });
    }

    // Set to processing first
    request.status = 'processing';
    await request.save();

    // Send email
    try {
      await sendApprovalEmailNotification(request);
    } catch (mailError) {
      console.error('Error sending approval/rejection email:', mailError);
      // Reset to pending if email fails
      request.status = 'pending';
      await request.save();
      return res.status(500).json({ error: 'Failed to send approval/rejection email' });
    }

    // Email sent successfully, finalize status
    request.status = status;
    request.resolvedAt = new Date();
    const saved = await request.save();
    res.json(saved);
  } catch (error) {
    console.error('Error updating approval request:', error);
    res.status(500).json({ error: 'Failed to update approval request' });
  }
});

module.exports = router;
