/**
 * Rate limit for login — slows down brute-force password guessing.
 * Applied only on POST /api/auth/login (5 tries per 15 minutes per IP).
 */
const rateLimit = require("express-rate-limit");

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: {
    success: false,
    message: "Too many login attempts. Try again in 15 minutes.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

const forgotPasswordLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 3,
  message: {
    success: false,
    message: "Too many password reset requests. Try again in 15 minutes.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

const aiSummarizeLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  message: {
    success: false,
    message: "Too many AI summarize requests. Try again in 1 hour.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = { loginLimiter, forgotPasswordLimiter, aiSummarizeLimiter };
