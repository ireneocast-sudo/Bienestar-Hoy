/**
 * Dibuja un muneco de palitos (stick figure) a partir de un conjunto de puntos.
 * Los hombros y caderas se derivan de neck/hip con un offset fijo para simplificar
 * la definicion de poses. Todo el contenido es geometria propia (circulos y lineas).
 */
export default function StickFigure({ pose, resaltar = [], className = '' }) {
  const shoulderOffset = 7
  const hipOffset = 6

  const shoulderL = [pose.neck[0] - shoulderOffset, pose.neck[1] + 2]
  const shoulderR = [pose.neck[0] + shoulderOffset, pose.neck[1] + 2]
  const hipL = [pose.hip[0] - hipOffset, pose.hip[1]]
  const hipR = [pose.hip[0] + hipOffset, pose.hip[1]]

  const limb = (a, b, key, grupo) => (
    <line
      key={key}
      x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]}
      strokeWidth={resaltar.includes(grupo) ? 6 : 4}
      className={resaltar.includes(grupo) ? 'stroke-seed-500' : 'stroke-sage-500 dark:stroke-sage-300'}
      strokeLinecap="round"
    />
  )

  return (
    <svg viewBox="0 0 100 140" className={className} role="img" aria-hidden="true">
      {/* Piernas */}
      {limb(hipL, pose.kneeL, 'muslo-i', 'piernas')}
      {limb(pose.kneeL, pose.footL, 'pantorrilla-i', 'piernas')}
      {limb(hipR, pose.kneeR, 'muslo-d', 'piernas')}
      {limb(pose.kneeR, pose.footR, 'pantorrilla-d', 'piernas')}

      {/* Torso */}
      {limb(pose.neck, pose.hip, 'torso', 'core')}
      {limb(hipL, hipR, 'cadera', 'core')}
      {limb(shoulderL, shoulderR, 'hombros', 'hombros')}

      {/* Brazos */}
      {limb(shoulderL, pose.elbowL, 'brazo-i', 'brazos')}
      {limb(pose.elbowL, pose.handL, 'antebrazo-i', 'brazos')}
      {limb(shoulderR, pose.elbowR, 'brazo-d', 'brazos')}
      {limb(pose.elbowR, pose.handR, 'antebrazo-d', 'brazos')}

      {/* Cabeza */}
      <circle
        cx={pose.head[0]} cy={pose.head[1]} r={9}
        className={resaltar.includes('cuello') ? 'fill-seed-500' : 'fill-sage-500 dark:fill-sage-300'}
      />
    </svg>
  )
}
