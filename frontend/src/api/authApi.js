import { axiosClient } from './axiosClient'

export const authApi = {
  registrar: (data) => axiosClient.post('/auth/registro', data).then((r) => r.data),
  login: (data) => axiosClient.post('/auth/login', data).then((r) => r.data)
}
