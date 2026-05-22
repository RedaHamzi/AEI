import { Routes, Route } from 'react-router-dom'
import { ToastHost } from './ui'
import { HomePage } from './pages/HomePage'
import { AdminLogin } from './pages/admin/AdminLogin'
import { AdminLayout } from './pages/admin/AdminLayout'
import { Dashboard } from './pages/admin/Dashboard'
import { AdminCategories } from './pages/admin/AdminCategories'
import { AdminJury } from './pages/admin/AdminJury'
import { AdminPartners } from './pages/admin/AdminPartners'
import { AdminNews } from './pages/admin/AdminNews'
import { AdminApplications } from './pages/admin/AdminApplications'
import { AdminMessages } from './pages/admin/AdminMessages'
import { AdminSettings } from './pages/admin/AdminSettings'
import { AdminVision } from './pages/admin/AdminVision'
import { ProtectedRoute } from './components/ProtectedRoute'

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/admin/login" element={<AdminLogin/>}/>
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout/>
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard/>}/>
          <Route path="categories"   element={<AdminCategories/>}/>
          <Route path="jury"         element={<AdminJury/>}/>
          <Route path="partners"     element={<AdminPartners/>}/>
          <Route path="news"         element={<AdminNews/>}/>
          <Route path="applications" element={<AdminApplications/>}/>
          <Route path="messages"     element={<AdminMessages/>}/>
          <Route path="settings"     element={<AdminSettings/>}/>
          <Route path="vision"       element={<AdminVision/>}/>
        </Route>
      </Routes>
      <ToastHost/>
    </>
  )
}
