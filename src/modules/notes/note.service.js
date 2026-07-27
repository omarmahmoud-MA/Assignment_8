import { Note } from "../../DB/model/index.js";

export const createNote = async (userId, inputs) => {

    const result = await Note.create({
        title: inputs.title,
        content: inputs.content,
        userId
    });

    return result;
};

export const updateNote = async (noteId, userId, inputs) => {

    const note = await Note.findById(noteId);

    if (!note) {
        throw new Error("Note not found");
    }

    if (note.userId.toString() !== userId) {
        throw new Error("You are not the owner");
    }

    const result = await Note.findByIdAndUpdate(
        noteId,
        inputs,
        {
            new: true
        }
    );

    return result;
};

export const replaceNote = async (noteId, userId, inputs) => {

    const note = await Note.findById(noteId);

    if (!note) {
        throw new Error("Note not found");
    }

    if (note.userId.toString() !== userId) {
        throw new Error("You are not the owner");
    }

    const result = await Note.findByIdAndUpdate(
        noteId,
        {
            title: inputs.title,
            content: inputs.content,
            userId
        },
        {
            new: true,
            overwrite: true
        }
    );

    return result;
};
export const updateAllTitles = async (userId, title) => {

    const result = await Note.updateMany(

        {
            userId
        },

        {
            title
        }

    );

    if (result.matchedCount === 0) {
        throw new Error("No note found");
    }

    return result;
};
export const deleteNote = async (noteId, userId) => {

    const note = await Note.findById(noteId);

    if (!note) {
        throw new Error("Note not found");
    }

    if (note.userId.toString() !== userId) {
        throw new Error("You are not the owner");
    }

    const result = await Note.findByIdAndDelete(noteId);

    return result;
};
export const getAllNotes = async (page, size) => {

    page = Number(page) || 1;
    size = Number(size) || 2;

    const skip = (page - 1) * size;

    const result = await Note.find()
        .skip(skip)
        .limit(size);

    return result;
};
export const getNoteById = async (noteId) => {

    const note = await Note.findById(noteId);

    if (!note) {
        throw new Error("Note not found");
    }

    return note;
};
export const getNotesByContent = async (content) => {

    const result = await Note.find({
        content: {
            $regex: content,
            $options: "i"
        }
    });

    return result;
};
export const getNotesWithUser = async () => {

    const result = await Note.find().populate(
        "userId",
        "name email age"
    );

    return result;
};
export const notesStatistics = async () => {

    const result = await Note.aggregate([

        {
            $group: {
                _id: "$userId",
                totalNotes: {
                    $sum: 1
                }
            }
        }

    ]);

    return result;
};
export const deleteAllNotes = async (userId) => {

    const result = await Note.deleteMany({
        userId
    });

    if (result.deletedCount === 0) {
        throw new Error("No notes found");
    }

    return result;
};