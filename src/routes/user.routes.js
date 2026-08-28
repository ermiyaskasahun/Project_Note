/**
 * User routes — profile and avatar (auth required).
 */
const express = require("express");
const userController = require("../controllers/userController");
const { requireAuth } = require("../middleware/auth");
const { avatarUpload, pickUploadedFile } = require("../middleware/upload");

const router = express.Router();

router.use(requireAuth);

router.get("/me", userController.me);
router.post("/avatar", avatarUpload, userController.uploadAvatar);

module.exports = router;
