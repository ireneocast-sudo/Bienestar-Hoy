import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './router/ProtectedRoute'
import Layout from './components/Layout'
import Login from './pages/Login'
import Registro from './pages/Registro'
import EvaluacionInicial from './pages/EvaluacionInicial'
import Dashboard from './pages/Dashboard'
import Ejercicios from './pages/Ejercicios'
import DetalleEjercicio from './pages/DetalleEjercicio'
import MiPlan from './pages/MiPlan'
import BienestarDiario from './pages/BienestarDiario'
import Estadisticas from './pages/Estadisticas'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Registro />} />

      <Route
        path="/evaluacion"
        element={
          <ProtectedRoute requiereEvaluacion={false}>
            <EvaluacionInicial />
          </ProtectedRoute>
        }
      />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/plan"
        element={
          <ProtectedRoute>
            <Layout>
              <MiPlan />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/ejercicios"
        element={
          <ProtectedRoute>
            <Layout>
              <Ejercicios />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/ejercicios/:id"
        element={
          <ProtectedRoute>
            <Layout>
              <DetalleEjercicio />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/bienestar"
        element={
          <ProtectedRoute>
            <Layout>
              <BienestarDiario />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/estadisticas"
        element={
          <ProtectedRoute>
            <Layout>
              <Estadisticas />
            </Layout>
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
