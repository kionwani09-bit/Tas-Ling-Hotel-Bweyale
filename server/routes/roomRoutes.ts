import express from "express";
import { getAllRooms, getRoomById, createRoom, updateRoom, deleteRoom } from "../controllers/roomController.ts";
import { authMiddleware, adminMiddleware } from "../middleware/auth.ts";

const router = express.Router();

router.get("/", getAllRooms);
router.get("/:id", getRoomById);
router.post("/", authMiddleware, adminMiddleware, createRoom);
router.put("/:id", authMiddleware, adminMiddleware, updateRoom);
router.delete("/:id", authMiddleware, adminMiddleware, deleteRoom);

export default router;
