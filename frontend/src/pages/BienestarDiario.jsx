import { useQueryClient, useQuery, useMutation } from '@tanstack/react-query'
import { misionApi } from '../api/misionApi'
import { progresoApi } from '../api/progresoApi'
import MisionCard from '../components/MisionCard'
import ArbolDeProgreso from '../components/ArbolDeProgreso'
import MensajeMotivacional from '../components/MensajeMotivacional'

export default function BienestarDiario() {
  const queryClient = useQueryClient()
  const { data: misiones, isLoading } = useQuery({ queryKey: ['misiones-hoy'], queryFn: misionApi.obtenerDeHoy })
  const { data: estadisticas } = useQuery({ queryKey: ['estadisticas', 7], queryFn: () => progresoApi.obtenerEstadisticas(7) })

  const completarMutation = useMutation({
    mutationFn: (id) => misionApi.completar(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['misiones-hoy'] })
      queryClient.invalidateQueries({ queryKey: ['estadisticas'] })
    }
  })

  const completadas = misiones?.filter((m) => m.estado === 'COMPLETADA').length ?? 0

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-sage-700 dark:text-sage-100 mb-1">Bienestar diario</h1>
      <MensajeMotivacional className="mb-6" />

      <div className="grid md:grid-cols-3 gap-6">
        <ArbolDeProgreso semillas={estadisticas?.semillasSalud ?? 0} racha={estadisticas?.rachaDiasConsecutivos ?? 0} />

        <div className="md:col-span-2 card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-semibold text-sage-700 dark:text-sage-100">Misiones de hoy</h2>
            {misiones && <span className="text-sm text-sage-500 dark:text-sage-400">{completadas}/{misiones.length}</span>}
          </div>

          {isLoading && <p className="text-sage-500 dark:text-sage-400">Cargando misiones...</p>}

          <ul className="space-y-2">
            {misiones?.map((mision) => (
              <MisionCard
                key={mision.id}
                mision={mision}
                onCompletar={(id) => completarMutation.mutate(id)}
                cargando={completarMutation.isPending}
              />
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
