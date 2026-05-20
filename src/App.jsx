import React, { Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import { useTranslation } from 'react-i18next'

// Layout components
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

// Admin components
import AdminLayout from './components/admin/AdminLayout'
import ProtectedRoute from './components/admin/ProtectedRoute'

// Pages
import HomePage from './pages/HomePage'
import AdminLogin from './pages/admin/AdminLogin'
import Dashboard from './pages/admin/Dashboard'
import AdminCategories from './pages/admin/AdminCategories'
import AdminJury from './pages/admin/AdminJury'
import AdminPartners from './pages/admin/AdminPartners'
import AdminNews from './pages/admin/AdminNews'
import AdminApplications from './pages/admin/AdminApplications'
import AdminMessages from './pages/admin/AdminMessages'
import AdminSettings from './pages/admin/AdminSettings'
import AdminVision from './pages/admin/AdminVision'

// Loading fallback
function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 rounded-full border-2 border-[#D4AF37] border-t-transparent animate-spin mx-auto mb-4" />
        <p className="text-slate-400 text-sm">Chargement...</p>
      </div>
    </div>
  )
}

// Public layout wrapper
function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  )
}

export default function App() {
  const { i18n } = useTranslation()

  // Set HTML lang attribute based on language
  useEffect(() => {
    document.documentElement.lang = i18n.language || 'fr'
  }, [i18n.language])

  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingSpinner />}>
        {/* Toast notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#fff',
              color: '#0F172A',
              border: '1px solid #E2E8F0',
              borderRadius: '12px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
              fontSize: '14px',
              fontFamily: 'Inter, sans-serif',
            },
            success: {
              iconTheme: { primary: '#D4AF37', secondary: '#fff' },
            },
            error: {
              iconTheme: { primary: '#EF4444', secondary: '#fff' },
            },
          }}
        />

        <Routes>
          {/* Public routes */}
          <Route
            path="/"
            element={
              <PublicLayout>
                <HomePage />
              </PublicLayout>
            }
          />

          {/* Admin routes */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="jury" element={<AdminJury />} />
            <Route path="partners" element={<AdminPartners />} />
            <Route path="news" element={<AdminNews />} />
            <Route path="applications" element={<AdminApplications />} />
            <Route path="messages" element={<AdminMessages />} />
            <Route path="settings" element={<AdminSettings />} />
            <Route path="vision" element={<AdminVision />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
