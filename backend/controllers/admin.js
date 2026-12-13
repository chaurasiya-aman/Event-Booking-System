import prisma from "../db/prisma.js";
import { publicUser } from "../utils/publicUser.js";

export async function getMe(req, res) {
    try {
        const user = await prisma.user.findUnique({
            where: {
                id: req.user.id
            }
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        return res.status(200).json({
            message: "User profile fetched successfully.",
            user: publicUser(user)
        });

    } catch (error) {
        console.error("Get user error:", error);

        return res.status(500).json({
            message: "Failed to fetch user profile."
        });
    }
}

export async function addSeats(req, res) {
    try {
        const { id } = req.params;
        const seats = Number(req.body.seats);

        if (!Number.isInteger(seats) || seats <= 0) {
            return res.status(400).json({
                message: "Seats must be a positive integer."
            });
        }

        const event = await prisma.event.update({
            where: { id },
            data: {
                availableSeats: {
                    increment: seats
                },
                totalSeats: {
                    increment: seats
                }
            }
        });

        return res.status(200).json({
            message: "Seats added successfully.",
            event
        });

    } catch (error) {
        if (error.code === "P2025") {
            return res.status(404).json({
                message: "Event not found."
            });
        }

        console.error("Add seats error:", error);

        return res.status(500).json({
            message: "Failed to add seats."
        });
    }
}
