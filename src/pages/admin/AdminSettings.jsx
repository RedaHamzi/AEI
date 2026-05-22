import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Save, Loader2 } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Label } from '../../components/ui/label'

const SETTINGS_FIELDS = [
  { key: 'hero_title_fr', label: 'Titre Hero (FR)', type: 'text' },
  { key: 'hero_title_en', label: 'Hero Title (EN)', type: 'text' },
  { key: 'hero_subtitle_fr', label: 'Sous-titre Hero (FR)', type: 'text' },
  { key: 'hero_subtitle_en', label: 'Hero Subtitle (EN)', type: 'text' },
  { key: 'contact_email', label: 'Email de contact', type: 'email' },
  { key: 'phone', label: 'Téléphone', type: 'tel' },
  { key: 'address_fr', label: 'Adresse (FR)', type: 'text' },
  { key: 'address_en', label: 'Address (EN)', type: 'text' },
]

export default function AdminSettings() {
  const [values, setValues] = useState({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    supabase.from('site_settings').select('key, value').then(({ data }) => {
      if (data) {
        const v = {}
        data.forEach((row) => (v[row.key] = row.value || ''))
        setValues(v)
      }
      setLoading(false)
    })
  }, [])

  const handleSave = async () => {
    setSaving(true)
    try {
      await Promise.all(
        SETTINGS_FIELDS.map(({ key }) =>
          supabase.from('site_settings').upsert({ key, value: values[key] || '' }, { onConflict: 'key' })
        )
      )
      toast.success('Paramètres sauvegardés')
    } catch (err) {
      toast.error(err.message)
    }
    setSaving(false)
  }

  if (loading) return (
    <div className="p-6 flex items-center justify-center">
      <Loader2 className="w-6 h-6 animate-spin text-[#c9a86a]" />
    </div>
  )

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1
            className="text-[28px] font-normal text-[#f1ebdc]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Paramètres du site
          </h1>
          <p className="text-[#8a8474] text-[11px] tracking-[.18em] uppercase mt-1">Gérez le contenu dynamique</p>
        </div>
        <Button onClick={handleSave} disabled={saving}>
          {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
          Sauvegarder
        </Button>
      </div>

      <div className="p-6" style={{ background: '#131108', border: '1px solid rgba(214,188,134,.14)' }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SETTINGS_FIELDS.map(({ key, label, type }) => (
            <div key={key} className="space-y-1.5">
              <Label>{label}</Label>
              <Input
                type={type}
                value={values[key] || ''}
                onChange={(e) => setValues({ ...values, [key]: e.target.value })}
                placeholder={label}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
