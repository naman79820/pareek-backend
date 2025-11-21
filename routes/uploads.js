const express = require('express');
const { upload, uploadAndAttach } = require('../utils/cloudinary');
const auth = require('../middleware/auth');

const router = express.Router();

// POST /api/uploads/cloudinary (multipart/form-data)
router.post('/cloudinary', auth, upload.single('file'), uploadAndAttach, (req, res) => {
  if (!req.file || !req.file.path) return res.status(400).json({ message: 'No file' });
  res.json({ url: req.file.path });
});

module.exports = router;
