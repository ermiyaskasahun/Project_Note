/**
 * Cloudinary credentials from .env — used by lib/cloudinary.js.
 */
require("dotenv").config();

module.exports = {
  cloudName: process.env.CLOUDINARY_CLOUD_NAME?.trim(),
  apiKey: process.env.CLOUDINARY_API_KEY?.trim(),
  apiSecret: process.env.CLOUDINARY_API_SECRET?.trim(),
  avatarFolder: "profile-notes/avatars",
};
