const express = require('express');
const { sendEmail } = require('../utils/email');

const router = express.Router();

// Send email using GET (quick test) or POST (recommended)
router.get('/send-email', async (req, res) => {
  const { to, subject, text, html } = req.query;
  if (!to || (!text && !html)) {
    return res.status(400).json({ error: 'Missing required fields: to, text/html' });
  }

  try {
    const info = await sendEmail({ to, subject, text, html });
    res.json({
      messageId: info.messageId,
      accepted: info.accepted,
      rejected: info.rejected,
      response: info.response,
      raw: info,
    });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ error: 'Failed to send email', details: error.message });
  }
});

router.post('/send-email', async (req, res) => {
  const { to, subject, text, html } = req.body;
  if (!to || (!text && !html)) {
    return res.status(400).json({ error: 'Missing required fields: to, text/html' });
  }

  try {
    const info = await sendEmail({ to, subject, text, html });
    res.json({
      messageId: info.messageId,
      accepted: info.accepted,
      rejected: info.rejected,
      response: info.response,
      raw: info,
    });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ error: 'Failed to send email', details: error.message });
  }
});

module.exports = router;
