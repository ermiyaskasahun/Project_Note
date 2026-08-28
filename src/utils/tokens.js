/**
 * Random tokens for email verify and password reset.
 * We store only the hash in MongoDB — never the plain token.
 */
const crypto = require("crypto");

function generateToken() {
  return crypto.randomBytes(32).toString("hex");
}

function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

module.exports = { generateToken, hashToken };
