import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { evaluacionApi } from '../api/evaluacionApi'
import { useAuthStore } from '../context/authStore'

const OBJETIVOS = [
  ['PERDER_PESO', 'Perder peso'],
  ['TONIFICAR_ABDOMEN', 'Tonificar abdomen'],
  ['TONIFICAR_PIERNAS', 'Tonificar piernas'],
  ['MEJORAR_POSTURA', 'Mejorar postura'],
  ['DISMINUIR_DOLOR_ESPALDA', 'Disminuir dolor de espalda'],
  ['REDUCIR_ESTRES', 'Reducir estres'],
  ['DORMIR_MEJOR', 'Dormir mejor'],
  ['TENER_MAS_ENERGIA', 'Tener mas energia'],
  ['MEJORAR_MOVILIDAD', 'Mejorar movilidad'],
  ['CREAR_HABITO_EJERCICIO', 'Crear el habito de hacer ejercicio']
]

const PASOS = ['Sobre ti', 'Tu dia a dia', 'Tu cuerpo', 'Tus objetivos']

export default function EvaluacionInicial() {
  const [paso, setPaso] = useState(0)
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState(null)
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    defaultValues: { objetivos: [] }
  })
  const marcarEvaluacionCompletada = useAuthStore((s) => s.marcarEvaluacionCompletada)
  const navigate = useNavigate()

  const objetivosSeleccionados = watch('objetivos') || []

  const toggleObjetivo = (valor) => {
    const actuales = objetivosSeleccionados
    setValue(
      'objetivos',
      actuales.includes(valor) ? actuales.filter((o) => o !== valor) : [...actuales, valor]
    )
  }

  const onSubmit = async (data) => {
    setError(null)
    setEnviando(true)
    try {
      await evaluacionApi.enviar({
        ...data,
        pesoKg: Number(data.pesoKg),
        estaturaCm: Number(data.estaturaCm),
        circunferenciaCinturaCm: data.circunferenciaCinturaCm ? Number(data.circunferenciaCinturaCm) : null,
        circunferenciaCaderaCm: data.circunferenciaCaderaCm ? Number(data.circunferenciaCaderaCm) : null,
        horasSentadoDia: Number(data.horasSentadoDia),
        horasFrenteComputador: data.horasFrenteComputador ? Number(data.horasFrenteComputador) : null,
        horasSueno: Number(data.horasSueno),
        nivelEstres: Number(data.nivelEstres),
        nivelAnsiedad: Number(data.nivelAnsiedad),
        calidadSueno: Number(data.calidadSueno)
      })
      marcarEvaluacionCompletada()
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'No pudimos guardar tu evaluacion. Intenta de nuevo.')
    } finally {
      setEnviando(false)
    }
  }

  const siguiente = () => setPaso((p) => Math.min(p + 1, PASOS.length - 1))
  const anterior = () => setPaso((p) => Math.max(p - 1, 0))

  return (
    <div className="min-h-screen bg-sage-50 dark:bg-sage-900 px-4 py-8 md:py-12">
      <div className="max-w-xl mx-auto">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-sage-700 dark:text-sage-100 text-center">
          Cuentanos un poco de ti
        </h1>
        <p className="text-center text-sage-500 dark:text-sage-400 mt-2 mb-6">
          Solo toma un par de minutos. Con esto armamos un plan a tu ritmo, sin exigencias.
        </p>

        {/* Indicador de pasos */}
        <div className="flex justify-center gap-2 mb-8" role="progressbar" aria-valuenow={paso + 1} aria-valuemin={1} aria-valuemax={PASOS.length}>
          {PASOS.map((nombre, i) => (
            <div key={nombre} className={`h-2 w-10 rounded-full ${i <= paso ? 'bg-sage-500' : 'bg-sage-200 dark:bg-sage-700'}`} />
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="card">
          <AnimatePresence mode="wait">
            <motion.div
              key={paso}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
            >
              <h2 className="font-display text-xl font-semibold text-sage-700 dark:text-sage-100 mb-4">{PASOS[paso]}</h2>

              {paso === 0 && (
                <div className="space-y-4">
                  <div>
                    <label className="label" htmlFor="sexo">Sexo</label>
                    <select id="sexo" className="input" {...register('sexo', { required: true })}>
                      <option value="">Selecciona...</option>
                      <option value="FEMENINO">Femenino</option>
                      <option value="MASCULINO">Masculino</option>
                      <option value="OTRO">Otro / prefiero no decir</option>
                    </select>
                  </div>
                  <div>
                    <label className="label" htmlFor="nivelActividadFisica">Tu nivel de actividad fisica actual</label>
                    <select id="nivelActividadFisica" className="input" {...register('nivelActividadFisica', { required: true })}>
                      <option value="">Selecciona...</option>
                      <option value="NULA">Nula, casi no me muevo</option>
                      <option value="BAJA">Baja, algo de vez en cuando</option>
                      <option value="MODERADA">Moderada, un par de veces por semana</option>
                      <option value="ALTA">Alta, entreno con regularidad</option>
                    </select>
                  </div>
                </div>
              )}

              {paso === 1 && (
                <div className="space-y-4">
                  <div>
                    <label className="label" htmlFor="horasSentadoDia">Horas sentado al dia</label>
                    <input id="horasSentadoDia" type="number" min="0" max="24" className="input" {...register('horasSentadoDia', { required: true })} />
                  </div>
                  <div>
                    <label className="label" htmlFor="horasFrenteComputador">Horas frente al computador</label>
                    <input id="horasFrenteComputador" type="number" min="0" max="24" className="input" {...register('horasFrenteComputador')} />
                  </div>
                  <div>
                    <label className="label" htmlFor="horasSueno">Horas de sueno habituales</label>
                    <input id="horasSueno" type="number" step="0.5" min="0" max="24" className="input" {...register('horasSueno', { required: true })} />
                  </div>
                  <div className="flex gap-6">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-5 h-5" {...register('fuma')} /> Fumo
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-5 h-5" {...register('consumeAlcohol')} /> Consumo alcohol
                    </label>
                  </div>
                </div>
              )}

              {paso === 2 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label" htmlFor="pesoKg">Peso (kg)</label>
                      <input id="pesoKg" type="number" step="0.1" className="input" {...register('pesoKg', { required: true })} />
                    </div>
                    <div>
                      <label className="label" htmlFor="estaturaCm">Estatura (cm)</label>
                      <input id="estaturaCm" type="number" step="0.1" className="input" {...register('estaturaCm', { required: true })} />
                    </div>
                    <div>
                      <label className="label" htmlFor="circunferenciaCinturaCm">Cintura (cm, opcional)</label>
                      <input id="circunferenciaCinturaCm" type="number" step="0.1" className="input" {...register('circunferenciaCinturaCm')} />
                    </div>
                    <div>
                      <label className="label" htmlFor="circunferenciaCaderaCm">Cadera (cm, opcional)</label>
                      <input id="circunferenciaCaderaCm" type="number" step="0.1" className="input" {...register('circunferenciaCaderaCm')} />
                    </div>
                  </div>

                  <fieldset>
                    <legend className="label">Molestias que tengas actualmente</legend>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        ['dolorEspaldaCervical', 'Dolor cervical'],
                        ['dolorEspaldaLumbar', 'Dolor lumbar'],
                        ['dolorRodillas', 'Dolor de rodillas'],
                        ['dolorHombros', 'Dolor de hombros'],
                        ['bruxismo', 'Bruxismo']
                      ].map(([campo, texto]) => (
                        <label key={campo} className="flex items-center gap-2 text-sm">
                          <input type="checkbox" className="w-5 h-5" {...register(campo)} /> {texto}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="label" htmlFor="nivelEstres">Estres (1-5)</label>
                      <input id="nivelEstres" type="number" min="1" max="5" className="input" {...register('nivelEstres', { required: true })} />
                    </div>
                    <div>
                      <label className="label" htmlFor="nivelAnsiedad">Ansiedad (1-5)</label>
                      <input id="nivelAnsiedad" type="number" min="1" max="5" className="input" {...register('nivelAnsiedad', { required: true })} />
                    </div>
                    <div>
                      <label className="label" htmlFor="calidadSueno">Calidad de sueno (1-5)</label>
                      <input id="calidadSueno" type="number" min="1" max="5" className="input" {...register('calidadSueno', { required: true })} />
                    </div>
                  </div>
                </div>
              )}

              {paso === 3 && (
                <fieldset>
                  <legend className="text-sage-500 dark:text-sage-400 mb-3">Elige uno o varios objetivos</legend>
                  <div className="grid grid-cols-2 gap-2">
                    {OBJETIVOS.map(([valor, texto]) => {
                      const seleccionado = objetivosSeleccionados.includes(valor)
                      return (
                        <button
                          type="button"
                          key={valor}
                          onClick={() => toggleObjetivo(valor)}
                          aria-pressed={seleccionado}
                          className={`text-left text-sm px-3 py-2.5 rounded-xl2 border-2 transition-colors ${
                            seleccionado
                              ? 'bg-sage-500 border-sage-500 text-white'
                              : 'bg-white dark:bg-sage-800 border-sage-200 dark:border-sage-700'
                          }`}
                        >
                          {texto}
                        </button>
                      )
                    })}
                  </div>
                  {errors.objetivos && <p role="alert" className="text-red-600 text-sm mt-2">Elige al menos un objetivo</p>}
                </fieldset>
              )}
            </motion.div>
          </AnimatePresence>

          {error && <p role="alert" className="text-red-600 text-sm mt-4">{error}</p>}

          <div className="flex justify-between mt-8">
            <button type="button" onClick={anterior} disabled={paso === 0} className="btn-secondary">
              Atras
            </button>
            {paso < PASOS.length - 1 ? (
              <button type="button" onClick={siguiente} className="btn-primary">
                Siguiente
              </button>
            ) : (
              <button
                type="submit"
                disabled={enviando || objetivosSeleccionados.length === 0}
                className="btn-primary"
              >
                {enviando ? 'Creando tu plan...' : 'Crear mi plan'}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
