import { Router } from "express";
import { signup, login } from "./auth.service.js";

const router = Router();

router.post("/signup", async (req, res, next) => {
    try {
        const result = await signup(req.body);

        return res.status(201).json({
            message: "User added successfully",
            result
        });

    } catch (error) {
        next(error);
    }
});

router.post("/login", async (req, res, next) => {
    try {

        const result = await login(req.body);

        return res.status(200).json({
            message: "Sign successful",
            token: result
        });

    } catch (error) {
        next(error);
    }
});

export default router;