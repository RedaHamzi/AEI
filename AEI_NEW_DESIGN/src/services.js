// =========================================================
//   AEI Awards — service layer (ES module, mock-backed)
//   Swap implementations here for Supabase/Cloudinary.
// =========================================================
import { AEI_DATA as D } from './data'

const env = {
  SUPABASE_URL:             import.meta.env.VITE_SUPABASE_URL             || '',
  SUPABASE_ANON_KEY:        import.meta.env.VITE_SUPABASE_ANON_KEY        || '',
  CLOUDINARY_CLOUD_NAME:    import.meta.env.VITE_CLOUDINARY_CLOUD_NAME    || '',
  CLOUDINARY_UPLOAD_PRESET: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || ''
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms))

export async function getCategories() {
  await wait(80)
  return [...D.award_categories].sort(
    (a, b) => (b.is_featured - a.is_featured) || (a.order - b.order)
  )
}

export async function getJury() {
  await wait(60)
  return [...D.jury_members].sort((a, b) => a.order - b.order)
}

export async function getPartners() {
  await wait(60)
  return D.partners.filter((p) => p.is_active).sort((a, b) => a.order - b.order)
}

export async function getNews(limit) {
  await wait(80)
  const list = [...D.news].sort((a, b) => b.published_at.localeCompare(a.published_at))
  return limit ? list.slice(0, limit) : list
}

export async function getVision() {
  await wait(40)
  return D.vision_content
}

export async function getSiteSettings() {
  await wait(40)
  return D.site_settings
}

// File upload — mocked. In production: POST to Cloudinary.
export async function uploadFile(file, onProgress) {
  const total = 8
  for (let i = 1; i <= total; i++) {
    await wait(110)
    onProgress && onProgress(i / total)
  }
  return {
    url: URL.createObjectURL(file),
    public_id: 'mock_' + Math.random().toString(36).slice(2, 10),
    name: file.name,
    size: file.size,
    type: file.type
  }
}

export async function submitApplication(payload) {
  await wait(700)
  console.log('[mock] submitApplication', payload)
  return { ok: true, id: 'app_' + Date.now().toString(36) }
}

export async function submitContact(payload) {
  await wait(500)
  console.log('[mock] submitContact', payload)
  return { ok: true, id: 'msg_' + Date.now().toString(36) }
}

export { env }
