import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../../stores/authStore'
import { Loader2 } from 'lucide-react'

export default function ProtectedRoute({ children }) {
  const { user, isAdmin, checkAuth } = useAuthStore()
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    checkAuth().finally(() => setChecking(false))
  }, [])

  if (checking) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-[#D4AF37] mx-auto mb-4" />
          <p className="text-slate-400 text-sm">Vérification...</p>
        </div>
      </div>
    )
  }

  if (!user) return <Navigate to="/admin" replace />
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl font-bold text-[#D4AF37] mb-4">403</div>
          <h1 className="text-white text-2xl font-bold mb-2">Accès refusé</h1>
          <p className="text-slate-400 mb-6">Vous n'avez pas les droits d'administration</p>
          <a href="/" className="text-[#D4AF37] hover:underline text-sm">Retour à l'accueil</a>
        </div>
      </div>
    )
  }

  return children
}
