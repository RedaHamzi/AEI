import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Eye, Trash2, CheckCircle, Loader2 } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { formatDate } from '../../lib/utils'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../components/ui/dialog'

export default function AdminMessages() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedMsg, setSelectedMsg] = useState(null)

  const fetchMessages = async () => {
    const { data } = await supabase.from('contact_messages').select('*').order('created_at', { ascending: false })
    if (data) setMessages(data)
    setLoading(false)
  }

  useEffect(() => { fetchMessages() }, [])

  const markRead = async (id) => {
    await supabase.from('contact_messages').update({ is_read: true }).eq('id', id)
    setMessages((prev) => prev.map((m) => m.id === id ? { ...m, is_read: true } : m))
    if (selectedMsg?.id === id) setSelectedMsg({ ...selectedMsg, is_read: true })
  }

  const handleDelete = async (id) => {
    if (!confirm('Supprimer ce message ?')) return
    await supabase.from('contact_messages').delete().eq('id', id)
    toast.success('Supprimé')
    setSelectedMsg(null)
    fetchMessages()
  }

  const openMsg = async (msg) => {
    setSelectedMsg(msg)
    if (!msg.is_read) markRead(msg.id)
  }

  const unreadCount = messages.filter((m) => !m.is_read).length

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1
          className="text-[28px] font-normal text-[#f1ebdc]"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Messages de contact
        </h1>
        <p className="text-[#8a8474] text-[11px] tracking-[.18em] uppercase mt-1">
          {messages.length} message(s)
          {unreadCount > 0 && (
            <span className="ml-2 px-2 py-0.5 bg-[rgba(201,168,106,.12)] text-[#c9a86a] border border-[rgba(201,168,106,.3)] text-xs font-medium">
              {unreadCount} non lu(s)
            </span>
          )}
        </p>
      </div>

      <div style={{ background: '#131108', border: '1px solid rgba(214,188,134,.14)' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: '#181510', borderBottom: '1px solid rgba(214,188,134,.14)' }}>
                <th className="text-left px-6 py-3 text-[10px] font-medium uppercase tracking-[.22em] text-[#8a8474]">Expéditeur</th>
                <th className="text-left px-6 py-3 text-[10px] font-medium uppercase tracking-[.22em] text-[#8a8474]">Email</th>
                <th className="text-left px-6 py-3 text-[10px] font-medium uppercase tracking-[.22em] text-[#8a8474]">Message</th>
                <th className="text-left px-6 py-3 text-[10px] font-medium uppercase tracking-[.22em] text-[#8a8474]">Date</th>
                <th className="text-right px-6 py-3 text-[10px] font-medium uppercase tracking-[.22em] text-[#8a8474]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(214,188,134,.08)]">
              {loading && <tr><td colSpan={5} className="px-6 py-12 text-center"><Loader2 className="w-5 h-5 animate-spin mx-auto text-[#8a8474]" /></td></tr>}
              {!loading && messages.length === 0 && <tr><td colSpan={5} className="px-6 py-12 text-center text-[#8a8474] text-sm">Aucun message</td></tr>}
              {messages.map((msg) => (
                <tr
                  key={msg.id}
                  className="hover:bg-[rgba(201,168,106,.03)] transition-colors"
                  style={!msg.is_read ? { background: 'rgba(201,168,106,.04)' } : {}}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {!msg.is_read && <div className="w-1.5 h-1.5 rounded-full bg-[#c9a86a] flex-shrink-0" />}
                      <span className="font-medium text-[#f1ebdc] text-sm">{msg.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#8a8474] text-sm">{msg.email}</td>
                  <td className="px-6 py-4 text-[#8a8474] text-sm max-w-xs">
                    <span className="line-clamp-1">{msg.message}</span>
                  </td>
                  <td className="px-6 py-4 text-[#8a8474] text-sm">{formatDate(msg.created_at)}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => openMsg(msg)} className="p-1.5 text-[#8a8474] hover:text-[#c9a86a] transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(msg.id)} className="p-1.5 text-[#8a8474] hover:text-[#fc8181] transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog open={!!selectedMsg} onOpenChange={() => setSelectedMsg(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Message de {selectedMsg?.name}</DialogTitle>
          </DialogHeader>
          {selectedMsg && (
            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-[10px] font-medium uppercase tracking-[.22em] text-[#8a8474] mb-1">Email</div>
                  <a href={`mailto:${selectedMsg.email}`} className="text-[#c9c3b3] text-sm hover:text-[#c9a86a] transition-colors">{selectedMsg.email}</a>
                </div>
                {selectedMsg.phone && (
                  <div>
                    <div className="text-[10px] font-medium uppercase tracking-[.22em] text-[#8a8474] mb-1">Téléphone</div>
                    <div className="text-[#c9c3b3] text-sm">{selectedMsg.phone}</div>
                  </div>
                )}
                <div>
                  <div className="text-[10px] font-medium uppercase tracking-[.22em] text-[#8a8474] mb-1">Date</div>
                  <div className="text-[#c9c3b3] text-sm">{formatDate(selectedMsg.created_at)}</div>
                </div>
                <div>
                  <div className="text-[10px] font-medium uppercase tracking-[.22em] text-[#8a8474] mb-1">Statut</div>
                  <span className={`inline-flex items-center gap-1 text-xs ${selectedMsg.is_read ? 'text-[#48bb78]' : 'text-[#c9a86a]'}`}>
                    <CheckCircle className="w-3 h-3" />
                    {selectedMsg.is_read ? 'Lu' : 'Non lu'}
                  </span>
                </div>
              </div>
              <div>
                <div className="text-[10px] font-medium uppercase tracking-[.22em] text-[#8a8474] mb-2">Message</div>
                <div
                  className="p-4 text-[#c9c3b3] text-sm leading-relaxed whitespace-pre-wrap"
                  style={{ background: 'rgba(0,0,0,.25)', border: '1px solid rgba(214,188,134,.14)' }}
                >
                  {selectedMsg.message}
                </div>
              </div>
              <div className="flex justify-end">
                <button onClick={() => handleDelete(selectedMsg.id)} className="flex items-center gap-2 text-sm text-[#8a8474] hover:text-[#fc8181] transition-colors">
                  <Trash2 className="w-4 h-4" /> Supprimer
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
