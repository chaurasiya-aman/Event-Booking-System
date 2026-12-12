
import { Router } from "express";
import {
    bookEvent,
    cancelBooking,
    getBooking,
    getMyBookings,
    updateBooking
} from "../controllers/booking.js";
import { authenticate } from "../middleware/authenticate.js";

const router = Router();

router.post("/events/:id/book", authenticate, bookEvent);

router.get("/bookings", authenticate, getMyBookings);
router.get("/bookings/:id", authenticate, getBooking);

router.put("/bookings/:id", authenticate, updateBooking);
router.delete("/bookings/:id", authenticate, cancelBooking);

export default router;
