
import { Router } from "express";
import {
    bookEvent,
    getMyBookings,
    cancelBooking,
    getAllBookings
} from "../controllers/booking.js";

import { authenticate } from "../middleware/authenticate.js";
import { authorizeAdmin } from "../middleware/authorizeAdmin.js";
import { addSeats } from "../controllers/admin.js";

const router = Router();

router.post("/events/:id/book", authenticate, bookEvent);

router.get("/me", authenticate, getMyBookings);

router.get("/", authenticate, authorizeAdmin, getAllBookings);

router.post("/events/:id/add-seats", authenticate, authorizeAdmin, addSeats);

router.post("/:id/cancel", authenticate, cancelBooking);

export default router;
