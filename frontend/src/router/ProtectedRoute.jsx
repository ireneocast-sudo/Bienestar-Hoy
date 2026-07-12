import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../context/authStore'

/** Redirige a /login si no hay sesion, y a /evaluacion si aun no la ha completado. */
export default function ProtectedRoute({ children, requiereEvaluacion = true }) {
  const { token, usuario } = useAuthStore()

  if (!token) {
    return <Navigate to="/login" replace />
  }

  if (requiereEvaluacion && usuario && !usuario.evaluacionCompletada) {
    return <Navigate to="/evaluacion" replace />
  }

  return children
}
