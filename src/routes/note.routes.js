/**
 * Note routes — all require login. Each user manages only their own notes.
 */
const express = require("express");
const noteController = require("../controllers/noteController");
const { requireAuth } = require("../middleware/auth");
const { aiSummarizeLimiter } = require("../middleware/rateLimit");
const { validate } = require("../middleware/validate");
const { noteCreateSchema, noteUpdateSchema } = require("../validators/note.schema");

const router = express.Router();

router.use(requireAuth);

router.get("/", noteController.list);
router.post("/", validate(noteCreateSchema), noteController.create);
router.post("/:id/summarize", aiSummarizeLimiter, noteController.summarize);
router.get("/:id", noteController.getOne);
router.put("/:id", validate(noteUpdateSchema), noteController.update);
router.delete("/:id", noteController.remove);

module.exports = router;
