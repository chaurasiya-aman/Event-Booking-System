
import api from './api'

export const getAllEvents = async () => {
  const response = await api.get('/events')
  return response.data
}

export const getEventById = async (eventId) => {
  const response = await api.get(`/events/${eventId}`)
  return response.data
}

export const createEvent = async (eventData) => {
  const response = await api.post('/events', eventData)
  return response.data
}

export const updateEvent = async (eventId, eventData) => {
  const response = await api.put(`/events/${eventId}`, eventData)
  return response.data
}

export const deleteEvent = async (eventId) => {
  const response = await api.delete(`/events/${eventId}`)
  return response.data
}

export const addSeats = async (eventId, seats) => {
  const response = await api.patch(`/events/${eventId}/seats`, { seats })
  return response.data
}
