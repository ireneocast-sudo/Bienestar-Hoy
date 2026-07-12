import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export default function MisionCard({ mision, onCompletar, cargando }) {
  const completada = mision.estado === 'COMPLETADA'

  return (
    <motion.li
      layout
      className={`flex items-center gap-4 p-4 rounded-xl2 border-2 transition-colors ${
        completada
          ? 'bg-sage-50 border-sage-200 dark:bg-sage-800 dark:border-sage-700'
          : 'bg-white border-sage-100 dark:bg-sage-800 dark:border-sage-700'
      }`}
    >
      <span className="text-2xl" aria-hidden="true">{mision.icono}</span>
      <div className="flex-1 text-left">
        <p className={`font-semibold ${completada ? 'text-sage-500 line-through' : 'text-ink dark:text-sage-50'}`}>
          {mision.titulo}
        </p>
        <p className="text-sm text-sage-500 dark:text-sage-400">{mision.descripcion}</p>
      </div>
      <button
        onClick={() => onCompletar(mision.id)}
        disabled={completada || cargando}
        aria-pressed={completada}
        aria-label={completada ? `${mision.titulo}, completada` : `Marcar como completada: ${mision.titulo}`}
        className={`shrink-0 w-11 h-11 rounded-full flex items-center justify-center border-2 transition-colors ${
          completada
            ? 'bg-sage-500 border-sage-500 text-white'
            : 'border-sage-300 text-transparent hover:border-sage-500 dark:border-sage-600'
        }`}
      >
        <Check size={22} />
      </button>
    </motion.li>
  )
}
