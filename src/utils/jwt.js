const jwt = require("jsonwebtoken");
const config = require("../config");

/**
 * Create a signed JWT access token after successful login.
 * Payload stores userId + email for protected routes later.
 */
function signAccessToken(user) {
  return jwt.sign(
    { userId: user.id, email: user.email },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn }
  );
}

function verifyAccessToken(token) {
  return jwt.verify(token, config.jwtSecret);
}

module.exports = { signAccessToken, verifyAccessToken };
