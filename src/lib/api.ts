import axios from 'axios'
import { env } from './env'

// Configuration des URLs depuis le module d'environnement
const API_URL = env.API_URL || 'http://localhost:8000/api'
const BASE_URL = env.BASE_URL || 'http://localhost:8000'

// Instance Axios configurée
export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true,
})

// Instance pour les endpoints non-API (OAuth)
export const authApi = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true,
})

// Intercepteur pour ajouter le token d'authentification
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Intercepteur pour gérer les erreurs de réponse
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expiré ou invalide
      localStorage.removeItem('auth_token')
      window.location.href = '/auth'
    }
    return Promise.reject(error)
  }
)

// Types TypeScript pour l'API
export interface User {
  id: number
  name: string
  email: string
  avatar?: string
  warcoins?: {
    amount: number
  }
  is_admin: boolean
  is_active: boolean
  google_id?: string
  discord_id?: string
  referral_code?: string
  referred_by?: number
  last_login_at?: string
  created_at: string
  updated_at: string
  characters?: Character[]
}

export interface Character {
  id: number
  user_id: number
  name: string
  class: string
  level: number
  race: string
  guild?: string
  server: string
  created_at: string
  updated_at: string
}

export interface ShopItem {
  id: number
  name: string
  description: string
  price: number
  category: string
  image_url?: string
  in_stock: boolean
  metadata?: {
    wow_item_id?: number
    rarity?: string
    item_level?: number
    [key: string]: any
  }
  created_at: string
  updated_at: string
}

export interface Order {
  id: number
  user_id: number
  shop_item_id: number
  shop_item: ShopItem
  quantity: number
  total_price: number
  status: 'pending' | 'completed' | 'cancelled' | 'refunded'
  processed_at?: string
  created_at: string
  updated_at: string
}

export interface NewsArticle {
  id: number
  title: string
  content: string
  excerpt?: string
  category: string
  image_url?: string
  author_id: number
  author: User
  published: boolean
  published_at?: string
  created_at: string
  updated_at: string
}

export interface BugReport {
  id: number
  user_id: number
  user: User
  title: string
  description: string
  category: string
  priority: 'low' | 'medium' | 'high' | 'critical'
  status: 'open' | 'in_progress' | 'resolved' | 'closed'
  assigned_to?: number
  assigned_user?: User
  created_at: string
  updated_at: string
}

export interface Vote {
  id: number
  user_id: number
  site_name: string
  voted_at: string
  reward_claimed: boolean
}

export interface Referral {
  id: number
  referrer_id: number
  referred_id: number
  referrer: User
  referred: User
  bonus_claimed: boolean
  created_at: string
}

export interface WarcoinTransaction {
  id: number
  user_id: number
  amount: number
  type: 'purchase' | 'reward' | 'admin_add' | 'admin_remove' | 'vote_reward' | 'referral_bonus'
  description: string
  reference_id?: number
  created_at: string
}

export interface ServerStats {
  online_players: number
  max_players: number
  uptime: string
  server_status: 'online' | 'offline' | 'maintenance'
  realm_name: string
  version: string
  last_update: string
}

export interface DashboardStats {
  total_users: number
  total_orders: number
  total_revenue: number
  active_bugs: number
  news_articles: number
  monthly_revenue: Array<{
    month: string
    revenue: number
  }>
  top_selling_items: Array<{
    item: ShopItem
    sales: number
  }>
}

// Types de réponse API
export interface ApiResponse<T> {
  data: T
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  current_page: number
  last_page: number
  per_page: number
  total: number
  from: number
  to: number
}

export interface AuthResponse {
  user: User
  token: string
}

// Types pour les formulaires
export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterCredentials {
  name: string
  email: string
  password: string
  password_confirmation: string
  referral_code?: string
}

export interface UpdateProfileData {
  username?: string
  email?: string
  avatar_url?: string
}

export interface CreateNewsData {
  title: string
  content: string
  excerpt?: string
  category: string
  image_url?: string
  published: boolean
}

export interface CreateBugReportData {
  title: string
  description: string
  category: string
  priority: 'low' | 'medium' | 'high' | 'critical'
}

export interface CreateShopItemData {
  name: string
  description: string
  price: number
  category: string
  image_url?: string
  metadata?: any
}

export interface PurchaseItemData {
  item_id: number
  quantity: number
}

// Utilitaires
export const formatPrice = (price: number): string => {
  return `${price.toLocaleString()} Warcoins`
}

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export const getCharacterClassIcon = (characterClass: string): string => {
  const icons: Record<string, string> = {
    'warrior': '⚔️',
    'paladin': '🛡️',
    'hunter': '🏹',
    'rogue': '🗡️',
    'priest': '✨',
    'death knight': '💀',
    'shaman': '⚡',
    'mage': '🔮',
    'warlock': '🔥',
    'druid': '🌿'
  }
  return icons[characterClass.toLowerCase()] || '👤'
}

export const getBugPriorityColor = (priority: string): string => {
  const colors: Record<string, string> = {
    low: 'text-green-500',
    medium: 'text-yellow-500',
    high: 'text-orange-500',
    critical: 'text-red-500'
  }
  return colors[priority] || 'text-gray-500'
}

export const getOrderStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    pending: 'text-yellow-500',
    completed: 'text-green-500',
    cancelled: 'text-red-500',
    refunded: 'text-blue-500'
  }
  return colors[status] || 'text-gray-500'
}