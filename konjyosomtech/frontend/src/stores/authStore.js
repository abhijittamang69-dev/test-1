import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      setAuth: (user, token) => {
        set({ user, token, isAuthenticated: true })
        localStorage.setItem('token', token)
      },

      logout: () => {
        set({ user: null, token: null, isAuthenticated: false })
        localStorage.removeItem('token')
      },

      updateUser: (userData) => {
        set({ user: { ...get().user, ...userData } })
      },

      getDashboardRoute: () => {
        const { user } = get()
        if (!user) return '/login'
        switch (user.role) {
          case 'admin': return '/admin'
          case 'technician': return '/technician'
          default: return '/customer'
        }
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user, token: state.token, isAuthenticated: state.isAuthenticated }),
    }
  )
)
