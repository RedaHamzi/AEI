import React from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Loader2, Lock, Mail } from 'lucide-react'
import { useAuthStore } from '../../stores/authStore'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Label } from '../../components/ui/label'

function StarMark() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
      <path
        d="M16 2 L17.8 10.4 L25.7 6.3 L21.6 14.2 L30 16 L21.6 17.8 L25.7 25.7 L17.8 21.6 L16 30 L14.2 21.6 L6.3 25.7 L10.4 17.8 L2 16 L10.4 14.2 L6.3 6.3 L14.2 10.4 Z"
        fill="#c9a86a"
      />
    </svg>
  )
}

export default function AdminLogin() {
  const navigate = useNavigate()
  const { login } = useAuthStore()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()

  const onSubmit = async (data) => {
    const result = await login(data.email, data.password)
    if (result.success) {
      if (result.isAdmin) {
        navigate('/admin/dashboard')
      } else {
        toast.error("Vous n'avez pas les droits d'administration")
      }
    } else {
      toast.error(result.error || 'Email ou mot de passe incorrect')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: '#0d0c09' }}>
      {/* Background glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(201,168,106,.06) 0%, transparent 70%)' }} />
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px]" style={{ background: 'radial-gradient(circle, rgba(201,168,106,.04) 0%, transparent 70%)' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-sm"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <div
            className="w-16 h-16 flex items-center justify-center mx-auto mb-5"
            style={{ border: '1px solid rgba(214,188,134,.28)', background: 'rgba(201,168,106,.06)' }}
          >
            <StarMark />
          </div>
          <h1
            className="text-[28px] font-normal text-[#f1ebdc] mb-1"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Administration
          </h1>
          <p className="text-[#8a8474] text-[11px] tracking-[.22em] uppercase">AEI Awards Panel</p>
        </div>

        <div
          className="p-8"
          style={{ background: '#131108', border: '1px solid rgba(214,188,134,.14)' }}
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8a8474]" />
                <Input
                  id="email"
                  type="email"
                  {...register('email', { required: 'Email requis' })}
                  placeholder="admin@aeiawards.dz"
                  className="pl-6"
                />
              </div>
              {errors.email && <p className="text-[#fc8181] text-xs">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <div className="relative">
                <Lock className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8a8474]" />
                <Input
                  id="password"
                  type="password"
                  {...register('password', { required: 'Mot de passe requis' })}
                  placeholder="••••••••"
                  className="pl-6"
                />
              </div>
              {errors.password && <p className="text-[#fc8181] text-xs">{errors.password.message}</p>}
            </div>

            <Button type="submit" size="lg" className="w-full mt-2" disabled={isSubmitting}>
              {isSubmitting ? (
                <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Connexion...</>
              ) : (
                'Se connecter'
              )}
            </Button>
          </form>
        </div>

        <p className="text-center text-[#8a8474] text-[10px] tracking-[.18em] uppercase mt-6">
          Accès réservé aux administrateurs AEI Awards
        </p>
      </motion.div>
    </div>
  )
}
