import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate, useLocation, Outlet } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuthStore } from '../../stores/authStore'
import {
  LayoutDashboard, Award, Users, Building2, Newspaper, FileText, MessageSquare,
  Settings, Eye, LogOut, Menu, X, ChevronRight
} from 'lucide-react'

const navItems = [
  { icon: LayoutDashboard, label: 'Tableau de bord', href: '/admin/dashboard' },
  { icon: Award, label: 'Catégories', href: '/admin/categories' },
  { icon: Users, label: 'Jury', href: '/admin/jury' },
  { icon: Building2, label: 'Partenaires', href: '/admin/partners' },
  { icon: Newspaper, label: 'Actualités', href: '/admin/news' },
  { icon: FileText, label: 'Candidatures', href: '/admin/applications' },
  { icon: MessageSquare, label: 'Messages', href: '/admin/messages' },
  { icon: Eye, label: 'Vision', href: '/admin/vision' },
  { icon: Settings, label: 'Paramètres', href: '/admin/settings' },
]

function StarMark({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path
        d="M16 2 L17.8 10.4 L25.7 6.3 L21.6 14.2 L30 16 L21.6 17.8 L25.7 25.7 L17.8 21.6 L16 30 L14.2 21.6 L6.3 25.7 L10.4 17.8 L2 16 L10.4 14.2 L6.3 6.3 L14.2 10.4 Z"
        fill="#c9a86a"
      />
    </svg>
  )
}

export default function AdminLayout() {
  const { logout, user } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    document.body.classList.add('admin-active')
    return () => document.body.classList.remove('admin-active')
  }, [])

  const handleLogout = async () => {
    await logout()
    navigate('/admin')
  }

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="p-6 border-b border-[rgba(214,188,134,.14)]">
        <div className="flex items-center gap-3">
          <StarMark size={22} />
          <div>
            <div className="text-[#f1ebdc] font-medium text-sm" style={{ fontFamily: "'Cormorant Garamond', serif" }}>AEI Awards</div>
            <div className="text-[#c9a86a] text-[10px] tracking-[.22em] uppercase">Administration</div>
          </div>
        </div>
      </div>

      {/* Nav — stagger entrance */}
      <motion.nav
        className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto"
        initial="hidden"
        animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }}
      >
        {navItems.map(({ icon: Icon, label, href }) => (
          <motion.div
            key={href}
            variants={{ hidden: { opacity: 0, x: -16 }, visible: { opacity: 1, x: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } } }}
            whileHover={{ x: 4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <NavLink
              to={href}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-colors group ${
                  isActive
                    ? 'bg-[rgba(201,168,106,.12)] text-[#c9a86a]'
                    : 'text-[#8a8474] hover:text-[#c9c3b3] hover:bg-[rgba(201,168,106,.04)]'
                }`
              }
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span>{label}</span>
            </NavLink>
          </motion.div>
        ))}
      </motion.nav>

      {/* User & Logout */}
      <div className="p-4 border-t border-[rgba(214,188,134,.14)]">
        <div className="flex items-center gap-3 mb-3 px-1">
          <div
            className="w-8 h-8 flex items-center justify-center text-[#c9a86a] text-xs font-bold flex-shrink-0"
            style={{ border: '1px solid rgba(214,188,134,.28)', background: 'rgba(201,168,106,.06)' }}
          >
            {user?.email?.[0]?.toUpperCase() || 'A'}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[#c9c3b3] text-xs truncate">{user?.email}</div>
            <div className="text-[#8a8474] text-[10px] tracking-[.14em] uppercase">Admin</div>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3 py-2 text-[#8a8474] hover:text-[#fc8181] text-sm transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Déconnexion</span>
        </button>
      </div>
    </>
  )

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#0d0c09' }}>
      {/* Desktop Sidebar */}
      <aside
        className="hidden lg:flex flex-col w-60 flex-shrink-0"
        style={{ background: '#131108', borderRight: '1px solid rgba(214,188,134,.14)' }}
      >
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/70 z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ type: 'spring', damping: 30 }}
              className="fixed left-0 top-0 bottom-0 w-60 z-50 flex flex-col lg:hidden"
              style={{ background: '#131108', borderRight: '1px solid rgba(214,188,134,.14)' }}
            >
              <div className="absolute top-4 right-4">
                <button onClick={() => setSidebarOpen(false)} className="text-[#8a8474] hover:text-[#f1ebdc] p-1">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header
          className="px-4 py-3 flex items-center gap-4 flex-shrink-0"
          style={{ background: '#181510', borderBottom: '1px solid rgba(214,188,134,.14)' }}
        >
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-1.5 text-[#8a8474] hover:text-[#f1ebdc] transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex-1" />
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[#8a8474] hover:text-[#c9a86a] transition-colors flex items-center gap-1 tracking-[.12em] uppercase"
          >
            Voir le site <ChevronRight className="w-3 h-3" />
          </a>
        </header>

        {/* Page content with fade transition */}
        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={location?.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
