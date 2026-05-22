import { create } from 'zustand'

const initialLang =
  (typeof localStorage !== 'undefined' && localStorage.getItem('aei.lang')) || 'fr'

export const useAppStore = create((set) => ({
  lang: initialLang,
  menuOpen: false,
  dialog: null,   // { kind: 'category' | 'news', payload }
  toasts: [],     // [{ id, title, body, out? }]

  setLang: (lang) => {
    if (typeof localStorage !== 'undefined') localStorage.setItem('aei.lang', lang)
    document.documentElement.lang = lang
    set({ lang })
  },
  openMenu:  () => set({ menuOpen: true }),
  closeMenu: () => set({ menuOpen: false }),
  openDialog:  (kind, payload) => set({ dialog: { kind, payload } }),
  closeDialog: () => set({ dialog: null }),

  toast: (title, body) => {
    const id = Math.random().toString(36).slice(2)
    const t = { id, title, body }
    set((s) => ({ toasts: [...s.toasts, t] }))
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.map((x) => (x.id === id ? { ...x, out: true } : x)) }))
      setTimeout(() => {
        set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) }))
      }, 280)
    }, 4200)
  }
}))
