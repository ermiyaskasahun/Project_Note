/**
 * Central error handler — catches errors from services/controllers.
 * Maps duplicate email (MongoDB 11000) to 409 Conflict.
 */
const { fail } = require("../utils/response");

function notFound(req, res) {
  return fail(res, `Route not found: ${req.method} ${req.originalUrl}`, 404);
}

function errorHandler(err, req, res, next) {
  if (err.code === 11000) {
    return fail(res, "Email already registered", 409);
  }

  if (err.name === "MulterError") {
    if (err.code === "LIMIT_FILE_SIZE") {
      return fail(res, "File too large. Maximum size is 2MB", 400);
    }
    if (err.code === "LIMIT_UNEXPECTED_FILE") {
      return fail(
        res,
        "Too many files. Upload one image using Body → form-data (type File).",
        400
      );
    }
    if (err.code === "LIMIT_FILE_COUNT") {
      return fail(res, "Upload one image file only", 400);
    }
    return fail(res, err.message, 400);
  }

  if (err.message === "Only image files are allowed") {
    return fail(res, err.message, 400);
  }

  const status = err.statusCode || 500;
  const message = err.message || "Internal server error";
  if (status >= 500) console.error(err);
  return fail(res, message, status);
}

module.exports = { notFound, errorHandler };
