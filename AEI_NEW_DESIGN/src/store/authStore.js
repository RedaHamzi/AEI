import { create } from 'zustand'

const CREDENTIALS = { email: 'admin@aei.dz', password: 'admin123' }

export const useAuthStore = create((set) => ({
  user: null,
  isAdmin: false,

  login: (email, password) => {
    if (email === CREDENTIALS.email && password === CREDENTIALS.password) {
      set({ user: { email }, isAdmin: true })
      return { ok: true }
    }
    return { ok: false, error: 'Identifiants incorrects.' }
  },

  logout: () => set({ user: null, isAdmin: false })
}))
