import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateString, locale = 'fr-FR') {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function truncate(str, length = 100) {
  if (!str) return ''
  return str.length > length ? str.slice(0, length) + '...' : str
}

export function getLocalizedField(obj, field, lang = 'fr') {
  if (!obj) return ''
  return obj[`${field}_${lang}`] || obj[`${field}_fr`] || obj[`${field}_en`] || ''
}
