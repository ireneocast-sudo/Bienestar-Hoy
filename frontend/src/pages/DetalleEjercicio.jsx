import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeft } from 'lucide-react'
import { ejerciciosApi } from '../api/ejerciciosApi'
import EjercicioAnimation from '../components/EjercicioAnimation'
import StickFigure from '../components/StickFigure'
import { POSES, poseSlugParaCategoria } from '../animation/poses'

function Bloque({ titulo, texto }) {
  if (!texto) return null
  return (
    <div>
      <h2 className="font-display font-semibold text-sage-700 dark:text-sage-100 mb-1">{titulo}</h2>
      <p className="text-sage-600 dark:text-sage-300">{texto}</p>
    </div>
  )
}

/** Construye una descripcion de respiracion legible a partir de los pasos de la animacion. */
function describirRespiracion(pasos) {
  const conRespiracion = pasos.filter((p) => p.respiracion)
  if (conRespiracion.length === 0) return null
  return (
    conRespiracion
      .map((p) => `${p.respiracion === 'inhala' ? 'Inhala' : 'Exhala'} al ${p.etiqueta.toLowerCase().replace(/^posicion (inicial|final): ?/, '')}`)
      .join('. ') + '.'
  )
}

// Aproximacion simple de que grupo muscular resaltar en el dibujo, segun el nombre del ejercicio
function grupoMuscularParaResaltar(musculosTrabajados = '') {
  const texto = musculosTrabajados.toLowerCase()
  if (texto.includes('pierna') || texto.includes('cuadriceps') || texto.includes('gluteo') || texto.includes('abductor')) return ['piernas']
  if (texto.includes('brazo') || texto.includes('biceps') || texto.includes('antebrazo') || texto.includes('muneca')) return ['brazos']
  if (texto.includes('hombro') || texto.includes('trapecio') || texto.includes('cervical') || texto.includes('cuello')) return ['hombros', 'cuello']
  if (texto.includes('espalda') || texto.includes('core') || texto.includes('abdomen') || texto.includes('diafragma')) return ['core']
  return []
}

export default function DetalleEjercicio() {
  const { id } = useParams()
  const { data: e, isLoading } = useQuery({
    queryKey: ['ejercicio', id],
    queryFn: () => ejerciciosApi.obtener(id)
  })

  if (isLoading) return <p className="text-sage-500 dark:text-sage-400">Cargando...</p>
  if (!e) return null

  // El backend guarda un "slug" de animacion en urlAnimacion; si no coincide con la libreria,
  // se elige automaticamente segun la categoria del ejercicio.
  const slug = POSES[e.urlAnimacion] ? e.urlAnimacion : poseSlugParaCategoria(e.categoria)
  const pasos = POSES[slug].pasos
  const posicionInicial = pasos[0]
  const posicionFinal = pasos[pasos.length - 1]
  const respiracionTexto = describirRespiracion(pasos)
  const resaltar = grupoMuscularParaResaltar(e.musculosTrabajados)

  return (
    <div className="max-w-2xl">
      <Link to="/ejercicios" className="inline-flex items-center gap-1 text-sage-500 dark:text-sage-400 mb-4 hover:underline">
        <ArrowLeft size={18} /> Volver al catalogo
      </Link>

      <div className="card space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-sage-700 dark:text-sage-100">{e.nombre}</h1>
          {(e.duracionSegundos || e.repeticiones) && (
            <p className="text-sage-500 dark:text-sage-400 mt-1">
              {e.series ? `${e.series} series de ` : ''}
              {e.repeticiones ? `${e.repeticiones} repeticiones` : `${Math.round((e.duracionSegundos || 0) / 60) || 1} minuto(s)`}
            </p>
          )}
        </div>

        {/* La animacion va primero: aprender el movimiento antes de leer el detalle */}
        <EjercicioAnimation animationSlug={slug} resaltarMusculos={resaltar} />

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-sage-50 dark:bg-sage-700/40 rounded-xl2 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-sage-500 dark:text-sage-400 mb-1">Posicion inicial</p>
            <p className="text-sage-700 dark:text-sage-200 text-sm">{posicionInicial.etiqueta}</p>
          </div>
          <div className="bg-sage-50 dark:bg-sage-700/40 rounded-xl2 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-sage-500 dark:text-sage-400 mb-1">Posicion final</p>
            <p className="text-sage-700 dark:text-sage-200 text-sm">{posicionFinal.etiqueta}</p>
          </div>
        </div>

        <div>
          <h2 className="font-display font-semibold text-sage-700 dark:text-sage-100 mb-2">Movimiento paso a paso</h2>
          <ol className="space-y-1.5">
            {pasos.map((p, i) => (
              <li key={i} className="flex gap-2 text-sage-600 dark:text-sage-300 text-sm">
                <span className="font-semibold text-sage-400 dark:text-sage-500">{i + 1}.</span> {p.etiqueta}
              </li>
            ))}
          </ol>
        </div>

        <Bloque titulo="Respiracion" texto={respiracionTexto} />
        <Bloque titulo="Objetivo" texto={e.objetivo} />

        {e.musculosTrabajados && (
          <div>
            <h2 className="font-display font-semibold text-sage-700 dark:text-sage-100 mb-2">Musculos que trabaja</h2>
            <div className="flex items-center gap-4">
              <StickFigure pose={pasos[0].pose} resaltar={resaltar} className="w-20 h-20 shrink-0" />
              <p className="text-sage-600 dark:text-sage-300 text-sm">{e.musculosTrabajados}</p>
            </div>
          </div>
        )}

        <Bloque titulo="Consejos" texto={e.consejos} />
        <Bloque titulo="Errores frecuentes" texto={e.erroresFrecuentes} />
        <Bloque titulo="Beneficios" texto={e.beneficios} />
        <Bloque titulo="Contraindicaciones" texto={e.contraindicaciones} />
      </div>
    </div>
  )
}
