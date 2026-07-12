import axios from 'axios'
import { useAuthStore } from '../context/authStore'

// En desarrollo, Vite proxea /api hacia el backend local (ver vite.config.js).
// En produccion (ej. GitHub Pages) no hay proxy posible: define VITE_API_URL
// en un archivo .env.production apuntando a tu backend ya desplegado
// (ej. Render/Railway), por ejemplo: VITE_API_URL=https://tu-backend.onrender.com/api
export const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api'
})

// Adjunta el token JWT a cada peticion, si existe sesion activa
axiosClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Si el token expira o es invalido, cierra sesion automaticamente
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout()
    }
    return Promise.reject(error)
  }
)
