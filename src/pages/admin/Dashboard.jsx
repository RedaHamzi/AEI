import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, MessageSquare, Newspaper, Award, Clock } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { formatDate } from '../../lib/utils'

const statusBadge = {
  pending: 'bg-[rgba(201,168,106,.12)] text-[#c9a86a] border border-[rgba(201,168,106,.3)]',
  reviewed: 'bg-[rgba(99,179,237,.1)] text-[#63b3ed] border border-[rgba(99,179,237,.3)]',
  accepted: 'bg-[rgba(72,187,120,.1)] text-[#48bb78] border border-[rgba(72,187,120,.3)]',
  rejected: 'bg-[rgba(252,129,129,.1)] text-[#fc8181] border border-[rgba(252,129,129,.3)]',
}
const statusLabels = { pending: 'En attente', reviewed: 'Examiné', accepted: 'Accepté', rejected: 'Rejeté' }

function StatCard({ icon: Icon, label, value, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="p-6"
      style={{ background: '#131108', border: '1px solid rgba(214,188,134,.14)' }}
    >
      <div className="flex items-center justify-between mb-4">
        <div
          className="w-10 h-10 flex items-center justify-center"
          style={{ border: '1px solid rgba(214,188,134,.28)', background: 'rgba(201,168,106,.06)' }}
        >
          <Icon className="w-5 h-5 text-[#c9a86a]" />
        </div>
      </div>
      <div
        className="text-[32px] font-normal text-[#f1ebdc] leading-none mb-1"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
      >
        {value}
      </div>
      <div className="text-[#8a8474] text-[11px] tracking-[.18em] uppercase">{label}</div>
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
    { icon: FileText, label: 'Candidatures', value: stats.applications },
    { icon: MessageSquare, label: 'Messages', value: stats.messages },
    { icon: Newspaper, label: 'Actualités', value: stats.news },
    { icon: Award, label: 'Catégories', value: stats.categories },
  ]

  return (
    <div className="p-6 space-y-8">
      <div>
        <h1
          className="text-[28px] font-normal text-[#f1ebdc]"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Tableau de bord
        </h1>
        <p className="text-[#8a8474] text-[11px] tracking-[.18em] uppercase mt-1">Vue d'ensemble de la plateforme AEI Awards</p>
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
        transition={{ duration: 0.4, delay: 0.35 }}
        style={{ background: '#131108', border: '1px solid rgba(214,188,134,.14)' }}
      >
        <div className="p-6 border-b border-[rgba(214,188,134,.14)]">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#c9a86a]" />
            <h2 className="text-[#c9c3b3] text-sm font-medium">Dernières candidatures</h2>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: '#181510' }}>
                <th className="text-left px-6 py-3 text-[10px] font-medium uppercase tracking-[.22em] text-[#8a8474]">Candidat</th>
                <th className="text-left px-6 py-3 text-[10px] font-medium uppercase tracking-[.22em] text-[#8a8474]">Email</th>
                <th className="text-left px-6 py-3 text-[10px] font-medium uppercase tracking-[.22em] text-[#8a8474]">Statut</th>
                <th className="text-left px-6 py-3 text-[10px] font-medium uppercase tracking-[.22em] text-[#8a8474]">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(214,188,134,.08)]">
              {recentApps.length === 0 && !loading && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-[#8a8474] text-sm">
                    Aucune candidature pour le moment
                  </td>
                </tr>
              )}
              {recentApps.map((app, i) => (
                <tr key={i} className="hover:bg-[rgba(201,168,106,.03)] transition-colors">
                  <td className="px-6 py-4 font-medium text-[#f1ebdc] text-sm">{app.user_name}</td>
                  <td className="px-6 py-4 text-[#8a8474] text-sm">{app.user_email}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-0.5 text-xs font-medium ${statusBadge[app.status]}`}>
                      {statusLabels[app.status]}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[#8a8474] text-sm">{formatDate(app.submitted_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
