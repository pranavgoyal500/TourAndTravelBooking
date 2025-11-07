import axios from 'axios'
import { getToken } from './auth.js'

export const api = axios.create({ baseURL: '/' })

api.interceptors.request.use(config => {
  const token = getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const AuthAPI = {
  login: (username, password) => api.post('/auth/login', { username, password }),
  register: (username, email, password) => api.post('/auth/register', { username, email, password })
}

export const UserAPI = {
  getBuses: () => api.get('/users/buses'),
  getFlights: () => api.get('/users/flights'),
  getHotels: () => api.get('/users/hotels')
}

export const AdminAPI = {
  addHotel: (adminId, hotel) => api.post(`/admin/addHotel/${adminId}`, hotel),
  addFlight: (adminId, flight) => api.post(`/admin/addFlight/${adminId}`, flight),
  addBus: (adminId, bus) => api.post(`/admin/addBus/${adminId}`, bus)
}


