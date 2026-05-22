import { useEffect } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import { StarMark } from '../../ui'

const NAV = [
  { to: '/admin',              label: 'Dashboard',      end: true },
  { to: '/admin/categories',   label: 'Catégories' },
  { to: '/admin/jury',         label: 'Jury' },
  { to: '/admin/partners',     label: 'Partenaires' },
  { to: '/admin/news',         label: 'Actualités' },
  { to: '/admin/applications', label: 'Candidatures' },
  { to: '/admin/messages',     label: 'Messages' },
  { to: '/admin/settings',     label: 'Paramètres' },
  { to: '/admin/vision',       label: 'Vision' },
]

export function AdminLayout() {
  const { logout } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    document.title = 'AEI Admin'
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <StarMark size={18} className="mark"/>
          <span>AEI Admin</span>
        </div>
        <nav>
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `admin-nav-link${isActive ? ' active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button className="admin-logout" onClick={handleLogout}>Déconnexion</button>
      </aside>
      <main className="admin-content">
        <Outlet/>
      </main>
    </div>
  )
}
