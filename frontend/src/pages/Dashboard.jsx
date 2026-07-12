import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { planApi } from '../api/planApi'
import { misionApi } from '../api/misionApi'
import { progresoApi } from '../api/progresoApi'
import { useAuthStore } from '../context/authStore'
import ArbolDeProgreso from '../components/ArbolDeProgreso'
import MensajeMotivacional from '../components/MensajeMotivacional'
import EjercicioCard from '../components/EjercicioCard'

const NIVEL_LABELS = {
  NIVEL_0_NUNCA_HA_ENTRENADO: 'Recien empezando',
  NIVEL_1_MUY_SEDENTARIO: 'Muy sedentario',
  NIVEL_2_PRINCIPIANTE: 'Principiante',
  NIVEL_3_INTERMEDIO: 'Intermedio'
}

export default function Dashboard() {
  const usuario = useAuthStore((s) => s.usuario)
  const { data: plan } = useQuery({ queryKey: ['plan-activo'], queryFn: planApi.obtenerActivo })
  const { data: misiones } = useQuery({ queryKey: ['misiones-hoy'], queryFn: misionApi.obtenerDeHoy })
  const { data: estadisticas } = useQuery({ queryKey: ['estadisticas', 7], queryFn: () => progresoApi.obtenerEstadisticas(7) })

  const semanaActual = plan?.semanas?.[0]
  const hoyDiaSemana = ((new Date().getDay() + 6) % 7) + 1 // 1=lunes ... 7=domingo
  const ejerciciosDeHoy = semanaActual?.dias?.find((d) => d.diaSemana === hoyDiaSemana)?.ejercicios ?? []
  const misionesPendientes = misiones?.filter((m) => m.estado === 'PENDIENTE').length ?? 0

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl font-bold text-sage-700 dark:text-sage-100">
          Hola, {usuario?.nombre?.split(' ')[0] ?? ''}
        </h1>
        <MensajeMotivacional className="mt-1" />
      </header>

      <div className="grid md:grid-cols-3 gap-6">
        <ArbolDeProgreso semillas={estadisticas?.semillasSalud ?? 0} racha={estadisticas?.rachaDiasConsecutivos ?? 0} />

        <div className="card md:col-span-2 flex flex-col justify-between">
          <div>
            <p className="text-sm text-sage-500 dark:text-sage-400 mb-1">Tu nivel actual</p>
            <p className="font-display text-2xl font-semibold text-sage-700 dark:text-sage-100">
              {NIVEL_LABELS[plan?.nivelUsuario] ?? '...'}
            </p>
            {semanaActual && (
              <p className="text-sage-500 dark:text-sage-400 mt-2">
                Esta semana tu meta son {semanaActual.minutosDiariosObjetivo} minutos al dia. Vamos paso a paso.
              </p>
            )}
          </div>
          <div className="flex gap-3 mt-4">
            <Link to="/plan" className="btn-primary">Ver mi plan de hoy</Link>
            <Link to="/bienestar" className="btn-secondary">
              {misionesPendientes > 0 ? `${misionesPendientes} misiones pendientes` : 'Misiones del dia'}
            </Link>
          </div>
        </div>
      </div>

      {ejerciciosDeHoy.length > 0 && (
        <section>
          <h2 className="font-display text-xl font-semibold text-sage-700 dark:text-sage-100 mb-3">Ejercicios de hoy</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ejerciciosDeHoy.map((e) => (
              <EjercicioCard key={e.id} ejercicio={e} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
