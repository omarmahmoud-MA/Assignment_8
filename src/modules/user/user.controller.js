import { Router } from "express";
import { authentication } from "../../middleware/authentication.js";
import {
    profile,
    updateUser,
    deleteUser,
    getProfile
} from "./user.service.js";
const router = Router();

router.get("/", async (req, res) => {

    const result = await profile(req.query.id);

    return res.json({
        message: "Profile",
        result
    });

});

router.patch("/", authentication, async (req, res, next) => {

    try {

        const result = await updateUser(
            req.user.userId,
            req.body
        );

        return res.json({
            message: "User updated",
            result
        });

    } catch (error) {
        next(error);
    }

});
router.delete("/", authentication, async (req, res, next) => {

    try {

        await deleteUser(req.user.userId);

        return res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {
        next(error);
    }

});
router.get("/profile", authentication, async (req, res, next) => {

    try {

        const result = await getProfile(req.user.userId);

        return res.status(200).json({
            message: "Done",
            result
        });

    } catch (error) {
        next(error);
    }

});
export default router;