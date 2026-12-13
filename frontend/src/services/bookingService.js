
import api from './api'

export const bookEvent = async (eventId, tickets) => {
  const response = await api.post(`/bookings/events/${eventId}/book`, {
    tickets,
  })

  return response.data
}

export const getMyBookings = async () => {
  const response = await api.get('/bookings/me')
  return response.data
}

export const getAllBookings = async () => {
  const response = await api.get('/bookings')
  return response.data
}

export const cancelBooking = async (bookingId) => {
  const response = await api.post(`/bookings/${bookingId}/cancel`)
  return response.data
}
