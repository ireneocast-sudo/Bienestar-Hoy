import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Sparkles } from 'lucide-react'
import EjercicioAnimation from './EjercicioAnimation'
import { useAsistentePostura } from '../hooks/useAsistentePostura'

const RUTINA = [
  { slug: 'movilidad-cervical', texto: 'Estira el cuello suavemente', segundos: 20 },
  { slug: 'rotacion-hombros', texto: 'Rota los hombros hacia atras', segundos: 20 },
  { slug: 'estiramiento-munecas', texto: 'Estira munecas y manos', segundos: 20 },
  { slug: 'generico', texto: 'Descansa la vista: mira algo lejano 20 segundos', segundos: 20 },
  { slug: 'sentarse-levantarse', texto: 'Ponte de pie un momento', segundos: 20 },
  { slug: 'respiracion', texto: 'Respira profundamente antes de continuar', segundos: 20 }
]

/**
 * Se monta una sola vez en el layout principal. Cuando el usuario lleva bastante
 * tiempo activo en la app, sugiere una pausa de ~2 minutos con una mini-rutina animada,
 * siguiendo el "asistente de postura" descrito en el brief.
 */
export default function AsistentePosturaModal({ minutosParaAvisar = 60 }) {
  const { debeAvisar, reiniciarContador, activarAhora } = useAsistentePostura(minutosParaAvisar)
  const [pasoIndex, setPasoIndex] = useState(0)

  useEffect(() => {
    if (!debeAvisar) return
    setPasoIndex(0)
    const timer = setInterval(() => {
      setPasoIndex((i) => (i + 1 < RUTINA.length ? i + 1 : i))
    }, RUTINA[0].segundos * 1000)
    return () => clearInterval(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debeAvisar])

  const cerrar = (completada) => {
    reiniciarContador()
    setPasoIndex(0)
    if (!completada) return // el contador ya se reinicio; una posposicion simplemente reinicia el ciclo
  }

  // Botonera de prueba manual, util para ver la funcionalidad sin esperar la hora completa
  if (!debeAvisar) {
    return (
      <button
        onClick={activarAhora}
        className="hidden md:flex fixed bottom-6 right-6 items-center gap-2 text-xs font-semibold px-3 py-2
                   rounded-full bg-white dark:bg-sage-800 border border-sage-200 dark:border-sage-700
                   text-sage-500 dark:text-sage-400 shadow-soft hover:text-sage-700 z-30"
      >
        <Sparkles size={14} /> Probar pausa activa
      </button>
    )
  }

  const paso = RUTINA[pasoIndex]
  const esUltimo = pasoIndex === RUTINA.length - 1

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4"
        role="dialog"
        aria-modal="true"
        aria-label="Pausa activa"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="card max-w-sm w-full relative text-center"
        >
          <button
            onClick={() => cerrar(false)}
            className="absolute top-3 right-3 text-sage-400 hover:text-sage-600"
            aria-label="Cerrar y posponer la pausa"
          >
            <X size={20} />
          </button>

          <p className="text-xs font-semibold uppercase tracking-wide text-slateblue-500 mb-1">Es momento de una pausa</p>
          <h2 className="font-display text-xl font-bold text-sage-700 dark:text-sage-100 mb-3">
            2 minutos para tu cuerpo
          </h2>

          <EjercicioAnimation animationSlug={paso.slug} compacto />
          <p className="text-sage-600 dark:text-sage-300 font-medium mt-3">{paso.texto}</p>

          <div className="flex justify-center gap-1.5 mt-4">
            {RUTINA.map((_, i) => (
              <span key={i} className={`h-1.5 w-6 rounded-full ${i <= pasoIndex ? 'bg-sage-500' : 'bg-sage-100 dark:bg-sage-700'}`} />
            ))}
          </div>

          <div className="flex gap-3 mt-5">
            <button onClick={() => cerrar(false)} className="btn-secondary flex-1">Ahora no</button>
            {esUltimo ? (
              <button onClick={() => cerrar(true)} className="btn-primary flex-1">Listo, gracias</button>
            ) : (
              <button onClick={() => setPasoIndex((i) => i + 1)} className="btn-primary flex-1">Siguiente</button>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
