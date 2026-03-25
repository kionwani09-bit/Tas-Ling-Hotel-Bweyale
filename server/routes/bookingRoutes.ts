import express from "express";
import { createBooking, getUserBookings, getAllBookings, updateBookingStatus, processPayment, deleteBooking } from "../controllers/bookingController.ts";
import { authMiddleware, adminMiddleware } from "../middleware/auth.ts";

const router = express.Router();

router.post("/", authMiddleware, createBooking);
router.get("/my", authMiddleware, getUserBookings);
router.get("/all", authMiddleware, adminMiddleware, getAllBookings);
router.put("/:id", authMiddleware, adminMiddleware, updateBookingStatus);
router.delete("/:id", authMiddleware, adminMiddleware, deleteBooking);
router.post("/pay/:id", authMiddleware, processPayment);

export default router;
