import { axiosClient } from './axiosClient'

export const ejerciciosApi = {
  listar: (categoria) =>
    axiosClient.get('/ejercicios', { params: categoria ? { categoria } : {} }).then((r) => r.data),
  obtener: (id) => axiosClient.get(`/ejercicios/${id}`).then((r) => r.data)
}
