
import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  getAllEvents,
  createEvent,
  updateEvent,
  deleteEvent,
  addSeats,
} from '../services/eventService'

export function useEvents() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const reloadEvents = useCallback(async () => {
    try {
      setLoading(true)
      setError('')

      const response = await getAllEvents()
      const eventList = Array.isArray(response) ? response : response.events

      setEvents(eventList || [])
      return eventList || []
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to fetch events'
      setError(message)
      console.error('Fetch events error:', err)
      return []
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    reloadEvents()
  }, [reloadEvents])

  const addEvent = useCallback(async (eventData) => {
    const response = await createEvent(eventData)
    await reloadEvents()
    return response
  }, [reloadEvents])

  const updateEventById = useCallback(async (eventId, eventData) => {
    const response = await updateEvent(eventId, eventData)
    await reloadEvents()
    return response
  }, [reloadEvents])

  const deleteEventById = useCallback(async (eventId) => {
    const response = await deleteEvent(eventId)
    await reloadEvents()
    return response
  }, [reloadEvents])

  const addSeatsToEvent = useCallback(async (eventId, seats) => {
    const response = await addSeats(eventId, seats)
    await reloadEvents()
    return response
  }, [reloadEvents])

  return useMemo(
    () => ({
      events,
      loading,
      error,
      reloadEvents,
      addEvent,
      updateEvent: updateEventById,
      deleteEvent: deleteEventById,
      addSeats: addSeatsToEvent,
    }),
    [
      events,
      loading,
      error,
      reloadEvents,
      addEvent,
      updateEventById,
      deleteEventById,
      addSeatsToEvent,
    ],
  )
}
