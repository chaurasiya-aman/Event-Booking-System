
import { Router } from "express";
import {
    createEvent,
    getEvents as getAllEvents,
    searchEvents,
    updateEvent,
    deleteEvent,
    addSeats
} from "../controllers/event.js";

import { authenticate } from "../middleware/authenticate.js";
import { authorizeAdmin } from "../middleware/authorizeAdmin.js";

const router = Router();

router.get("/search", searchEvents);
router.get("/", getAllEvents);

router.post("/", authenticate, authorizeAdmin, createEvent);
router.put("/:id", authenticate, authorizeAdmin, updateEvent);
router.patch("/:id/seats", authenticate, authorizeAdmin, addSeats);
router.delete("/:id", authenticate, authorizeAdmin, deleteEvent);

export default router;
