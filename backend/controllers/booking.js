import prisma from "../db/prisma.js";

function getTicketCount(value) {
    const tickets = Number(value);
    return Number.isInteger(tickets) && tickets > 0 ? tickets : null;
}

function isEventInFuture(event) {
    const eventDate = new Date(`${event.date}T${event.time}:00`);
    return !Number.isNaN(eventDate.getTime()) && eventDate > new Date();
}

function formatBooking(booking) {
    return {
        id: booking.id,
        userId: booking.userId,
        eventId: booking.eventId,
        eventName: booking.event.name,
        eventDate: booking.event.date,
        eventTime: booking.event.time,
        eventImage: booking.event.image,
        venue: booking.event.venue,
        tickets: booking.tickets,
        totalAmount: booking.totalAmount,
        status: booking.status,
        bookingDate: booking.createdAt
    };
}

function throwError(status, message) {
    const error = new Error(message);
    error.status = status;
    throw error;
}

function handleError(res, error, message) {
    if (error.status) {
        return res.status(error.status).json({
            message: error.message
        });
    }

    console.error(error);
    return res.status(500).json({ message });
}

export async function bookEvent(req, res) {
    const tickets = getTicketCount(req.body.tickets);

    if (!tickets) {
        return res.status(400).json({
            message: "Enter a valid ticket quantity."
        });
    }

    try {
        const booking = await prisma.$transaction(async (tx) => {
            const event = await tx.event.findUnique({
                where: { id: req.params.id }
            });

            if (!event) throwError(404, "Event not found.");

            if (!isEventInFuture(event)) {
                throwError(409, "Ticket sales have closed.");
            }

            const result = await tx.event.updateMany({
                where: {
                    id: event.id,
                    availableSeats: { gte: tickets }
                },
                data: {
                    availableSeats: { decrement: tickets }
                }
            });

            if (result.count === 0) {
                throwError(409, "Not enough seats available.");
            }

            return tx.booking.create({
                data: {
                    userId: req.user.id,
                    eventId: event.id,
                    tickets,
                    totalAmount: event.price * tickets
                },
                include: { event: true }
            });
        });

        return res.status(201).json({
            booking: formatBooking(booking)
        });

    } catch (error) {
        return handleError(res, error, "Unable to create booking.");
    }
}

export async function getMyBookings(req, res) {
    try {
        const bookings = await prisma.booking.findMany({
            where: { userId: req.user.id },
            include: { event: true },
            orderBy: { createdAt: "desc" }
        });

        return res.json({
            bookings: bookings.map(formatBooking)
        });

    } catch (error) {
        return handleError(res, error, "Unable to load bookings.");
    }
}

export async function cancelBooking(req, res) {
    try {
        const booking = await prisma.$transaction(async (tx) => {
            const currentBooking = await tx.booking.findFirst({
                where: {
                    id: req.params.id,
                    userId: req.user.id
                }
            });

            if (!currentBooking) {
                throwError(404, "Booking not found.");
            }

            if (currentBooking.status !== "confirmed") {
                throwError(409, "Booking is already cancelled.");
            }

            const result = await tx.booking.updateMany({
                where: {
                    id: currentBooking.id,
                    userId: req.user.id,
                    status: "confirmed"
                },
                data: { status: "cancelled" }
            });

            if (result.count === 0) {
                throwError(409, "Booking is already cancelled.");
            }

            await tx.event.update({
                where: { id: currentBooking.eventId },
                data: {
                    availableSeats: {
                        increment: currentBooking.tickets
                    }
                }
            });

            return tx.booking.findUnique({
                where: { id: currentBooking.id },
                include: { event: true }
            });
        });

        return res.json({
            booking: formatBooking(booking)
        });

    } catch (error) {
        return handleError(res, error, "Unable to cancel booking.");
    }
}


export async function getAllBookings(req, res) {
    try {
        const bookings = await prisma.booking.findMany({
            include: {
                event: true,
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                }
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        return res.status(200).json({
            count: bookings.length,
            bookings: bookings.map((booking) => ({
                ...formatBooking(booking),
                customerName: booking.user.name,
                customerEmail: booking.user.email,
                bookingDate: booking.createdAt.toISOString().slice(0, 10)
            }))
        });

    } catch (error) {
        return handleError(res, error, "Unable to load all bookings.");
    }
}
