const nodemailer = require('nodemailer');

// Configure these using environment variables for security
const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
const smtpPort = Number(process.env.SMTP_PORT || 465);
const smtpSecure = process.env.SMTP_SECURE
  ? process.env.SMTP_SECURE === 'true'
  : smtpPort === 465;
const smtpUser =  "fordev76@gmail.com";
const smtpPass =  "xshufpnddfwwchts";
const senderAddress = process.env.EMAIL_FROM || smtpUser || 'no-reply@example.com';
const defaultFrom = `"JOLNHS manuscript hub" <${senderAddress}>`;

const transporter = nodemailer.createTransport({
  host: smtpHost,
  port: smtpPort,
  secure: smtpSecure,
  auth: smtpUser && smtpPass ? { user: smtpUser, pass: smtpPass } : undefined,
});

transporter.verify((error, success) => {
  if (error) {
    console.error('Nodemailer SMTP verification failed:', error);
  } else {
    console.log('Nodemailer SMTP ready:', success);
  }
});

async function sendEmail({ to, subject, text, html, attachments }) {
  console.log('sendEmail called', { to, subject, hasText: Boolean(text), hasHtml: Boolean(html), attachmentsCount: attachments?.length || 0 });

  if (!to || (!text && !html)) {
    throw new Error('Missing required fields: to, text/html');
  }

  const mailOptions = {
    from: defaultFrom,
    to,
    subject: subject || 'No subject',
    text,
    html,
  };

  if (attachments && Array.isArray(attachments) && attachments.length > 0) {
    mailOptions.attachments = attachments;
  }

  const info = await transporter.sendMail(mailOptions);

  return info;
}

module.exports = {
  sendEmail,
  transporter,
};
