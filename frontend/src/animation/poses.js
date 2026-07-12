/**
 * Libreria de "poses" para el muneco de palitos (stick figure) que anima cada ejercicio.
 *
 * Cada pose es un conjunto de puntos en un lienzo de 100x140. Los hombros y caderas se
 * derivan de neck/hip con un offset fijo, para no tener que repetir 15 puntos por pose.
 *
 * Cada animacion es una lista de "pasos" { pose, etiqueta, respiracion, ms }:
 *  - pose: el conjunto de puntos objetivo (se interpola desde el paso anterior)
 *  - etiqueta: texto corto que describe el paso ("Posicion inicial", "Sube", ...)
 *  - respiracion: 'inhala' | 'exhala' | null -> se muestra como indicador de ritmo
 *  - ms: duracion sugerida del paso a velocidad normal (1x)
 *
 * Todo esto es contenido original generado para esta app (figuras geometricas simples),
 * no se reproduce ningun asset de terceros.
 */

const DE_PIE = {
  head: [50, 18], neck: [50, 30], hip: [50, 70],
  elbowL: [40, 46], handL: [36, 62], elbowR: [60, 46], handR: [64, 62],
  kneeL: [46, 100], footL: [44, 132], kneeR: [54, 100], footR: [56, 132]
}

export const POSES = {
  // --- Respiracion diafragmatica ---
  respiracion: {
    nombre: 'Respiracion diafragmatica',
    pasos: [
      { pose: { ...DE_PIE }, etiqueta: 'Posicion inicial: de pie, relajado', respiracion: null, ms: 600 },
      {
        pose: { ...DE_PIE, neck: [50, 27], head: [50, 15], elbowL: [37, 43], elbowR: [63, 43] },
        etiqueta: 'El pecho se expande', respiracion: 'inhala', ms: 2000
      },
      {
        pose: { ...DE_PIE },
        etiqueta: 'El abdomen se relaja', respiracion: 'exhala', ms: 2400
      }
    ],
    loop: true
  },

  // --- Sentarse y levantarse de la silla / sentadilla asistida ---
  'sentarse-levantarse': {
    nombre: 'Sentarse y levantarse',
    pasos: [
      { pose: { ...DE_PIE }, etiqueta: 'Posicion inicial: de pie frente a la silla', respiracion: null, ms: 500 },
      {
        pose: {
          head: [50, 40], neck: [50, 52], hip: [50, 86],
          elbowL: [34, 60], handL: [30, 50], elbowR: [66, 60], handR: [70, 50],
          kneeL: [40, 88], footL: [40, 128], kneeR: [60, 88], footR: [60, 128]
        },
        etiqueta: 'Baja controladamente, como si te fueras a sentar', respiracion: 'inhala', ms: 1400
      },
      {
        pose: {
          head: [50, 46], neck: [50, 58], hip: [50, 92],
          elbowL: [34, 66], handL: [30, 56], elbowR: [66, 66], handR: [70, 56],
          kneeL: [38, 92], footL: [40, 128], kneeR: [62, 92], footR: [60, 128]
        },
        etiqueta: 'Posicion final: sentado, espalda recta', respiracion: 'exhala', ms: 900
      }
    ],
    loop: true
  },

  // --- Movilidad cervical ---
  'movilidad-cervical': {
    nombre: 'Movilidad cervical',
    pasos: [
      { pose: { ...DE_PIE }, etiqueta: 'Posicion inicial: mirando al frente', respiracion: null, ms: 500 },
      { pose: { ...DE_PIE, head: [38, 20] }, etiqueta: 'Inclina la cabeza a la izquierda, sin forzar', respiracion: 'exhala', ms: 1400 },
      { pose: { ...DE_PIE }, etiqueta: 'Vuelve al centro', respiracion: 'inhala', ms: 900 },
      { pose: { ...DE_PIE, head: [62, 20] }, etiqueta: 'Inclina la cabeza a la derecha, sin forzar', respiracion: 'exhala', ms: 1400 },
      { pose: { ...DE_PIE }, etiqueta: 'Vuelve al centro', respiracion: 'inhala', ms: 900 }
    ],
    loop: true
  },

  // --- Estiramiento de munecas ---
  'estiramiento-munecas': {
    nombre: 'Estiramiento de munecas y manos',
    pasos: [
      {
        pose: { ...DE_PIE, elbowL: [40, 55], handL: [52, 55], elbowR: [60, 55], handR: [48, 55] },
        etiqueta: 'Posicion inicial: brazo extendido al frente', respiracion: null, ms: 600
      },
      {
        pose: { ...DE_PIE, elbowL: [40, 55], handL: [52, 62], elbowR: [60, 55], handR: [48, 48] },
        etiqueta: 'Flexiona suavemente la muneca hacia abajo', respiracion: 'exhala', ms: 1400
      },
      {
        pose: { ...DE_PIE, elbowL: [40, 55], handL: [52, 48], elbowR: [60, 55], handR: [48, 62] },
        etiqueta: 'Posicion final: flexiona hacia arriba', respiracion: 'inhala', ms: 1400
      }
    ],
    loop: true
  },

  // --- Rotacion de hombros (pausa activa / oficina) ---
  'rotacion-hombros': {
    nombre: 'Rotacion de hombros',
    pasos: [
      { pose: { ...DE_PIE }, etiqueta: 'Posicion inicial: brazos relajados', respiracion: null, ms: 500 },
      {
        pose: { ...DE_PIE, elbowL: [42, 38], handL: [40, 30], elbowR: [58, 38], handR: [60, 30] },
        etiqueta: 'Eleva los hombros hacia las orejas', respiracion: 'inhala', ms: 1200
      },
      {
        pose: { ...DE_PIE, elbowL: [36, 52], handL: [30, 58], elbowR: [64, 52], handR: [70, 58] },
        etiqueta: 'Lleva los hombros hacia atras y abajo', respiracion: 'exhala', ms: 1400
      },
      { pose: { ...DE_PIE }, etiqueta: 'Vuelve al centro', respiracion: null, ms: 700 }
    ],
    loop: true
  },

  // --- Caminata suave en casa ---
  caminata: {
    nombre: 'Caminata suave',
    pasos: [
      {
        pose: { ...DE_PIE, kneeL: [42, 96], footL: [36, 126], kneeR: [58, 100], footR: [62, 132], elbowL: [58, 50], handL: [62, 64], elbowR: [42, 50], handR: [38, 64] },
        etiqueta: 'Paso con la pierna izquierda', respiracion: null, ms: 700
      },
      {
        pose: { ...DE_PIE, kneeL: [58, 100], footL: [62, 132], kneeR: [42, 96], footR: [36, 126], elbowL: [42, 50], handL: [38, 64], elbowR: [58, 50], handR: [62, 64] },
        etiqueta: 'Paso con la pierna derecha', respiracion: null, ms: 700
      }
    ],
    loop: true
  },

  // --- Equilibrio en un pie ---
  'equilibrio-un-pie': {
    nombre: 'Equilibrio en un pie',
    pasos: [
      { pose: { ...DE_PIE }, etiqueta: 'Posicion inicial: apoyado en ambos pies, cerca de una silla', respiracion: null, ms: 700 },
      {
        pose: { ...DE_PIE, kneeL: [56, 88], footL: [60, 96], kneeR: [54, 100], footR: [56, 132] },
        etiqueta: 'Eleva una pierna lentamente, manten el equilibrio', respiracion: 'inhala', ms: 2200
      }
    ],
    loop: true
  },

  // --- Estiramiento de espalda baja (postura del nino) ---
  'estiramiento-espalda': {
    nombre: 'Estiramiento de espalda baja',
    pasos: [
      { pose: { ...DE_PIE }, etiqueta: 'Posicion inicial: de pie, pies separados al ancho de cadera', respiracion: null, ms: 600 },
      {
        pose: {
          head: [50, 60], neck: [50, 55], hip: [50, 72],
          elbowL: [40, 50], handL: [34, 40], elbowR: [60, 50], handR: [66, 40],
          kneeL: [46, 100], footL: [44, 132], kneeR: [54, 100], footR: [56, 132]
        },
        etiqueta: 'Inclina el torso hacia adelante, brazos relajados', respiracion: 'exhala', ms: 1800
      }
    ],
    loop: true
  },

  // --- Generico: estiramiento suave (fallback para ejercicios sin animacion especifica) ---
  generico: {
    nombre: 'Estiramiento suave',
    pasos: [
      { pose: { ...DE_PIE }, etiqueta: 'Posicion inicial', respiracion: null, ms: 600 },
      {
        pose: { ...DE_PIE, elbowL: [34, 30], handL: [30, 14], elbowR: [66, 30], handR: [70, 14] },
        etiqueta: 'Eleva los brazos con suavidad', respiracion: 'inhala', ms: 1600
      },
      { pose: { ...DE_PIE }, etiqueta: 'Vuelve al centro con control', respiracion: 'exhala', ms: 1200 }
    ],
    loop: true
  }
}

/** Asocia la categoria del backend con la animacion mas representativa de la libreria. */
export function poseSlugParaCategoria(categoria) {
  const mapa = {
    SIN_EQUIPO_RESPIRACION: 'respiracion',
    SIN_EQUIPO_SENTARSE_LEVANTARSE: 'sentarse-levantarse',
    SILLA_ADULTO_MAYOR: 'sentarse-levantarse',
    CUELLO_MOVILIDAD_CERVICAL: 'movilidad-cervical',
    MANOS_TUNEL_CARPIANO: 'estiramiento-munecas',
    OFICINA_SENTADO: 'rotacion-hombros',
    DESCANSO_ACTIVO: 'rotacion-hombros',
    SIN_EQUIPO_CAMINATA_EN_CASA: 'caminata',
    SIN_EQUIPO_EQUILIBRIO: 'equilibrio-un-pie',
    SIN_EQUIPO_ESTIRAMIENTOS: 'estiramiento-espalda',
    ANTES_DE_DORMIR_RELAJACION: 'estiramiento-espalda',
    SIN_EQUIPO_MOVILIDAD: 'movilidad-cervical'
  }
  return mapa[categoria] || 'generico'
}
