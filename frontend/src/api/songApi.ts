import axios from 'axios'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
})

export const fetchSongs = (params?: any) => API.get('/songs', { params })
export const createSong = (data: any) => API.post('/songs', data)
export const updateSong = (id: string, data: any) => API.put(`/songs/${id}`, data)
export const deleteSong = (id: string) => API.delete(`/songs/${id}`)
export const fetchStats = () => API.get('/songs/stats')
