/**
 * User profile + avatar — business logic for /api/users routes.
 */
const User = require("../models/User");
const { uploadAvatar } = require("../lib/cloudinary");

function formatProfile(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    emailVerified: user.emailVerified,
    avatarUrl: user.avatarUrl || null,
    createdAt: user.createdAt,
  };
}

async function getProfile(userId) {
  const user = await User.findById(userId);
  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return { user: formatProfile(user) };
}

async function updateAvatar(userId, file) {
  if (!file) {
    const error = new Error(
      'No file uploaded. In Postman: Body → form-data → add a key (any name) → change type to File → select an image.'
    );
    error.statusCode = 400;
    throw error;
  }

  const user = await User.findById(userId);
  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  const avatarUrl = await uploadAvatar(file);
  user.avatarUrl = avatarUrl;
  await user.save();

  return { user: formatProfile(user) };
}

module.exports = { getProfile, updateAvatar };
