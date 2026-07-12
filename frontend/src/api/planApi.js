import { axiosClient } from './axiosClient'

export const planApi = {
  obtenerActivo: () => axiosClient.get('/plan/activo').then((r) => r.data)
}
