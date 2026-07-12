import { axiosClient } from './axiosClient'

export const progresoApi = {
  registrarDelDia: (data) => axiosClient.post('/progreso/registro-diario', data).then((r) => r.data),
  obtenerEstadisticas: (dias = 30) =>
    axiosClient.get('/progreso/estadisticas', { params: { dias } }).then((r) => r.data)
}
