import { create } from 'zustand'
import i18n from '../lib/i18n'

export const useAppStore = create((set, get) => ({
  language: localStorage.getItem('aei_language') || 'fr',
  isLoading: false,
  notifications: [],

  setLanguage: (lang) => {
    i18n.changeLanguage(lang)
    localStorage.setItem('aei_language', lang)
    set({ language: lang })
  },

  setLoading: (isLoading) => set({ isLoading }),

  addNotification: (notification) => {
    const id = Date.now()
    set((state) => ({
      notifications: [...state.notifications, { id, ...notification }],
    }))
    // Auto remove after 5 seconds
    setTimeout(() => {
      set((state) => ({
        notifications: state.notifications.filter((n) => n.id !== id),
      }))
    }, 5000)
  },

  removeNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),
}))
