require("dotenv").config();

module.exports = {
  port: Number(process.env.PORT) || 4002,
  appUrl: process.env.APP_URL || "http://localhost:4002",
  mongodbUri: process.env.MONGODB_URI,
  jwtSecret: process.env.JWT_SECRET || "teaching-jwt-secret-change-me",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "15m",
  bcryptRounds: 10,
  smtp: {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  emailVerifyExpiresHours: Number(process.env.EMAIL_VERIFY_EXPIRES_HOURS) || 24,
  resetTokenExpiresHours: Number(process.env.RESET_TOKEN_EXPIRES_HOURS) || 1,
};
