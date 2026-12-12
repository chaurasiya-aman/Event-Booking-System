import apiClient from './apiClient'

export const bookingService = {
  book: (eventId, tickets) => apiClient.post(`/api/events/${eventId}/book`, { tickets }),
  getMine: () => apiClient.get('/api/bookings/me'),
  cancel: (bookingId) => apiClient.post(`/api/bookings/${bookingId}/cancel`),
}
