import { api } from './api.js'

export const BookingService = {
  listByUser: (userId) => api.get(`/bookings/user/${userId}`),
  create: (payload) => api.post(`/bookings/create`, payload),
  update: (id, payload) => api.put(`/bookings/update/${id}`, payload),
  remove: (id) => api.delete(`/bookings/delete/${id}`)
}


