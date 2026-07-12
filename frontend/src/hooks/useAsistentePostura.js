import { useEffect, useRef, useState, useCallback } from 'react'

const CLAVE_ULTIMA_PAUSA = 'vida-activa-ultima-pausa'
const MINUTOS_POR_DEFECTO = 60

/**
 * Cuenta minutos de uso activo de la app (como referencia del tiempo que la persona
 * lleva sentada frente a la pantalla) y expone cuando toca sugerir una pausa activa.
 * El contador se reinicia cada vez que el usuario completa o pospone una pausa.
 */
export function useAsistentePostura(minutosParaAvisar = MINUTOS_POR_DEFECTO) {
  const [debeAvisar, setDebeAvisar] = useState(false)
  const inicioRef = useRef(Date.now())

  useEffect(() => {
    const ultima = localStorage.getItem(CLAVE_ULTIMA_PAUSA)
    if (ultima) inicioRef.current = Number(ultima)
    else localStorage.setItem(CLAVE_ULTIMA_PAUSA, String(inicioRef.current))

    const intervalo = setInterval(() => {
      const minutosTranscurridos = (Date.now() - inicioRef.current) / 60000
      if (minutosTranscurridos >= minutosParaAvisar) {
        setDebeAvisar(true)
      }
    }, 15000)

    return () => clearInterval(intervalo)
  }, [minutosParaAvisar])

  const reiniciarContador = useCallback(() => {
    inicioRef.current = Date.now()
    localStorage.setItem(CLAVE_ULTIMA_PAUSA, String(inicioRef.current))
    setDebeAvisar(false)
  }, [])

  const activarAhora = useCallback(() => setDebeAvisar(true), [])

  return { debeAvisar, reiniciarContador, activarAhora }
}
