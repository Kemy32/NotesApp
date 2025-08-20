import { ObjectId } from "mongodb";
import * as db from "../config/db.mjs";

export async function getAllNotes(req, res) {
  try {
    const notes = await db.getDB().collection("notes").find().toArray();
    return res.status(200).json(notes);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

export async function getNoteById(req, res) {
  try {
    const { id } = req.params;

    const note = await db
      .getDB()
      .collection("notes")
      .findOne({ _id: new ObjectId(id) });
    if (!note) {
      return res.status(404).json({
        message: "Note not found!",
      });
    }
    return res.status(200).json(note);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

export async function createNote(req, res) {
  try {
    const { title, content } = req.body;
    await db.getDB().collection("notes").insertOne({
      title: title,
      content: content,
    });
    return res.status(201).json({
      message: "Note created successfuly!",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

export async function createMultipleNotes(req, res) {
  try {
    const { notes } = req.body;
    const addedNotes = await db.getDB().collection("notes").insertMany(notes);

    return res.status(201).json(addedNotes);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

export async function updateNoteById(req, res) {
  try {
    const { id } = req.params;
    const { title, content } = req.body;

    const note = await db
      .getDB()
      .collection("notes")
      .updateOne(
        {
          _id: new ObjectId(id),
        },
        { $set: { title: title, content: content } }
      );

    if (note.matchedCount === 0) {
      return res.status(404).json({
        message: "Note not found!",
      });
    }

    return res.status(200).json({ message: "Note updated successfuly!" });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

export async function updateAllNotes(req, res) {
  try {
    const { ids, updatedData } = req.body;
    const notes = await db
      .getDB()
      .collection("notes")
      .updateMany(
        {
          _id: { $in: ids.map((id) => new ObjectId(id)) },
        },
        // Same idea
        // {$set: updatedData}
        { $set: { title: updatedData.title, content: updatedData.content } }
      );

    return res
      .status(200)
      .json({ message: `${notes.matchedCount} notes deleted successfully!` });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

export async function deleteNoteById(req, res) {
  try {
    const { id } = req.params;

    const note = await db
      .getDB()
      .collection("notes")
      .deleteOne({ _id: new ObjectId(id) });

    if (note.deletedCount === 0) {
      return res.status(404).json({
        message: "Note not found!",
      });
    }

    return res.status(200).json({ message: "Note deleted successfuly!" });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

export async function deleteAllNotes(req, res) {
  try {
    const { ids } = req.body;

    const notes = await db
      .getDB()
      .collection("notes")
      .deleteMany({ _id: { $in: ids.map((id) => new ObjectId(id)) } });

    return res.status(200).json({
      message: `${notes.deletedCount} notes deleted successfully!`,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
}
