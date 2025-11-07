import { api } from './api.js'

export const AdminService = {
  listUsers: () => api.get('/admin/users'),
  listHotels: () => api.get('/admin/hotels'),
  listFlights: () => api.get('/admin/flights'),
  listBuses: () => api.get('/admin/buses'),
  addHotel: (adminId, payload) => api.post(`/admin/addHotel/${adminId}`, payload),
  updateHotel: (adminId, id, payload) => api.put(`/admin/updateHotel/${adminId}/${id}`, payload),
  deleteHotel: (adminId, id) => api.delete(`/admin/deleteHotel/${adminId}/${id}`),
  addFlight: (adminId, payload) => api.post(`/admin/addFlight/${adminId}`, payload),
  updateFlight: (adminId, id, payload) => api.put(`/admin/updateFlight/${adminId}/${id}`, payload),
  deleteFlight: (adminId, id) => api.delete(`/admin/deleteFlight/${adminId}/${id}`),
  addBus: (adminId, payload) => api.post(`/admin/addBus/${adminId}`, payload),
  updateBus: (adminId, id, payload) => api.put(`/admin/updateBus/${adminId}/${id}`, payload),
  deleteBus: (adminId, id) => api.delete(`/admin/deleteBus/${adminId}/${id}`),
  grantAdmin: (userId) => api.put(`/admin/users/${userId}/grant`)
}


