/**
 * Multer — reads multipart file upload into memory (before Cloudinary upload).
 * Avatar route accepts any single image field name (avatar, file, image, etc.).
 */
const multer = require("multer");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      return cb(new Error("Only image files are allowed"));
    }
    cb(null, true);
  },
});

function avatarUpload(req, res, next) {
  upload.any()(req, res, (err) => {
    if (err) return next(err);

    const files = Array.isArray(req.files) ? req.files : [];

    if (files.length > 1) {
      const error = new Error("Upload one image file only");
      error.statusCode = 400;
      return next(error);
    }

    if (files.length === 1) {
      req.file = files[0];
    }

    next();
  });
}

function pickUploadedFile(req) {
  if (req.file) return req.file;
  if (Array.isArray(req.files) && req.files.length > 0) return req.files[0];
  return null;
}

module.exports = { upload, avatarUpload, pickUploadedFile };
