/**
 * Note model — each note belongs to one user (userId ref).
 * Users only see and edit their own notes (enforced in noteService).
 */
const { mongoose } = require("../lib/mongoose");

const noteSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true, trim: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

const Note = mongoose.model("Note", noteSchema);

module.exports = Note;
