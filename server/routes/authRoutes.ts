import express from "express";
import { register, login, getMe } from "../controllers/authController.ts";
import { authMiddleware } from "../middleware/auth.ts";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", authMiddleware, getMe);

export default router;
