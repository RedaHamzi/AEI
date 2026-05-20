import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { supabase } from '../lib/supabaseClient'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      session: null,
      isAdmin: false,
      isLoading: false,

      setUser: (user) => set({ user }),
      setSession: (session) => set({ session }),
      setIsAdmin: (isAdmin) => set({ isAdmin }),

      login: async (email, password) => {
        set({ isLoading: true })
        try {
          const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
          })
          if (error) throw error

          // Check if user is admin
          const { data: adminData } = await supabase
            .from('admin_users')
            .select('*')
            .eq('user_id', data.user.id)
            .single()

          const isAdmin = !!adminData
          set({ user: data.user, session: data.session, isAdmin })
          return { success: true, isAdmin }
        } catch (error) {
          set({ user: null, session: null, isAdmin: false })
          return { success: false, error: error.message }
        } finally {
          set({ isLoading: false })
        }
      },

      logout: async () => {
        await supabase.auth.signOut()
        set({ user: null, session: null, isAdmin: false })
      },

      checkAuth: async () => {
        const { data: { session } } = await supabase.auth.getSession()
        if (session?.user) {
          const { data: adminData } = await supabase
            .from('admin_users')
            .select('*')
            .eq('user_id', session.user.id)
            .single()

          set({ user: session.user, session, isAdmin: !!adminData })
        } else {
          set({ user: null, session: null, isAdmin: false })
        }
      },
    }),
    {
      name: 'aei-auth',
      partialize: (state) => ({ user: state.user, isAdmin: state.isAdmin }),
    }
  )
)
