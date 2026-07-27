import { Router } from "express";
import { authentication } from "../../middleware/authentication.js";
import {
    createNote,
    updateNote,
    replaceNote,
    updateAllTitles,
    deleteNote,
    getAllNotes,
    getNoteById,
    getNotesByContent,
    getNotesWithUser,
    notesStatistics,
    deleteAllNotes
} from "./note.service.js";

const router = Router();

// Create Note
router.post("/", authentication, async (req, res, next) => {
    try {

        await createNote(req.user.userId, req.body);

        return res.status(201).json({
            message: "Note created"
        });

    } catch (error) {
        next(error);
    }
});
router.get("/", async (req, res, next) => {

    try {

        const result = await getAllNotes(
            req.query.page,
            req.query.size
        );

        return res.status(200).json({
            message: "Done",
            result
        });

    } catch (error) {
        next(error);
    }

});
router.get("/content/search", async (req, res, next) => {

    try {

        const result = await getNotesByContent(
            req.query.content
        );

        return res.status(200).json({
            message: "Done",
            result
        });

    } catch (error) {
        next(error);
    }

});
router.get("/populate", async (req, res, next) => {

    try {

        const result = await getNotesWithUser();

        return res.status(200).json({
            message: "Done",
            result
        });

    } catch (error) {
        next(error);
    }

});
router.get("/statistics", async (req, res, next) => {

    try {

        const result = await notesStatistics();

        return res.status(200).json({
            message: "Done",
            result
        });

    } catch (error) {
        next(error);
    }

});
router.get("/:noteId", async (req, res, next) => {

    try {

        const result = await getNoteById(
            req.params.noteId
        );

        return res.status(200).json({
            message: "Done",
            result
        });

    } catch (error) {
        next(error);
    }

});
// Update All Titles
router.patch("/all", authentication, async (req, res, next) => {

    try {

        await updateAllTitles(
            req.user.userId,
            req.body.title
        );

        return res.status(200).json({
            message: "All notes updated"
        });

    } catch (error) {
        next(error);
    }

});

// Update One Note
router.patch("/:noteId", authentication, async (req, res, next) => {

    try {

        const result = await updateNote(
            req.params.noteId,
            req.user.userId,
            req.body
        );

        return res.status(200).json({
            message: "Note updated",
            result
        });

    } catch (error) {
        next(error);
    }

});

// Replace One Note
router.put("/:noteId", authentication, async (req, res, next) => {

    try {

        const result = await replaceNote(
            req.params.noteId,
            req.user.userId,
            req.body
        );

        return res.status(200).json({
            message: "Note replaced",
            result
        });

    } catch (error) {
        next(error);
    }

});
router.delete("/", authentication, async (req, res, next) => {

    try {

        await deleteAllNotes(req.user.userId);

        return res.status(200).json({
            message: "All notes deleted"
        });

    } catch (error) {
        next(error);
    }

});
router.delete("/:noteId", authentication, async (req, res, next) => {

    try {

        const result = await deleteNote(
            req.params.noteId,
            req.user.userId
        );

        return res.status(200).json({
            message: "Note deleted",
            result
        });

    } catch (error) {
        next(error);
    }

});
export default router;