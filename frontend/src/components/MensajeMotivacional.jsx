const MENSAJES = [
  'Excelente trabajo.',
  'Cada pequeno paso mejora tu salud.',
  'No busques perfeccion, busca constancia.',
  'Tu cuerpo te lo agradecera.',
  'Hoy solo son unos minutos, y ya es suficiente.'
]

/** Frase positiva aleatoria (nunca mensajes negativos, segun el brief). */
export default function MensajeMotivacional({ className = '' }) {
  const mensaje = MENSAJES[Math.floor(Math.random() * MENSAJES.length)]
  return <p className={`text-sage-600 dark:text-sage-300 font-display font-medium ${className}`}>{mensaje}</p>
}
