/**
 * Auth business logic — register, login, email verify, profile.
 */
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const config = require("../config");
const { signAccessToken } = require("../utils/jwt");
const { generateToken, hashToken } = require("../utils/tokens");
const { sendMail } = require("../lib/mailer");

function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    emailVerified: user.emailVerified,
  };
}

function unauthorized(message = "Invalid email or password") {
  const error = new Error(message);
  error.statusCode = 401;
  return error;
}

function verifyExpiresAt() {
  const date = new Date();
  date.setHours(date.getHours() + config.emailVerifyExpiresHours);
  return date;
}

function resetExpiresAt() {
  const date = new Date();
  date.setHours(date.getHours() + config.resetTokenExpiresHours);
  return date;
}

const FORGOT_PASSWORD_MESSAGE =
  "If that email is registered, a password reset link has been sent.";

async function sendVerificationEmail(user, rawToken) {
  const verifyUrl = `${config.appUrl}/api/auth/verify-email?token=${rawToken}`;

  await sendMail({
    to: user.email,
    subject: "Verify your email — Profile Notes API",
    text: `Hi ${user.name}, verify your email: ${verifyUrl}`,
    html: `
      <p>Hi ${user.name},</p>
      <p>Click the link below to verify your email (valid for ${config.emailVerifyExpiresHours} hours):</p>
      <p><a href="${verifyUrl}">Verify my email</a></p>
      <p>Or copy this URL: ${verifyUrl}</p>
    `,
  });
}

async function sendPasswordResetEmail(user, rawToken) {
  const resetUrl = `${config.appUrl}/api/auth/reset-password`;

  await sendMail({
    to: user.email,
    subject: "Reset your password — Profile Notes API",
    text: `Hi ${user.name}, reset your password.

POST ${resetUrl}
Body: { "token": "${rawToken}", "password": "your-new-password" }

This link expires in ${config.resetTokenExpiresHours} hour(s).`,
    html: `
      <p>Hi ${user.name},</p>
      <p>Use Postman to reset your password (valid for ${config.resetTokenExpiresHours} hour(s)):</p>
      <p><strong>POST</strong> ${resetUrl}</p>
      <pre>{
  "token": "${rawToken}",
  "password": "your-new-password"
}</pre>
      <p>If you did not request this, ignore this email.</p>
    `,
  });
}

async function register({ name, email, password }) {
  const normalizedEmail = email.toLowerCase();

  const existing = await User.findOne({ email: normalizedEmail });
  if (existing) {
    const error = new Error("Email already registered");
    error.statusCode = 409;
    throw error;
  }

  const passwordHash = await bcrypt.hash(password, config.bcryptRounds);
  const rawToken = generateToken();

  const user = await User.create({
    name,
    email: normalizedEmail,
    passwordHash,
    emailVerifyToken: hashToken(rawToken),
    emailVerifyExpires: verifyExpiresAt(),
  });

  try {
    await sendVerificationEmail(user, rawToken);
  } catch (err) {
    await User.findByIdAndDelete(user._id);
    err.message = `Registration failed: could not send verification email. ${err.message}`;
    err.statusCode = err.statusCode || 503;
    throw err;
  }

  return {
    user: publicUser(user),
    message: "Registration successful. Check your email to verify your account.",
  };
}

async function verifyEmail(rawToken) {
  if (!rawToken) {
    const error = new Error("Verification token is required");
    error.statusCode = 400;
    throw error;
  }

  const user = await User.findOne({
    emailVerifyToken: hashToken(rawToken),
    emailVerifyExpires: { $gt: new Date() },
  });

  if (!user) {
    const error = new Error("Invalid or expired verification token");
    error.statusCode = 400;
    throw error;
  }

  user.emailVerified = true;
  user.emailVerifyToken = null;
  user.emailVerifyExpires = null;
  await user.save();

  return {
    message: "Email verified successfully. You can log in now.",
    user: publicUser(user),
  };
}

async function login({ email, password }) {
  const normalizedEmail = email.toLowerCase();
  const user = await User.findOne({ email: normalizedEmail });

  if (!user) {
    throw unauthorized();
  }

  const passwordOk = await bcrypt.compare(password, user.passwordHash);
  if (!passwordOk) {
    throw unauthorized();
  }

  if (!user.emailVerified) {
    const error = new Error("Email not verified. Check your inbox for the verification link.");
    error.statusCode = 403;
    throw error;
  }

  const accessToken = signAccessToken({
    id: user._id.toString(),
    email: user.email,
  });

  return { accessToken, user: publicUser(user) };
}

async function forgotPassword({ email }) {
  const normalizedEmail = email.toLowerCase();
  const user = await User.findOne({ email: normalizedEmail });

  if (user) {
    const rawToken = generateToken();
    user.resetToken = hashToken(rawToken);
    user.resetExpires = resetExpiresAt();
    await user.save();

    try {
      await sendPasswordResetEmail(user, rawToken);
    } catch (err) {
      user.resetToken = null;
      user.resetExpires = null;
      await user.save();
      err.message = `Could not send password reset email. ${err.message}`;
      err.statusCode = err.statusCode || 503;
      throw err;
    }
  }

  return { message: FORGOT_PASSWORD_MESSAGE };
}

async function resetPassword({ token, password }) {
  const user = await User.findOne({
    resetToken: hashToken(token),
    resetExpires: { $gt: new Date() },
  });

  if (!user) {
    const error = new Error("Invalid or expired reset token");
    error.statusCode = 400;
    throw error;
  }

  user.passwordHash = await bcrypt.hash(password, config.bcryptRounds);
  user.resetToken = null;
  user.resetExpires = null;
  await user.save();

  return { message: "Password reset successfully. You can log in with your new password." };
}

async function getProfile(userId) {
  const user = await User.findById(userId);
  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return { user: publicUser(user) };
}

module.exports = {
  register,
  verifyEmail,
  login,
  forgotPassword,
  resetPassword,
  getProfile,
};
