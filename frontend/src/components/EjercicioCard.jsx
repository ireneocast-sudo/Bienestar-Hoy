import { Link } from 'react-router-dom'
import { Clock, Repeat } from 'lucide-react'
import StickFigure from './StickFigure'
import { POSES, poseSlugParaCategoria } from '../animation/poses'

export default function EjercicioCard({ ejercicio }) {
  const slug = POSES[ejercicio.urlAnimacion] ? ejercicio.urlAnimacion : poseSlugParaCategoria(ejercicio.categoria)

  return (
    <Link
      to={`/ejercicios/${ejercicio.id}`}
      className="card flex flex-col gap-2 hover:shadow-lg transition-shadow focus-visible:shadow-lg"
    >
      <div className="bg-sage-50 dark:bg-sage-700/40 rounded-xl2 flex items-center justify-center h-24">
        <StickFigure pose={POSES[slug].pasos[0].pose} className="w-16 h-16" />
      </div>
      <h3 className="font-display text-lg font-semibold text-sage-700 dark:text-sage-100">{ejercicio.nombre}</h3>
      <p className="text-sm text-sage-500 dark:text-sage-400 line-clamp-2">{ejercicio.objetivo}</p>
      <div className="flex items-center gap-4 text-xs text-sage-500 dark:text-sage-400 mt-1">
        {ejercicio.duracionSegundos && (
          <span className="flex items-center gap-1"><Clock size={14} /> {Math.round(ejercicio.duracionSegundos / 60) || 1} min</span>
        )}
        {ejercicio.repeticiones && (
          <span className="flex items-center gap-1"><Repeat size={14} /> {ejercicio.repeticiones} rep.</span>
        )}
      </div>
    </Link>
  )
}
