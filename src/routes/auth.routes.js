/**
 * Auth routes — register, login, and protected profile.
 */
const express = require("express");
const authController = require("../controllers/authController");
const { validate } = require("../middleware/validate");
const { requireAuth } = require("../middleware/auth");
const { loginLimiter, forgotPasswordLimiter } = require("../middleware/rateLimit");
const {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} = require("../validators/auth.schema");

const router = express.Router();

router.post("/register", validate(registerSchema), authController.register);
router.get("/verify-email", authController.verifyEmail);
router.post(
  "/forgot-password",
  forgotPasswordLimiter,
  validate(forgotPasswordSchema),
  authController.forgotPassword
);
router.post(
  "/reset-password",
  validate(resetPasswordSchema),
  authController.resetPassword
);
router.post("/login", loginLimiter, validate(loginSchema), authController.login);
router.get("/me", requireAuth, authController.me);

module.exports = router;
