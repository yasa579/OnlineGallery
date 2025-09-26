const express = require('express');
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

// Configure Cloudinary
cloudinary.config({
  cloud_name: 'dd0pdpgwa',
  api_key: '129192142577173',
  api_secret: 'FbIek3ov8l8vPxsjOtrtLv2_jXE'
});

const app = express();
const PORT = 3000;

// Set up Cloudinary storage for Multer
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'gallery',
    allowed_formats: ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'mp4', 'webm', 'ogg', 'mov', 'avi'],
    resource_type: 'auto',
  },
});
const upload = multer({ storage: storage });

app.use(express.static('public'));
// No need to serve /uploads locally

// Upload endpoint
app.post('/api/upload', upload.single('media'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  // Cloudinary returns file info in req.file
  res.json({ filename: req.file.filename, url: req.file.path });
});

// List media endpoint
app.get('/api/media', async (req, res) => {
  try {
    // List resources from Cloudinary folder 'gallery'
    const result = await cloudinary.api.resources({
      type: 'upload',
      prefix: 'gallery/',
      max_results: 100,
      resource_type: 'all',
    });
    const media = result.resources.map(file => ({
      filename: file.public_id,
      url: file.secure_url,
      type: file.resource_type,
      format: file.format
    }));
    res.json(media);
  } catch (err) {
    res.status(500).json({ error: 'Failed to list files' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
