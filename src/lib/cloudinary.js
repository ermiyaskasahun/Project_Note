/**
 * Cloudinary upload helper — sends image buffer to cloud, returns secure URL.
 */
const cloudinary = require("cloudinary").v2;
const cloudinaryConfig = require("../config/cloudinary");

function ensureConfigured() {
  const { cloudName, apiKey, apiSecret } = cloudinaryConfig;
  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error(
      "Cloudinary not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET in .env"
    );
  }
}

cloudinary.config({
  cloud_name: cloudinaryConfig.cloudName,
  api_key: cloudinaryConfig.apiKey,
  api_secret: cloudinaryConfig.apiSecret,
});

async function uploadAvatar(file) {
  ensureConfigured();

  const dataUri = `data:${file.mimetype};base64,${file.buffer.toString("base64")}`;

  const result = await cloudinary.uploader.upload(dataUri, {
    folder: cloudinaryConfig.avatarFolder,
    resource_type: "image",
  });

  return result.secure_url;
}

async function uploadAvatarSafe(file) {
  try {
    return await uploadAvatar(file);
  } catch (err) {
    if (String(err.message).includes("Invalid Signature")) {
      const error = new Error(
        "Cloudinary Invalid Signature — CLOUDINARY_API_SECRET is wrong. Copy the real API Secret from Cloudinary Dashboard (it is NOT the same as API Key)."
      );
      error.statusCode = 400;
      throw error;
    }
    throw err;
  }
}

module.exports = { uploadAvatar: uploadAvatarSafe };
