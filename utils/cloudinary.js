const cloudinary = require('cloudinary').v2;
const multer = require('multer');
const streamifier = require('streamifier');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const storage = multer.memoryStorage();
const upload = multer({ storage });

const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream({ folder: 'medistore' }, (error, result) => {
      if (error) return reject(error);
      resolve(result.secure_url);
    });
    streamifier.createReadStream(buffer).pipe(uploadStream);
  });
};

// wrapper middleware that uploads and sets file.path
const uploadAndAttach = async (req, res, next) => {
  try {
    if (!req.file) return next();
    const url = await uploadToCloudinary(req.file.buffer);
    req.file.path = url;
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = { upload, uploadAndAttach };
