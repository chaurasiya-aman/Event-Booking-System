import { useCallback, useEffect, useMemo, useState } from 'react'
import { mockEvents } from '../data/mockEvents'
import { eventService } from '../services/eventService'

function unwrapEvents(response) {
  const body = response.data?.data ?? response.data
  const events = Array.isArray(body) ? body : body?.events
  if (!Array.isArray(events)) throw new Error('The server response did not contain an events list.')
  return events
}

function toApiEvent(event) {
  return {
    code: event.code,
    name: event.name,
    venue: event.venue,
    category: event.category,
    date: event.date,
    time: event.time,
    price: Number(event.price),
    availableSeats: Number(event.availableSeats),
    totalSeats: Number(event.totalSeats ?? event.availableSeats),
    description: event.description || '',
    location: event.location || '',
    image: event.image || '',
    featured: Boolean(event.featured),
  }
}

export function useEvents(token, initialEvents = mockEvents) {
  const [events, setEvents] = useState(initialEvents)
  const [loading, setLoading] = useState(Boolean(token))
  const [error, setError] = useState('')

  const reloadEvents = useCallback(async () => {
    if (!token) {
      setEvents(initialEvents)
      setLoading(false)
      setError('')
      return
    }

    setLoading(true)
    setError('')
    try {
      const response = await eventService.getAll()
      setEvents(unwrapEvents(response))
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.message || 'Unable to load events.')
      throw requestError
    } finally {
      setLoading(false)
    }
  }, [token, initialEvents])

  useEffect(() => {
    if (!token) {
      setEvents(initialEvents)
      setLoading(false)
      setError('')
      return
    }
    reloadEvents().catch((requestError) => {
      setError(requestError.response?.data?.message || requestError.message || 'Unable to load events.')
    })
  }, [initialEvents, reloadEvents, token])

  const refreshAfterMutation = useCallback(async () => {
    try {
      await reloadEvents()
    } catch (requestError) {
      setError(`Changes were saved, but the event list could not be refreshed: ${requestError.response?.data?.message || requestError.message}`)
    }
  }, [reloadEvents])

  const addEvent = useCallback(async (event) => {
    await eventService.create(toApiEvent(event))
    await refreshAfterMutation()
  }, [refreshAfterMutation])

  const updateEvent = useCallback(async (id, updates) => {
    await eventService.update(id, toApiEvent(updates))
    await refreshAfterMutation()
  }, [refreshAfterMutation])

  const deleteEvent = useCallback(async (id) => {
    await eventService.delete(id)
    await refreshAfterMutation()
  }, [refreshAfterMutation])

  const addSeats = useCallback(async (id, seats) => {
    await eventService.addSeats(id, Number(seats))
    await refreshAfterMutation()
  }, [refreshAfterMutation])

  return useMemo(
    () => ({ events, loading, error, reloadEvents, addEvent, updateEvent, deleteEvent, addSeats }),
    [events, loading, error, reloadEvents, addEvent, updateEvent, deleteEvent, addSeats],
  )
}
