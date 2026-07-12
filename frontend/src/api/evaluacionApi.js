import { axiosClient } from './axiosClient'

export const evaluacionApi = {
  enviar: (data) => axiosClient.post('/evaluacion', data).then((r) => r.data)
}
