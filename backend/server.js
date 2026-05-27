const express = require('express');
const cors = require('cors');
const path = require('path');

const { connectDB } = require('./db');
const emailRoutes = require('./routes/emailRoutes');
const documentsRoutes = require('./routes/documentsRoutes');
const approvalRoutes = require('./routes/approvalRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const authRoutes = require('./routes/authRoutes');
const Admin = require('./models/Admin');

const app = express();

// Ngrok tunnel middleware 
app.use((req, res, next) => {
  res.setHeader('ngrok-skip-browser-warning', 'true');
  next();
});

app.use(cors({
    origin: (origin, callback) => {
        const allowedOrigins = ["http://localhost:5173", "http://localhost:5174", "https://jolnhsmanuscripthub.netlify.app", "https://matching-mutual-figment.ngrok-free.dev"];
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'ngrok-skip-browser-warning']
}));
app.use(express.json());

// Mount routes
app.use('/api', emailRoutes);
app.use('/api/documents', documentsRoutes);
app.use('/api/approvals', approvalRoutes);
app.use('/api/auth', authRoutes);

// Make uploaded files available via HTTP (e.g. /uploads/1234-file.docx)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api/uploads', uploadRoutes);

// Expose uploaded files statically (for download/access from the frontend)
app.use('/uploads', express.static('uploads'));

// Seed admin credentials
app.post('/api/seed-admin', async (req, res) => {
  try {
    const existingAdmin = await Admin.findOne({ email: 'melanie.yambot@deped.gov.ph' });
    if (existingAdmin) {
      return res.json({ message: 'Admin already exists', admin: { email: existingAdmin.email } });
    }

    const admin = new Admin({
      email: 'melanie.yambot@deped.gov.ph',
      password: 'admin123',
      name: 'Melanie Yambot'
    });

    await admin.save();
    res.json({ message: 'Admin credentials created successfully', admin: { email: admin.email } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Auto-seed on startup
connectDB().then(async (db) => {
  if (!db) {
    console.warn('MongoDB is not connected. API routes that depend on the database will return errors.');
    return;
  }
  
  // Check if admin exists, if not create it
  try {
    const existingAdmin = await Admin.findOne({ email: 'melanie.yambot@deped.gov.ph' });
    if (!existingAdmin) {
      const admin = new Admin({
        email: 'melanie.yambot@deped.gov.ph',
        password: 'admin123',
        name: 'Melanie Yambot'
      });
      await admin.save();
      console.log('✅ Admin credentials created: melanie.yambot@deped.gov.ph');
    } else {
      console.log('✅ Admin credentials already exist');
    }
  } catch (error) {
    console.error('Error seeding admin:', error.message);
  }
}).catch((err) => {

  console.error('Failed to connect to database', err);
});

app.get('/test', (req, res) => {
  res.json({ message: 'API is working' });
});
const PORT = Number(process.env.PORT || 3000);

connectDB().then((db) => {
  if (!db) {
    console.warn('MongoDB is not connected. API routes that depend on the database will return errors.');
  }
}).catch((err) => {

  console.error('Failed to connect to database', err);
});

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});