/**
 * Note controller — HTTP layer for note CRUD.
 */
const noteService = require("../services/noteService");
const { success } = require("../utils/response");

async function list(req, res, next) {
  try {
    const notes = await noteService.listMine(req.user.userId);
    return success(res, { notes });
  } catch (err) {
    next(err);
  }
}

async function getOne(req, res, next) {
  try {
    const note = await noteService.getMine(req.user.userId, req.params.id);
    return success(res, { note });
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    const note = await noteService.create(req.user.userId, req.body);
    return success(res, { note }, 201);
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const note = await noteService.update(req.user.userId, req.params.id, req.body);
    return success(res, { note });
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    const result = await noteService.remove(req.user.userId, req.params.id);
    return success(res, result);
  } catch (err) {
    next(err);
  }
}

async function summarize(req, res, next) {
  try {
    const result = await noteService.summarizeMine(req.user.userId, req.params.id);
    return success(res, result);
  } catch (err) {
    next(err);
  }
}

module.exports = { list, getOne, create, update, remove, summarize };
