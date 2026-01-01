require('dotenv').config();
const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const axios = require('axios');
const FormData = require('form-data');
const cors = require('cors');

const upload = multer({ dest: 'uploads/' });
const app = express();
app.use(cors());
app.use(express.json());

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8001/process-image';

const { connect } = require('./db/mongo');
const authRoutes = require('./routes/auth');
const sessionRoutes = require('./routes/sessions');
const { checkAuth } = require('./middleware/auth');

// connect to MongoDB if URI is provided, otherwise continue (dev fallback)
if (process.env.MONGODB_URI) {
  connect(process.env.MONGODB_URI).catch(err => {
    console.error('MongoDB connection failed', err);
    process.exit(1);
  });
} else {
  console.warn('MONGODB_URI not set — running without MongoDB. Signup/login will fail until a DB is configured.');
}

// mount routers
app.use('/auth', authRoutes);
app.use('/sessions', sessionRoutes);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Upload endpoint that proxies image to ML service
app.post('/analyze', checkAuth, upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'image file required' });

  try {
    const form = new FormData();
    form.append('image', fs.createReadStream(req.file.path), req.file.originalname);

    const response = await axios.post(ML_SERVICE_URL, form, {
      headers: form.getHeaders(),
      maxContentLength: Infinity,
      maxBodyLength: Infinity,
      timeout: 30_000,
    });

    // cleanup upload
    fs.unlink(req.file.path, () => {});
    res.json(response.data);
  } catch (err) {
    fs.unlink(req.file.path, () => {});
    const details = err.response && err.response.data ? err.response.data : (err.message || String(err));
    console.error('Analyze error', details);
    res.status(500).json({ error: 'analysis_failed', details });
  }
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Core service listening on ${PORT}`));
