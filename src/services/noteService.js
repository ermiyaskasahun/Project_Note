/**
 * Note business logic — CRUD scoped to the logged-in user only.
 */
const mongoose = require("mongoose");
const Note = require("../models/Note");
const aiConfig = require("../config/ai");
const { summarize } = require("../lib/ai");

function notFound() {
  const error = new Error("Note not found");
  error.statusCode = 404;
  return error;
}

function forbidden() {
  const error = new Error("You can only access your own notes");
  error.statusCode = 403;
  return error;
}

function invalidId() {
  const error = new Error("Invalid note id");
  error.statusCode = 400;
  return error;
}

function formatNote(note) {
  return {
    id: note._id,
    title: note.title,
    content: note.content,
    userId: note.userId,
    createdAt: note.createdAt,
    updatedAt: note.updatedAt,
  };
}

async function listMine(userId) {
  const notes = await Note.find({ userId }).sort({ createdAt: -1 });
  return notes.map(formatNote);
}

async function getMine(userId, noteId) {
  if (!mongoose.Types.ObjectId.isValid(noteId)) {
    throw invalidId();
  }

  const note = await Note.findById(noteId);
  if (!note) throw notFound();
  if (note.userId.toString() !== userId) throw forbidden();

  return formatNote(note);
}

async function create(userId, { title, content }) {
  const note = await Note.create({
    title,
    content,
    userId,
  });

  return formatNote(note);
}

async function update(userId, noteId, data) {
  if (!mongoose.Types.ObjectId.isValid(noteId)) {
    throw invalidId();
  }

  const note = await Note.findById(noteId);
  if (!note) throw notFound();
  if (note.userId.toString() !== userId) throw forbidden();

  if (data.title !== undefined) note.title = data.title;
  if (data.content !== undefined) note.content = data.content;

  await note.save();
  return formatNote(note);
}

async function remove(userId, noteId) {
  if (!mongoose.Types.ObjectId.isValid(noteId)) {
    throw invalidId();
  }

  const note = await Note.findById(noteId);
  if (!note) throw notFound();
  if (note.userId.toString() !== userId) throw forbidden();

  await Note.findByIdAndDelete(noteId);
  return { message: "Note deleted" };
}

async function summarizeMine(userId, noteId) {
  if (!mongoose.Types.ObjectId.isValid(noteId)) {
    throw invalidId();
  }

  const note = await Note.findById(noteId);
  if (!note) throw notFound();
  if (note.userId.toString() !== userId) throw forbidden();

  if (note.content.length > aiConfig.maxContentLength) {
    const error = new Error(
      `Note content too long for AI summarize (max ${aiConfig.maxContentLength} characters)`
    );
    error.statusCode = 400;
    throw error;
  }

  const summary = await summarize(note.content);

  return {
    noteId: note._id,
    title: note.title,
    summary,
    provider: aiConfig.provider,
  };
}

module.exports = { listMine, getMine, create, update, remove, summarizeMine };
