import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { 
  WOW_CLASSES, 
  WOW_RACES, 
  BUG_PRIORITIES, 
  BUG_STATUSES, 
  WARCOIN_TRANSACTION_TYPES,
  ORDER_STATUSES,
  VALIDATION_RULES
} from './constants'

// Utilitaire pour les classes CSS
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Formatage des dates
export function formatDate(dateString: string, options?: {
  includeTime?: boolean
  relative?: boolean
  locale?: string
}): string {
  const {
    includeTime = false,
    relative = false,
    locale = 'fr-FR'
  } = options || {}

  const date = new Date(dateString)
  const now = new Date()

  if (relative) {
    const diffMs = now.getTime() - date.getTime()
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    const diffMinutes = Math.floor(diffMs / (1000 * 60))

    if (diffDays > 7) {
      // Plus de 7 jours, afficher la date normale
      return date.toLocaleDateString(locale, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        ...(includeTime && { hour: '2-digit', minute: '2-digit' })
      })
    } else if (diffDays > 0) {
      return `Il y a ${diffDays} jour${diffDays > 1 ? 's' : ''}`
    } else if (diffHours > 0) {
      return `Il y a ${diffHours} heure${diffHours > 1 ? 's' : ''}`
    } else if (diffMinutes > 0) {
      return `Il y a ${diffMinutes} minute${diffMinutes > 1 ? 's' : ''}`
    } else {
      return 'À l\'instant'
    }
  }

  return date.toLocaleDateString(locale, {
    year: 'numeric',
    month: includeTime ? 'short' : 'long',
    day: 'numeric',
    ...(includeTime && { hour: '2-digit', minute: '2-digit' })
  })
}

// Formatage des nombres
export function formatNumber(num: number, options?: {
  decimals?: number
  locale?: string
  compact?: boolean
}): string {
  const { decimals = 0, locale = 'fr-FR', compact = false } = options || {}

  if (compact && num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  }
  if (compact && num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }

  return num.toLocaleString(locale, { 
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals 
  })
}

// Formatage des Warcoins
export function formatWarcoins(amount: number): string {
  return `${formatNumber(amount, { compact: true })} Warcoins`
}

// Formatage des prix en euros
export function formatPrice(price: number): string {
  return `${price.toFixed(2)}€`
}

// Utilitaires pour les classes de personnages WoW
export function getClassInfo(className: string) {
  return WOW_CLASSES.find(cls => cls.name.toLowerCase() === className.toLowerCase())
}

export function getClassIcon(className: string): string {
  const classInfo = getClassInfo(className)
  return classInfo?.icon || '👤'
}

export function getClassColor(className: string): string {
  const classInfo = getClassInfo(className)
  return classInfo?.color || '#FFFFFF'
}

// Utilitaires pour les races
export function getRaceInfo(raceName: string) {
  const allRaces = [...WOW_RACES.alliance, ...WOW_RACES.horde]
  return allRaces.find(race => race.name.toLowerCase() === raceName.toLowerCase())
}

export function getRaceIcon(raceName: string): string {
  const raceInfo = getRaceInfo(raceName)
  return raceInfo?.icon || '👤'
}

export function getRaceFaction(raceName: string): 'alliance' | 'horde' | null {
  if (WOW_RACES.alliance.some(race => race.name.toLowerCase() === raceName.toLowerCase())) {
    return 'alliance'
  }
  if (WOW_RACES.horde.some(race => race.name.toLowerCase() === raceName.toLowerCase())) {
    return 'horde'
  }
  return null
}

// Utilitaires pour les bugs
export function getBugPriorityInfo(priority: string) {
  return BUG_PRIORITIES.find(p => p.value === priority)
}

export function getBugStatusInfo(status: string) {
  return BUG_STATUSES.find(s => s.value === status)
}

export function getBugPriorityColor(priority: string): string {
  const info = getBugPriorityInfo(priority)
  return info?.color || 'text-gray-500'
}

export function getBugStatusColor(status: string): string {
  const info = getBugStatusInfo(status)
  return info?.color || 'text-gray-500'
}

// Utilitaires pour les transactions Warcoins
export function getTransactionTypeInfo(type: string) {
  return WARCOIN_TRANSACTION_TYPES.find(t => t.value === type)
}

export function getTransactionTypeLabel(type: string): string {
  const info = getTransactionTypeInfo(type)
  return info?.label || type
}

export function getTransactionTypeColor(type: string): string {
  const info = getTransactionTypeInfo(type)
  return info?.color || 'text-gray-500'
}

// Utilitaires pour les commandes
export function getOrderStatusInfo(status: string) {
  return ORDER_STATUSES.find(s => s.value === status)
}

export function getOrderStatusColor(status: string): string {
  const info = getOrderStatusInfo(status)
  return info?.color || 'text-gray-500'
}

// Validation des données
export function validateEmail(email: string): boolean {
  return VALIDATION_RULES.email.pattern.test(email)
}

export function validateUsername(username: string): { isValid: boolean; error?: string } {
  const { minLength, maxLength, pattern } = VALIDATION_RULES.username
  
  if (username.length < minLength || username.length > maxLength) {
    return { isValid: false, error: VALIDATION_RULES.username.message }
  }
  
  if (!pattern.test(username)) {
    return { isValid: false, error: VALIDATION_RULES.username.message }
  }
  
  return { isValid: true }
}

export function validatePassword(password: string): { isValid: boolean; error?: string } {
  const { minLength, maxLength, pattern } = VALIDATION_RULES.password
  
  if (password.length < minLength || password.length > maxLength) {
    return { isValid: false, error: VALIDATION_RULES.password.message }
  }
  
  if (!pattern.test(password)) {
    return { isValid: false, error: VALIDATION_RULES.password.message }
  }
  
  return { isValid: true }
}

// Utilitaires pour les URLs
export function isValidUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

export function getImageUrl(path?: string): string {
  if (!path) return '/placeholder-image.jpg'
  
  // Si c'est déjà une URL complète, la retourner telle quelle
  if (path.startsWith('http')) {
    return path
  }
  
  // Sinon, construire l'URL relative
  return `/images/${path}`
}

// Utilitaires pour le localStorage
export function setLocalStorage(key: string, value: any): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error('Erreur lors de la sauvegarde en localStorage:', error)
  }
}

export function getLocalStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : defaultValue
  } catch (error) {
    console.error('Erreur lors de la lecture du localStorage:', error)
    return defaultValue
  }
}

export function removeLocalStorage(key: string): void {
  try {
    localStorage.removeItem(key)
  } catch (error) {
    console.error('Erreur lors de la suppression du localStorage:', error)
  }
}

// Utilitaires pour les erreurs
export function getErrorMessage(error: any): string {
  if (error.response?.data?.message) {
    return error.response.data.message
  }
  
  if (error.message) {
    return error.message
  }
  
  if (typeof error === 'string') {
    return error
  }
  
  return 'Une erreur inattendue est survenue'
}

// Utilitaires pour les couleurs
export function hexToRgba(hex: string, alpha: number = 1): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

// Utilitaires pour la pagination
export function generatePageNumbers(currentPage: number, totalPages: number, maxVisible: number = 5): number[] {
  const pages: number[] = []
  
  if (totalPages <= maxVisible) {
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i)
    }
  } else {
    const start = Math.max(1, currentPage - Math.floor(maxVisible / 2))
    const end = Math.min(totalPages, start + maxVisible - 1)
    
    for (let i = start; i <= end; i++) {
      pages.push(i)
    }
  }
  
  return pages
}

// Utilitaires pour les fichiers
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

export function getFileExtension(filename: string): string {
  return filename.slice((filename.lastIndexOf('.') - 1 >>> 0) + 2).toLowerCase()
}

export function isImageFile(filename: string): boolean {
  const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg']
  const extension = getFileExtension(filename)
  return imageExtensions.includes(extension)
}

// Utilitaires pour les tableaux
export function groupBy<T, K extends keyof T>(array: T[], key: K): Record<string, T[]> {
  return array.reduce((groups, item) => {
    const group = String(item[key])
    groups[group] = groups[group] || []
    groups[group].push(item)
    return groups
  }, {} as Record<string, T[]>)
}

export function sortBy<T>(array: T[], key: keyof T, direction: 'asc' | 'desc' = 'asc'): T[] {
  return [...array].sort((a, b) => {
    const aValue = a[key]
    const bValue = b[key]
    
    if (aValue < bValue) return direction === 'asc' ? -1 : 1
    if (aValue > bValue) return direction === 'asc' ? 1 : -1
    return 0
  })
}

export function uniqueBy<T, K extends keyof T>(array: T[], key: K): T[] {
  const seen = new Set()
  return array.filter(item => {
    const value = item[key]
    if (seen.has(value)) {
      return false
    }
    seen.add(value)
    return true
  })
}

// Utilitaires pour les strings
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Retirer les accents
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function truncate(str: string, maxLength: number, suffix: string = '...'): string {
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength - suffix.length) + suffix
}

// Utilitaires pour les timeouts et delays
export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

// Utilitaires pour le copy-paste
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (error) {
    console.error('Erreur lors de la copie:', error)
    return false
  }
}

// Utilitaires pour les pourcentages
export function calculatePercentage(value: number, total: number): number {
  if (total === 0) return 0
  return Math.round((value / total) * 100)
}

export function getPercentageColor(percentage: number): string {
  if (percentage >= 80) return 'text-red-500'
  if (percentage >= 60) return 'text-orange-500'
  if (percentage >= 40) return 'text-yellow-500'
  return 'text-green-500'
}

// Utilitaires pour la génération d'IDs
export function generateId(): string {
  return Math.random().toString(36).substr(2, 9)
}

export function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0
    const v = c === 'x' ? r : (r & 0x3 | 0x8)
    return v.toString(16)
  })
}