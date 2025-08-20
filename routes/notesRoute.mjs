import express from "express";
import * as notesController from "../controller/notesController.mjs";

const router = express.Router();

router.get("/", notesController.getAllNotes);
router.get("/id/:id", notesController.getNoteById);
router.post("/", notesController.createNote);
router.post("/many", notesController.createMultipleNotes);
router.put("/id/:id", notesController.updateNoteById);
router.put("/", notesController.updateAllNotes);
router.delete("/id/:id", notesController.deleteNoteById);
router.delete("/", notesController.deleteAllNotes);

export default router;
