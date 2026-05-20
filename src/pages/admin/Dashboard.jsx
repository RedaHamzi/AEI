import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, MessageSquare, Newspaper, Award, TrendingUp, Clock } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { formatDate } from '../../lib/utils'

function StatCard({ icon: Icon, label, value, color, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
      <div className="text-3xl font-bold text-slate-900">{value}</div>
      <div className="text-slate-500 text-sm mt-1">{label}</div>
    </motion.div>
  )
}

export default function Dashboard() {
  const [stats, setStats] = useState({ applications: 0, messages: 0, news: 0, categories: 0 })
  const [recentApps, setRecentApps] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      const [apps, msgs, ns, cats, recent] = await Promise.all([
        supabase.from('applications').select('id', { count: 'exact', head: true }),
        supabase.from('contact_messages').select('id', { count: 'exact', head: true }),
        supabase.from('news').select('id', { count: 'exact', head: true }),
        supabase.from('award_categories').select('id', { count: 'exact', head: true }),
        supabase.from('applications').select('user_name, user_email, status, submitted_at').order('submitted_at', { ascending: false }).limit(5),
      ])
      setStats({
        applications: apps.count || 0,
        messages: msgs.count || 0,
        news: ns.count || 0,
        categories: cats.count || 0,
      })
      setRecentApps(recent.data || [])
      setLoading(false)
    }
    loadData()
  }, [])

  const statCards = [
    { icon: FileText, label: 'Candidatures', value: stats.applications, color: 'bg-[#D4AF37]/10 text-[#D4AF37]' },
    { icon: MessageSquare, label: 'Messages', value: stats.messages, color: 'bg-blue-50 text-blue-600' },
    { icon: Newspaper, label: 'Actualités', value: stats.news, color: 'bg-emerald-50 text-emerald-600' },
    { icon: Award, label: 'Catégories', value: stats.categories, color: 'bg-purple-50 text-purple-600' },
  ]

  const statusColors = {
    pending: 'bg-amber-100 text-amber-700',
    reviewed: 'bg-blue-100 text-blue-700',
    accepted: 'bg-emerald-100 text-emerald-700',
    rejected: 'bg-red-100 text-red-700',
  }
  const statusLabels = { pending: 'En attente', reviewed: 'Examiné', accepted: 'Accepté', rejected: 'Rejeté' }

  return (
    <div className="p-6 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Tableau de bord</h1>
        <p className="text-slate-500 text-sm mt-1">Vue d'ensemble de la plateforme AEI Awards</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, i) => (
          <StatCard key={i} {...card} index={i} />
        ))}
      </div>

      {/* Recent Applications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
      >
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#D4AF37]" />
            <h2 className="font-semibold text-slate-900">Dernières candidatures</h2>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Candidat</th>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Email</th>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Statut</th>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {recentApps.length === 0 && !loading && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-slate-400 text-sm">
                    Aucune candidature pour le moment
                  </td>
                </tr>
              )}
              {recentApps.map((app, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900 text-sm">{app.user_name}</td>
                  <td className="px-6 py-4 text-slate-500 text-sm">{app.user_email}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusColors[app.status]}`}>
                      {statusLabels[app.status]}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-500 text-sm">{formatDate(app.submitted_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
