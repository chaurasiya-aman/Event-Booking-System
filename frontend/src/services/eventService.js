import apiClient from './apiClient'

export const eventService = {
  create: (payload) => apiClient.post('/api/events', payload),
  getAll: () => apiClient.get('/api/events'),
  search: (params) => apiClient.get('/api/events/search', { params }),
  getById: (id) => apiClient.get(`/api/events/${id}`),
  update: (id, payload) => apiClient.put(`/api/events/${id}`, payload),
  delete: (id) => apiClient.delete(`/api/events/${id}`),
  addSeats: (id, seats) => apiClient.post(`/api/events/${id}/add-seats`, { seats }),
}
