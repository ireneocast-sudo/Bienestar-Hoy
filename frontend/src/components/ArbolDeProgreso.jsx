import { motion } from 'framer-motion'

/**
 * Elemento visual insignia de Vida Activa: un arbol que crece con las "semillas de salud"
 * acumuladas. No hay competencia entre usuarios, solo su propio progreso a lo largo del tiempo.
 * `semillas` es un entero >= 0. Se satura visualmente en 60 semillas (arbol "completo").
 */
export default function ArbolDeProgreso({ semillas = 0, racha = 0 }) {
  const progreso = Math.min(semillas / 60, 1)
  const alturaTronco = 20 + progreso * 40
  const escalaCopa = 0.35 + progreso * 0.75
  const numHojas = Math.round(3 + progreso * 9)

  const hojas = Array.from({ length: numHojas }).map((_, i) => {
    const angle = (i / numHojas) * Math.PI * 2
    const radius = 28 + (i % 3) * 6
    return {
      cx: 100 + Math.cos(angle) * radius * escalaCopa,
      cy: 70 - alturaTronco * 0.9 + Math.sin(angle) * radius * escalaCopa * 0.7,
      r: 9 + (i % 2) * 3,
      delay: i * 0.04
    }
  })

  return (
    <div className="card flex flex-col items-center text-center">
      <svg viewBox="0 0 200 180" className="w-40 h-40" role="img" aria-label={`Tu arbol de progreso, con ${semillas} semillas de salud`}>
        {/* Suelo */}
        <ellipse cx="100" cy="165" rx="55" ry="8" className="fill-sage-100" />
        {/* Tronco */}
        <motion.rect
          x="94"
          width="12"
          rx="4"
          className="fill-sage-600"
          initial={{ height: 10, y: 160 }}
          animate={{ height: alturaTronco, y: 165 - alturaTronco }}
          transition={{ type: 'spring', stiffness: 60, damping: 14 }}
        />
        {/* Copa: hojas que aparecen segun el progreso */}
        {hojas.map((h, i) => (
          <motion.circle
            key={i}
            cx={h.cx}
            cy={h.cy}
            r={h.r}
            className={i % 3 === 0 ? 'fill-sage-400' : i % 3 === 1 ? 'fill-sage-500' : 'fill-sage-300'}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.95 }}
            transition={{ delay: h.delay, type: 'spring', stiffness: 120 }}
          />
        ))}
      </svg>

      <p className="mt-2 font-display text-lg font-semibold text-sage-700 dark:text-sage-100">
        {semillas} semillas de salud
      </p>
      <p className="text-sm text-sage-500 dark:text-sage-400">
        {racha > 0 ? `${racha} dia${racha === 1 ? '' : 's'} seguidos de constancia` : 'Hoy es un buen dia para empezar'}
      </p>
    </div>
  )
}
