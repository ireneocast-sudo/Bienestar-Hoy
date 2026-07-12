import { useState } from 'react'
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { progresoApi } from '../api/progresoApi'

function Grafica({ titulo, datos, color, unidad }) {
  const tieneDatos = datos && datos.some((d) => d.valor > 0)
  return (
    <div className="card">
      <h2 className="font-display font-semibold text-sage-700 dark:text-sage-100 mb-3">{titulo}</h2>
      {tieneDatos ? (
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={datos}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-sage-100 dark:stroke-sage-700" />
            <XAxis
              dataKey="fecha"
              tickFormatter={(f) => f.slice(5)}
              tick={{ fontSize: 12 }}
              stroke="currentColor"
              className="text-sage-400"
            />
            <YAxis tick={{ fontSize: 12 }} stroke="currentColor" className="text-sage-400" unit={unidad} />
            <Tooltip formatter={(v) => [`${v} ${unidad}`, titulo]} labelFormatter={(f) => `Fecha: ${f}`} />
            <Line type="monotone" dataKey="valor" stroke={color} strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <p className="text-sage-400 dark:text-sage-500 text-sm py-8 text-center">
          Aun no hay suficientes registros. Empieza a anotar tu progreso!
        </p>
      )}
    </div>
  )
}

export default function Estadisticas() {
  const queryClient = useQueryClient()
  const { data: estadisticas, isLoading } = useQuery({
    queryKey: ['estadisticas', 30],
    queryFn: () => progresoApi.obtenerEstadisticas(30)
  })

  const [form, setForm] = useState({ minutosEjercitados: '', vasosAgua: '', pesoKg: '' })
  const [confirmado, setConfirmado] = useState(false)

  const registrarMutation = useMutation({
    mutationFn: (data) => progresoApi.registrarDelDia(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['estadisticas'] })
      setConfirmado(true)
      setForm({ minutosEjercitados: '', vasosAgua: '', pesoKg: '' })
      setTimeout(() => setConfirmado(false), 2500)
    }
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    registrarMutation.mutate({
      minutosEjercitados: form.minutosEjercitados ? Number(form.minutosEjercitados) : undefined,
      vasosAgua: form.vasosAgua ? Number(form.vasosAgua) : undefined,
      pesoKg: form.pesoKg ? Number(form.pesoKg) : undefined
    })
  }

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-sage-700 dark:text-sage-100 mb-1">Tu progreso</h1>
      <p className="text-sage-500 dark:text-sage-400 mb-6">Aqui puedes ver como ha ido cambiando tu constancia, no la perfeccion.</p>

      <form onSubmit={handleSubmit} className="card mb-6">
        <h2 className="font-display font-semibold text-sage-700 dark:text-sage-100 mb-3">Registrar hoy</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="label" htmlFor="minutosEjercitados">Minutos ejercitados</label>
            <input
              id="minutosEjercitados" type="number" min="0" className="input"
              value={form.minutosEjercitados}
              onChange={(e) => setForm((f) => ({ ...f, minutosEjercitados: e.target.value }))}
            />
          </div>
          <div>
            <label className="label" htmlFor="vasosAgua">Vasos de agua</label>
            <input
              id="vasosAgua" type="number" min="0" className="input"
              value={form.vasosAgua}
              onChange={(e) => setForm((f) => ({ ...f, vasosAgua: e.target.value }))}
            />
          </div>
          <div>
            <label className="label" htmlFor="pesoKg">Peso (kg)</label>
            <input
              id="pesoKg" type="number" step="0.1" min="0" className="input"
              value={form.pesoKg}
              onChange={(e) => setForm((f) => ({ ...f, pesoKg: e.target.value }))}
            />
          </div>
        </div>
        <div className="flex items-center gap-3 mt-4">
          <button type="submit" disabled={registrarMutation.isPending} className="btn-primary">
            {registrarMutation.isPending ? 'Guardando...' : 'Guardar'}
          </button>
          {confirmado && <span className="text-sage-600 dark:text-sage-300 text-sm">Registrado. Bien hecho.</span>}
        </div>
      </form>

      {isLoading ? (
        <p className="text-sage-500 dark:text-sage-400">Cargando estadisticas...</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          <Grafica titulo="Minutos ejercitados" datos={estadisticas?.serieMinutosEjercitados} color="#4F7965" unidad="min" />
          <Grafica titulo="Vasos de agua" datos={estadisticas?.serieAgua} color="#5B7FA6" unidad="" />
          <Grafica titulo="Peso" datos={estadisticas?.seriePeso} color="#D4A144" unidad="kg" />

          <div className="card flex flex-col justify-center items-center text-center">
            <p className="text-sm text-sage-500 dark:text-sage-400">Racha actual</p>
            <p className="font-display text-4xl font-bold text-sage-700 dark:text-sage-100 my-1">
              {estadisticas?.rachaDiasConsecutivos ?? 0}
            </p>
            <p className="text-sage-500 dark:text-sage-400 text-sm">dias consecutivos</p>
          </div>
        </div>
      )}
    </div>
  )
}
