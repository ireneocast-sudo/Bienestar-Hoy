import { useQuery } from '@tanstack/react-query'
import { planApi } from '../api/planApi'
import EjercicioCard from '../components/EjercicioCard'

const DIAS = ['Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado', 'Domingo']

export default function MiPlan() {
  const { data: plan, isLoading, error } = useQuery({ queryKey: ['plan-activo'], queryFn: planApi.obtenerActivo })

  if (isLoading) return <p className="text-sage-500 dark:text-sage-400">Cargando tu plan...</p>

  if (error) {
    return (
      <div className="card max-w-md">
        <p className="text-sage-600 dark:text-sage-300">
          Todavia no tienes un plan activo. Completa la evaluacion inicial para generar el tuyo.
        </p>
      </div>
    )
  }

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-sage-700 dark:text-sage-100 mb-1">Tu plan progresivo</h1>
      <p className="text-sage-500 dark:text-sage-400 mb-6">
        Empieza suave y crece semana a semana. Nunca es una carrera.
      </p>

      <div className="space-y-10">
        {plan.semanas.map((semana) => (
          <section key={semana.numeroSemana}>
            <div className="flex items-baseline justify-between mb-3">
              <h2 className="font-display text-xl font-semibold text-sage-700 dark:text-sage-100">
                Semana {semana.numeroSemana}
              </h2>
              <span className="text-sm text-sage-500 dark:text-sage-400">{semana.minutosDiariosObjetivo} min/dia</span>
            </div>

            <div className="space-y-6">
              {semana.dias.map((dia) => (
                <div key={dia.diaSemana}>
                  <h3 className="text-sm font-semibold text-sage-500 dark:text-sage-400 mb-2">{DIAS[dia.diaSemana - 1]}</h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {dia.ejercicios.map((e) => (
                      <EjercicioCard key={e.id} ejercicio={e} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
