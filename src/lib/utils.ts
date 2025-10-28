import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatUSDShort(value?: number | null): string {
  if (value === undefined || value === null || isNaN(Number(value))) return ''
  const abs = Math.abs(Number(value))
  const sign = Number(value) < 0 ? '-' : ''
  if (abs >= 1_000_000_000) return `${sign}$${(abs / 1_000_000_000).toFixed(2)}B`
  if (abs >= 1_000_000) return `${sign}$${(abs / 1_000_000).toFixed(2)}M`
  if (abs >= 1_000) return `${sign}$${(abs / 1_000).toFixed(2)}K`
  return `${sign}$${abs.toFixed(2)}`
}

export function formatDuration(minutes?: number | null): string {
  if (!minutes || minutes <= 0) return ''
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return h > 0 ? `${h}h ${m}m` : `${m}m`
}

export function formatDate(date?: string | Date | null): string {
  if (!date) return ''
  const d = typeof date === 'string' ? new Date(date) : date
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('pt-BR')
}

export function toYouTubeEmbed(url?: string | null): string | null {
  if (!url) return null
  try {
    const u = new URL(url)
    if (u.hostname.includes('youtube.com')) {
      const v = u.searchParams.get('v')
      return v ? `https://www.youtube.com/embed/${v}` : null
    }
    if (u.hostname === 'youtu.be') {
      const id = u.pathname.replace('/', '')
      return id ? `https://www.youtube.com/embed/${id}` : null
    }
    return null
  } catch {
    return null
  }
}

const AGE_RATING_LABELS: Record<string, string> = {
  'L': 'Livre',
  'AGE10': '10 anos',
  'AGE12': '12 anos',
  'AGE14': '14 anos',
  'AGE16': '16 anos',
  'AGE18': '18 anos',
}

export function labelAgeRating(code?: string | null): string {
  if (!code) return ''
  return AGE_RATING_LABELS[code] ?? code
}

const STATUS_LABELS: Record<string, string> = {
  'RUMORED': 'Rumor',
  'PLANNED': 'Planejado',
  'IN_PRODUCTION': 'Em produção',
  'POST_PRODUCTION': 'Pós-produção',
  'RELEASED': 'Lançado',
  'CANCELED': 'Cancelado',
}

export function labelMovieStatus(code?: string | null): string {
  if (!code) return ''
  return STATUS_LABELS[code] ?? code
}

export function calculateProfit(revenue?: number | null, budget?: number | null): number | null {
  if (revenue == null || budget == null) return null
  return Number(revenue) - Number(budget)
}

const LANGUAGE_LABELS: Record<string, string> = {
  'en': 'Inglês',
  'pt': 'Português',
  'es': 'Espanhol',
  'fr': 'Francês',
  'de': 'Alemão',
  'it': 'Italiano',
  'ja': 'Japonês',
  'ko': 'Coreano',
  'zh': 'Chinês',
}

export function labelLanguage(code?: string | null): string {
  if (!code) return ''
  return LANGUAGE_LABELS[code.toLowerCase()] ?? code.toUpperCase()
}
