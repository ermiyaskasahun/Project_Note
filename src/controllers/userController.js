/**
 * User controller — profile and avatar upload HTTP handlers.
 */
const userService = require("../services/userService");
const { success } = require("../utils/response");
const { pickUploadedFile } = require("../middleware/upload");

async function me(req, res, next) {
  try {
    const result = await userService.getProfile(req.user.userId);
    return success(res, result);
  } catch (err) {
    next(err);
  }
}

async function uploadAvatar(req, res, next) {
  try {
    const file = pickUploadedFile(req);
    const result = await userService.updateAvatar(req.user.userId, file);
    return success(res, result);
  } catch (err) {
    next(err);
  }
}

module.exports = { me, uploadAvatar };
