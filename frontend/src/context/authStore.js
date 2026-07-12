import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/**
 * Estado global de autenticacion. Se usa Zustand (en vez de Context API) porque
 * el token y el usuario cambian con frecuencia y varios componentes desconectados
 * entre si (navbar, rutas protegidas, formularios) necesitan leerlo sin prop drilling.
 */
export const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      usuario: null,

      login: (authResponse) =>
        set({
          token: authResponse.token,
          usuario: {
            id: authResponse.usuarioId,
            nombre: authResponse.nombre,
            email: authResponse.email,
            evaluacionCompletada: authResponse.evaluacionCompletada
          }
        }),

      marcarEvaluacionCompletada: () =>
        set((state) => ({
          usuario: state.usuario ? { ...state.usuario, evaluacionCompletada: true } : state.usuario
        })),

      logout: () => set({ token: null, usuario: null })
    }),
    { name: 'vida-activa-auth' }
  )
)
