import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { authApi } from '../api/authApi'
import { useAuthStore } from '../context/authStore'

export default function Registro() {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const [errorServidor, setErrorServidor] = useState(null)
  const [enviando, setEnviando] = useState(false)
  const login = useAuthStore((s) => s.login)
  const navigate = useNavigate()

  const onSubmit = async (data) => {
    setErrorServidor(null)
    setEnviando(true)
    try {
      const respuesta = await authApi.registrar(data)
      login(respuesta)
      navigate('/evaluacion')
    } catch (err) {
      setErrorServidor(err.response?.data?.message || 'No pudimos crear tu cuenta. Intenta de nuevo.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-sage-50 dark:bg-sage-900 px-4 py-10">
      <div className="card w-full max-w-md">
        <h1 className="font-display text-3xl font-bold text-sage-700 dark:text-sage-100 mb-1">Empecemos con calma</h1>
        <p className="text-sage-500 dark:text-sage-400 mb-6">
          Crea tu cuenta. Despues te haremos algunas preguntas sencillas para armar tu plan.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <div>
            <label className="label" htmlFor="nombre">Nombre</label>
            <input id="nombre" className="input" autoComplete="name" {...register('nombre', { required: 'Ingresa tu nombre' })} />
            {errors.nombre && <p role="alert" className="text-red-600 text-sm mt-1">{errors.nombre.message}</p>}
          </div>

          <div>
            <label className="label" htmlFor="email">Correo electronico</label>
            <input
              id="email"
              type="email"
              className="input"
              autoComplete="email"
              {...register('email', { required: 'Ingresa tu correo' })}
            />
            {errors.email && <p role="alert" className="text-red-600 text-sm mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="label" htmlFor="password">Contrasena</label>
            <input
              id="password"
              type="password"
              className="input"
              autoComplete="new-password"
              {...register('password', {
                required: 'Ingresa una contrasena',
                minLength: { value: 8, message: 'Debe tener al menos 8 caracteres' }
              })}
            />
            {errors.password && <p role="alert" className="text-red-600 text-sm mt-1">{errors.password.message}</p>}
          </div>

          <div>
            <label className="label" htmlFor="fechaNacimiento">Fecha de nacimiento (opcional)</label>
            <input id="fechaNacimiento" type="date" className="input" {...register('fechaNacimiento')} />
          </div>

          {errorServidor && <p role="alert" className="text-red-600 text-sm">{errorServidor}</p>}

          <button type="submit" disabled={enviando} className="btn-primary w-full">
            {enviando ? 'Creando tu cuenta...' : 'Crear cuenta'}
          </button>
        </form>

        <p className="text-center text-sm text-sage-500 dark:text-sage-400 mt-6">
          Ya tienes cuenta?{' '}
          <Link to="/login" className="text-slateblue-600 dark:text-slateblue-300 font-semibold underline">
            Inicia sesion
          </Link>
        </p>
      </div>
    </div>
  )
}
