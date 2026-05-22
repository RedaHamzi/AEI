import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import { StarMark, Button, Field } from '../../ui'

export function AdminLogin() {
  const navigate = useNavigate()
  const login = useAuthStore((s) => s.login)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise((r) => setTimeout(r, 300))
    const result = login(email, password)
    setLoading(false)
    if (result.ok) navigate('/admin')
    else setError(result.error)
  }

  return (
    <div className="admin-login-page">
      <div className="admin-login-box">
        <div className="admin-login-logo">
          <StarMark size={22} className="mark"/>
          <span>AEI Awards</span>
        </div>
        <h2>Administration</h2>
        <p className="subtitle">Accès réservé aux administrateurs</p>
        {error && <div className="admin-error">{error}</div>}
        <form onSubmit={onSubmit} noValidate>
          <div style={{ display:'grid', gap:20 }}>
            <Field label="Email" required>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                placeholder="admin@aei.dz"
              />
            </Field>
            <Field label="Mot de passe" required>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                placeholder="••••••••"
              />
            </Field>
          </div>
          <div style={{ marginTop:28 }}>
            <Button type="submit" variant="primary" disabled={loading} style={{ width:'100%', justifyContent:'center' }}>
              {loading ? 'Connexion…' : 'Se connecter'}
            </Button>
          </div>
        </form>
        <p style={{ marginTop:24, fontSize:12, color:'var(--ivory-mut)', textAlign:'center' }}>
          admin@aei.dz · admin123
        </p>
      </div>
    </div>
  )
}
