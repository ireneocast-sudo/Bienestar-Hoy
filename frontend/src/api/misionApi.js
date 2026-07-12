import { axiosClient } from './axiosClient'

export const misionApi = {
  obtenerDeHoy: () => axiosClient.get('/misiones/hoy').then((r) => r.data),
  completar: (id) => axiosClient.patch(`/misiones/${id}/completar`).then((r) => r.data)
}
