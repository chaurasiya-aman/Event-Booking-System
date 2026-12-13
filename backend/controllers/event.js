
import prisma from "../db/prisma.js";

function isValidDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function isValidTime(value) {
  return typeof value === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

function isEventInFuture(event) {
  const eventDate = new Date(`${event.date}T${event.time}:00`);

  return !Number.isNaN(eventDate.getTime()) && eventDate > new Date();
}

function getPrice(value) {
  const price = Number(value);

  return Number.isFinite(price) && price >= 0 ? price : null;
}

function getSeatCount(value) {
  const seats = Number(value);

  return Number.isInteger(seats) && seats >= 0 ? seats : null;
}

function handleError(res, error, message) {
  if (error.code === "P2002") {
    return res.status(409).json({
      message: "Event code already exists.",
    });
  }

  if (error.code === "P2003") {
    return res.status(409).json({
      message: "Cannot delete an event that has bookings.",
    });
  }

  console.error(error);

  return res.status(500).json({ message });
}

export async function createEvent(req, res) {
  try {
    const {
      code,
      name,
      venue,
      category,
      date,
      time,
      price,
      availableSeats,
      totalSeats,
      description,
      location,
      image,
      featured,
    } = req.body;

    if (
      typeof code !== "string" ||
      typeof name !== "string" ||
      typeof venue !== "string" ||
      typeof category !== "string" ||
      !code.trim() ||
      !name.trim() ||
      !venue.trim() ||
      !category.trim()
    ) {
      return res.status(400).json({
        message: "Code, name, venue and category are required.",
      });
    }

    if (!isValidDate(date) || !isValidTime(time)) {
      return res.status(400).json({
        message: "Enter a valid event date and time.",
      });
    }

    const eventPrice = getPrice(price);
    const total = getSeatCount(totalSeats);

    // New events start with all seats available unless explicitly supplied.
    const available = getSeatCount(availableSeats ?? totalSeats);

    if (
      eventPrice === null ||
      available === null ||
      total === null ||
      total === 0 ||
      available > total
    ) {
      return res.status(400).json({
        message: "Enter a valid price and seat quantity.",
      });
    }

    if (featured !== undefined && typeof featured !== "boolean") {
      return res.status(400).json({
        message: "Featured must be a boolean value.",
      });
    }

    const event = await prisma.event.create({
      data: {
        code: code.trim(),
        name: name.trim(),
        venue: venue.trim(),
        category: category.trim(),
        date,
        time,
        price: eventPrice,
        availableSeats: available,
        totalSeats: total,
        description: description ?? "",
        location: location ?? "",
        image: image ?? "",
        featured: featured ?? false,
      },
    });

    return res.status(201).json({
      message: "Event created successfully.",
      event,
    });
  } catch (error) {
    return handleError(res, error, "Unable to create event.");
  }
}

export async function getEvents(req, res) {
  try {
    const today = new Date().toISOString().slice(0, 10);

    const events = await prisma.event.findMany({
      where: {
        date: { gte: today },
      },
      orderBy: [{ date: "asc" }, { time: "asc" }],
    });

    const upcomingEvents = events.filter(isEventInFuture);

    return res.status(200).json({
      count: upcomingEvents.length,
      events: upcomingEvents,
    });
  } catch (error) {
    return handleError(res, error, "Unable to fetch events.");
  }
}

export async function searchEvents(req, res) {
  try {
    const { name, venue, category, startDate, endDate, minPrice, maxPrice } =
      req.query;

    const where = {};

    if (name) {
      where.name = { contains: name };
    }

    if (venue) {
      where.venue = { contains: venue };
    }

    if (category) {
      where.category = { contains: category };
    }

    if (startDate || endDate) {
      if (
        (startDate && !isValidDate(startDate)) ||
        (endDate && !isValidDate(endDate))
      ) {
        return res.status(400).json({
          message: "Enter a valid date range.",
        });
      }

      if (startDate && endDate && startDate > endDate) {
        return res.status(400).json({
          message: "Start date cannot be after end date.",
        });
      }

      where.date = {};

      if (startDate) where.date.gte = startDate;
      if (endDate) where.date.lte = endDate;
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      const minimum = minPrice === undefined ? 0 : getPrice(minPrice);
      const maximum = maxPrice === undefined ? null : getPrice(maxPrice);

      if (
        minimum === null ||
        (maxPrice !== undefined && maximum === null) ||
        (maximum !== null && minimum > maximum)
      ) {
        return res.status(400).json({
          message: "Enter a valid price range.",
        });
      }

      where.price = {};

      if (minPrice !== undefined) where.price.gte = minimum;
      if (maxPrice !== undefined) where.price.lte = maximum;
    }

    const events = await prisma.event.findMany({
      where,
      orderBy: [{ date: "asc" }, { time: "asc" }],
    });

    const upcomingEvents = events.filter(isEventInFuture);

    return res.status(200).json({
      count: upcomingEvents.length,
      events: upcomingEvents,
    });
  } catch (error) {
    return handleError(res, error, "Unable to search events.");
  }
}

export async function updateEvent(req, res) {
  try {
    const eventId = req.params.id;

    const existingEvent = await prisma.event.findUnique({
      where: { id: eventId },
    });

    if (!existingEvent) {
      return res.status(404).json({
        message: "Event not found.",
      });
    }

    const {
      code,
      name,
      venue,
      category,
      date,
      time,
      price,
      description,
      location,
      image,
      featured,
    } = req.body;

    const data = {};

    const stringFields = {
      code,
      name,
      venue,
      category,
      description,
      location,
      image,
    };

    for (const [field, value] of Object.entries(stringFields)) {
      if (value !== undefined) {
        if (typeof value !== "string") {
          return res.status(400).json({
            message: `${field} must be a string.`,
          });
        }

        if (
          ["code", "name", "venue", "category"].includes(field) &&
          !value.trim()
        ) {
          return res.status(400).json({
            message: `${field} cannot be empty.`,
          });
        }

        data[field] = value.trim();
      }
    }

    const updatedDate = date ?? existingEvent.date;
    const updatedTime = time ?? existingEvent.time;

    if (
      (date !== undefined && !isValidDate(date)) ||
      (time !== undefined && !isValidTime(time))
    ) {
      return res.status(400).json({
        message: "Enter a valid event date and time.",
      });
    }

    if (!isValidDate(updatedDate) || !isValidTime(updatedTime)) {
      return res.status(400).json({
        message: "Event date and time are invalid.",
      });
    }

    if (date !== undefined) data.date = date;
    if (time !== undefined) data.time = time;

    if (price !== undefined) {
      const eventPrice = getPrice(price);

      if (eventPrice === null) {
        return res.status(400).json({
          message: "Enter a valid ticket price.",
        });
      }

      data.price = eventPrice;
    }

    if (featured !== undefined) {
      if (typeof featured !== "boolean") {
        return res.status(400).json({
          message: "Featured must be a boolean value.",
        });
      }

      data.featured = featured;
    }

    const event = await prisma.event.update({
      where: { id: eventId },
      data,
    });

    return res.status(200).json({
      message: "Event updated successfully.",
      event,
    });
  } catch (error) {
    return handleError(res, error, "Unable to update event.");
  }
}

export async function deleteEvent(req, res) {
  try {
    const eventId = req.params.id;

    const existingEvent = await prisma.event.findUnique({
      where: { id: eventId },
    });

    if (!existingEvent) {
      return res.status(404).json({
        message: "Event not found.",
      });
    }

    const event = await prisma.event.delete({
      where: { id: eventId },
    });

    return res.status(200).json({
      message: "Event deleted successfully.",
      eventId: event.id,
    });
  } catch (error) {
    return handleError(res, error, "Unable to delete event.");
  }
}

export async function addSeats(req, res) {
  try {
    const eventId = req.params.id;
    const seatsToAdd = getSeatCount(req.body.seats);

    if (seatsToAdd === null || seatsToAdd <= 0) {
      return res.status(400).json({
        message: "Enter a valid number of seats.",
      });
    }

    const existingEvent = await prisma.event.findUnique({
      where: { id: eventId },
    });

    if (!existingEvent) {
      return res.status(404).json({
        message: "Event not found.",
      });
    }

    const event = await prisma.event.update({
      where: { id: eventId },
      data: {
        totalSeats: {
          increment: seatsToAdd,
        },
        availableSeats: {
          increment: seatsToAdd,
        },
      },
    });

    return res.status(200).json({
      message: "Seats added successfully.",
      event,
    });
  } catch (error) {
    return handleError(res, error, "Unable to add seats.");
  }
}
