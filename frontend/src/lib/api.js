import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

// Attach token from localStorage on every request
api.interceptors.request.use(config => {
  const token = localStorage.getItem('gorilla_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const getReports    = ()     => api.get('/reports').then(r => r.data)
export const getReport     = (id)   => api.get(`/reports/${id}`).then(r => r.data)
export const createReport  = (data) => api.post('/reports', data).then(r => r.data)
export const deleteReport  = (id)   => api.delete(`/reports/${id}`).then(r => r.data)
export const updateStatus  = (id, status) => api.patch(`/reports/${id}/status`, { status }).then(r => r.data)
