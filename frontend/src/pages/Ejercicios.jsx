import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { ejerciciosApi } from '../api/ejerciciosApi'
import EjercicioCard from '../components/EjercicioCard'

const CATEGORIAS = [
  ['', 'Todas'],
  ['SIN_EQUIPO_ESTIRAMIENTOS', 'Estiramientos'],
  ['SIN_EQUIPO_CAMINATA_EN_CASA', 'Caminata en casa'],
  ['SIN_EQUIPO_SENTARSE_LEVANTARSE', 'Sentarse y levantarse'],
  ['SIN_EQUIPO_MOVILIDAD', 'Movilidad'],
  ['SIN_EQUIPO_RESPIRACION', 'Respiracion'],
  ['SIN_EQUIPO_EQUILIBRIO', 'Equilibrio'],
  ['BANDAS_PIERNAS', 'Bandas: piernas'],
  ['MANCUERNAS_LIGERAS', 'Mancuernas ligeras'],
  ['SILLA_ADULTO_MAYOR', 'En silla'],
  ['OFICINA_SENTADO', 'Oficina'],
  ['DESCANSO_ACTIVO', 'Descanso activo'],
  ['OJOS_20_20_20', 'Ojos'],
  ['MANOS_TUNEL_CARPIANO', 'Manos'],
  ['CUELLO_MOVILIDAD_CERVICAL', 'Cuello'],
  ['MANDIBULA_BRUXISMO', 'Mandibula'],
  ['ANTES_DE_DORMIR_RELAJACION', 'Antes de dormir']
]

export default function Ejercicios() {
  const [categoria, setCategoria] = useState('')
  const { data: ejercicios, isLoading } = useQuery({
    queryKey: ['ejercicios', categoria],
    queryFn: () => ejerciciosApi.listar(categoria || undefined)
  })

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-sage-700 dark:text-sage-100 mb-1">Catalogo de ejercicios</h1>
      <p className="text-sage-500 dark:text-sage-400 mb-6">Explora a tu ritmo. Cada ejercicio explica como hacerlo bien y con seguridad.</p>

      <div className="flex gap-2 overflow-x-auto pb-2 mb-6" role="tablist" aria-label="Filtrar por categoria">
        {CATEGORIAS.map(([valor, texto]) => (
          <button
            key={valor}
            role="tab"
            aria-selected={categoria === valor}
            onClick={() => setCategoria(valor)}
            className={`shrink-0 px-4 py-2 rounded-xl2 text-sm font-medium border-2 transition-colors ${
              categoria === valor
                ? 'bg-sage-500 border-sage-500 text-white'
                : 'bg-white dark:bg-sage-800 border-sage-200 dark:border-sage-700 text-sage-600 dark:text-sage-300'
            }`}
          >
            {texto}
          </button>
        ))}
      </div>

      {isLoading && <p className="text-sage-500 dark:text-sage-400">Cargando ejercicios...</p>}

      {ejercicios?.length === 0 && (
        <p className="text-sage-500 dark:text-sage-400">No hay ejercicios en esta categoria todavia.</p>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ejercicios?.map((e) => (
          <EjercicioCard key={e.id} ejercicio={e} />
        ))}
      </div>
    </div>
  )
}
