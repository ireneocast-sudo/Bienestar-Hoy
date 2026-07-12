import { useEffect, useRef, useState, useCallback } from 'react'
import { Play, Pause, SkipBack, SkipForward, RotateCcw } from 'lucide-react'
import StickFigure from './StickFigure'
import { POSES } from '../animation/poses'

const VELOCIDADES = [
  { valor: 0.5, etiqueta: '0.5x (lento)' },
  { valor: 1, etiqueta: '1x (normal)' },
  { valor: 1.5, etiqueta: '1.5x (rapido)' }
]

function lerp(a, b, t) {
  return a + (b - a) * t
}

function lerpPose(poseA, poseB, t) {
  const resultado = {}
  for (const key of Object.keys(poseA)) {
    resultado[key] = [lerp(poseA[key][0], poseB[key][0], t), lerp(poseA[key][1], poseB[key][1], t)]
  }
  return resultado
}

/**
 * Reproduce una secuencia de poses en bucle, con controles de "Modo Aprender":
 * velocidad (0.5x/1x/1.5x), pausar/reanudar y avanzar/retroceder paso a paso para
 * observar cada movimiento por separado, tal como pidio el brief para principiantes.
 */
export default function EjercicioAnimation({ animationSlug, resaltarMusculos = [], compacto = false }) {
  const animacion = POSES[animationSlug] || POSES.generico
  const pasos = animacion.pasos

  const [stepIndex, setStepIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [speed, setSpeed] = useState(1)

  const rafRef = useRef(null)
  const lastTsRef = useRef(null)

  const pasoAnterior = pasos[(stepIndex - 1 + pasos.length) % pasos.length]
  const pasoActual = pasos[stepIndex]

  const tick = useCallback(
    (ts) => {
      if (lastTsRef.current == null) lastTsRef.current = ts
      const delta = ts - lastTsRef.current
      lastTsRef.current = ts

      setProgress((prev) => {
        const duracion = pasoActual.ms / speed
        const next = prev + delta / duracion
        if (next >= 1) {
          setStepIndex((i) => (i + 1) % pasos.length)
          return 0
        }
        return next
      })

      rafRef.current = requestAnimationFrame(tick)
    },
    [pasoActual, pasos.length, speed]
  )

  useEffect(() => {
    if (!playing) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      lastTsRef.current = null
      return
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      lastTsRef.current = null
    }
  }, [playing, tick])

  const poseInterpolada = lerpPose(pasoAnterior.pose, pasoActual.pose, progress)

  const irAPaso = (indice) => {
    setStepIndex(((indice % pasos.length) + pasos.length) % pasos.length)
    setProgress(0)
  }

  const reiniciar = () => {
    setStepIndex(0)
    setProgress(0)
  }

  return (
    <div className={`flex flex-col items-center ${compacto ? '' : 'gap-3'}`}>
      <div className={`relative bg-sage-100 dark:bg-sage-700 rounded-xl2 flex items-center justify-center ${compacto ? 'w-40 h-40' : 'w-full aspect-video'}`}>
        <StickFigure pose={poseInterpolada} resaltar={resaltarMusculos} className={compacto ? 'w-28 h-28' : 'w-40 h-40 md:w-52 md:h-52'} />

        {pasoActual.respiracion && (
          <span
            className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full text-white ${
              pasoActual.respiracion === 'inhala' ? 'bg-slateblue-500' : 'bg-sage-500'
            }`}
          >
            {pasoActual.respiracion === 'inhala' ? 'Inhala' : 'Exhala'}
          </span>
        )}
      </div>

      {!compacto && (
        <p className="text-center text-sage-600 dark:text-sage-300 font-medium min-h-[1.5em]">{pasoActual.etiqueta}</p>
      )}

      {!compacto && (
        <div className="flex flex-col items-center gap-3 w-full">
          <div className="flex items-center gap-2">
            <button onClick={() => irAPaso(stepIndex - 1)} className="btn-secondary !px-3 !py-2" aria-label="Paso anterior">
              <SkipBack size={18} />
            </button>
            <button
              onClick={() => setPlaying((p) => !p)}
              className="btn-primary !px-4 !py-2"
              aria-label={playing ? 'Pausar animacion' : 'Reproducir animacion'}
            >
              {playing ? <Pause size={20} /> : <Play size={20} />}
            </button>
            <button onClick={() => irAPaso(stepIndex + 1)} className="btn-secondary !px-3 !py-2" aria-label="Siguiente paso">
              <SkipForward size={18} />
            </button>
            <button onClick={reiniciar} className="btn-secondary !px-3 !py-2" aria-label="Reiniciar animacion">
              <RotateCcw size={18} />
            </button>
          </div>

          <div className="flex items-center gap-2" role="group" aria-label="Velocidad de reproduccion (Modo Aprender)">
            {VELOCIDADES.map((v) => (
              <button
                key={v.valor}
                onClick={() => setSpeed(v.valor)}
                aria-pressed={speed === v.valor}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full border-2 transition-colors ${
                  speed === v.valor
                    ? 'bg-slateblue-500 border-slateblue-500 text-white'
                    : 'border-sage-200 dark:border-sage-600 text-sage-600 dark:text-sage-300'
                }`}
              >
                {v.etiqueta}
              </button>
            ))}
          </div>

          <p className="text-xs text-sage-400 dark:text-sage-500">
            Paso {stepIndex + 1} de {pasos.length} — Modo Aprender: observa cada movimiento a tu ritmo
          </p>
        </div>
      )}
    </div>
  )
}
