import { api } from '../lib/api'
import type { BugReport, PaginatedResponse, CreateBugReportData, User } from '../lib/api'

class BugService {
  // Récupérer les rapports de bugs
  async getBugReports(params?: {
    status?: string
    category?: string
    priority?: string
    user_id?: number
    assigned_to?: number
    search?: string
    page?: number
    per_page?: number
    sort_by?: 'created_at' | 'updated_at' | 'priority' | 'status'
    sort_order?: 'asc' | 'desc'
  }): Promise<PaginatedResponse<BugReport>> {
    const { data } = await api.get('/bugs', { params })
    return data
  }

  // Récupérer un rapport de bug spécifique
  async getBugReport(id: number): Promise<BugReport> {
    const { data } = await api.get(`/bugs/${id}`)
    return data
  }

  // Créer un nouveau rapport de bug
  async createBugReport(bugData: CreateBugReportData): Promise<BugReport> {
    const { data } = await api.post('/bugs', bugData)
    return data
  }

  // Récupérer les catégories de bugs
  async getCategories(): Promise<string[]> {
    const { data } = await api.get('/bugs/categories')
    return data
  }

  // Récupérer les bugs de l'utilisateur connecté
  async getMyBugReports(params?: {
    status?: string
    page?: number
    per_page?: number
  }): Promise<PaginatedResponse<BugReport>> {
    const { data } = await api.get('/bugs/my-reports', { params })
    return data
  }

  // Ajouter un commentaire à un bug
  async addComment(bugId: number, comment: string): Promise<{
    id: number
    content: string
    author: User
    created_at: string
  }> {
    const { data } = await api.post(`/bugs/${bugId}/comments`, { content: comment })
    return data
  }

  // Récupérer les commentaires d'un bug
  async getComments(bugId: number): Promise<Array<{
    id: number
    content: string
    author: User
    created_at: string
  }>> {
    const { data } = await api.get(`/bugs/${bugId}/comments`)
    return data
  }

  // === ADMIN ENDPOINTS ===

  // Mettre à jour un rapport de bug (admin)
  async updateBugReport(id: number, updates: {
    status?: BugReport['status']
    priority?: BugReport['priority']
    assigned_to?: number
    category?: string
  }): Promise<BugReport> {
    const { data } = await api.put(`/admin/bugs/${id}`, updates)
    return data
  }

  // Supprimer un rapport de bug (admin)
  async deleteBugReport(id: number): Promise<void> {
    await api.delete(`/admin/bugs/${id}`)
  }

  // Assigner un bug à un utilisateur (admin)
  async assignBug(id: number, userId: number): Promise<BugReport> {
    const { data } = await api.put(`/admin/bugs/${id}/assign`, { assigned_to: userId })
    return data
  }

  // Changer le statut d'un bug (admin)
  async updateStatus(id: number, status: BugReport['status']): Promise<BugReport> {
    const { data } = await api.put(`/admin/bugs/${id}/status`, { status })
    return data
  }

  // Changer la priorité d'un bug (admin)
  async updatePriority(id: number, priority: BugReport['priority']): Promise<BugReport> {
    const { data } = await api.put(`/admin/bugs/${id}/priority`, { priority })
    return data
  }

  // Récupérer tous les bugs avec filtres admin
  async getAllBugReports(params?: {
    status?: string
    category?: string
    priority?: string
    assigned_to?: number
    unassigned?: boolean
    date_from?: string
    date_to?: string
    search?: string
    page?: number
    per_page?: number
    sort_by?: 'created_at' | 'updated_at' | 'priority' | 'status'
    sort_order?: 'asc' | 'desc'
  }): Promise<PaginatedResponse<BugReport>> {
    const { data } = await api.get('/admin/bugs', { params })
    return data
  }

  // Statistiques des bugs (admin)
  async getBugStats(params?: {
    date_from?: string
    date_to?: string
  }): Promise<{
    total_bugs: number
    open_bugs: number
    in_progress_bugs: number
    resolved_bugs: number
    closed_bugs: number
    bugs_by_priority: Array<{
      priority: string
      count: number
    }>
    bugs_by_category: Array<{
      category: string
      count: number
    }>
    bugs_by_status: Array<{
      status: string
      count: number
    }>
    assigned_bugs: Array<{
      assignee: User
      count: number
    }>
    resolution_time: {
      average_days: number
      median_days: number
    }
    monthly_reports: Array<{
      month: string
      count: number
    }>
  }> {
    const { data } = await api.get('/admin/bugs/stats', { params })
    return data
  }

  // Récupérer les utilisateurs pouvant être assignés (admin)
  async getAssignableUsers(): Promise<User[]> {
    const { data } = await api.get('/admin/bugs/assignable-users')
    return data
  }

  // Actions en lot (admin)
  async bulkUpdateBugs(params: {
    bug_ids: number[]
    updates: {
      status?: BugReport['status']
      priority?: BugReport['priority']
      assigned_to?: number
      category?: string
    }
  }): Promise<{ updated_count: number }> {
    const { data } = await api.put('/admin/bugs/bulk-update', params)
    return data
  }

  // Exporter les bugs (admin)
  async exportBugs(params: {
    format: 'csv' | 'json' | 'pdf'
    filters?: {
      status?: string
      category?: string
      priority?: string
      date_from?: string
      date_to?: string
    }
  }): Promise<{ download_url: string }> {
    const { data } = await api.post('/admin/bugs/export', params)
    return data
  }

  // === UTILITAIRES ===

  // Valider les données d'un rapport de bug
  validateBugReport(bugData: Partial<CreateBugReportData>): {
    isValid: boolean
    errors: string[]
  } {
    const errors: string[] = []
    
    if (!bugData.title || bugData.title.trim().length === 0) {
      errors.push('Le titre est requis')
    }
    
    if (bugData.title && bugData.title.length > 200) {
      errors.push('Le titre ne peut pas dépasser 200 caractères')
    }
    
    if (!bugData.description || bugData.description.trim().length === 0) {
      errors.push('La description est requise')
    }
    
    if (bugData.description && bugData.description.length < 10) {
      errors.push('La description doit contenir au moins 10 caractères')
    }
    
    if (!bugData.category || bugData.category.trim().length === 0) {
      errors.push('La catégorie est requise')
    }
    
    const validPriorities = ['low', 'medium', 'high', 'critical']
    if (bugData.priority && !validPriorities.includes(bugData.priority)) {
      errors.push('Priorité invalide')
    }
    
    return {
      isValid: errors.length === 0,
      errors
    }
  }

  // Récupérer la couleur de priorité
  getPriorityColor(priority: string): string {
    const colors: Record<string, string> = {
      'low': 'text-green-500 bg-green-500/10',
      'medium': 'text-yellow-500 bg-yellow-500/10',
      'high': 'text-orange-500 bg-orange-500/10',
      'critical': 'text-red-500 bg-red-500/10'
    }
    return colors[priority] || 'text-gray-500 bg-gray-500/10'
  }

  // Récupérer la couleur de statut
  getStatusColor(status: string): string {
    const colors: Record<string, string> = {
      'open': 'text-blue-500 bg-blue-500/10',
      'in_progress': 'text-yellow-500 bg-yellow-500/10',
      'resolved': 'text-green-500 bg-green-500/10',
      'closed': 'text-gray-500 bg-gray-500/10'
    }
    return colors[status] || 'text-gray-500 bg-gray-500/10'
  }

  // Récupérer le label de priorité
  getPriorityLabel(priority: string): string {
    const labels: Record<string, string> = {
      'low': 'Faible',
      'medium': 'Moyenne',
      'high': 'Élevée',
      'critical': 'Critique'
    }
    return labels[priority] || priority
  }

  // Récupérer le label de statut
  getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      'open': 'Ouvert',
      'in_progress': 'En cours',
      'resolved': 'Résolu',
      'closed': 'Fermé'
    }
    return labels[status] || status
  }

  // Calculer le temps depuis la création
  getTimeSinceCreation(createdAt: string): string {
    const now = new Date()
    const created = new Date(createdAt)
    const diffMs = now.getTime() - created.getTime()
    
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    const diffMinutes = Math.floor(diffMs / (1000 * 60))
    
    if (diffDays > 0) {
      return `Il y a ${diffDays} jour${diffDays > 1 ? 's' : ''}`
    } else if (diffHours > 0) {
      return `Il y a ${diffHours} heure${diffHours > 1 ? 's' : ''}`
    } else if (diffMinutes > 0) {
      return `Il y a ${diffMinutes} minute${diffMinutes > 1 ? 's' : ''}`
    } else {
      return 'À l\'instant'
    }
  }

  // Récupérer l'icône de priorité
  getPriorityIcon(priority: string): string {
    const icons: Record<string, string> = {
      'low': '🟢',
      'medium': '🟡',
      'high': '🟠',
      'critical': '🔴'
    }
    return icons[priority] || '⚪'
  }

  // Récupérer l'icône de statut
  getStatusIcon(status: string): string {
    const icons: Record<string, string> = {
      'open': '📝',
      'in_progress': '⚙️',
      'resolved': '✅',
      'closed': '📋'
    }
    return icons[status] || '❓'
  }

  // Suggérer une catégorie basée sur le titre/description
  suggestCategory(title: string, description: string): string {
    const text = (title + ' ' + description).toLowerCase()
    
    if (text.includes('login') || text.includes('connexion') || text.includes('auth')) {
      return 'Authentication'
    }
    if (text.includes('shop') || text.includes('boutique') || text.includes('achat')) {
      return 'Boutique'
    }
    if (text.includes('character') || text.includes('personnage') || text.includes('classe')) {
      return 'Personnages'
    }
    if (text.includes('guild') || text.includes('guilde')) {
      return 'Guildes'
    }
    if (text.includes('quest') || text.includes('quête')) {
      return 'Quêtes'
    }
    if (text.includes('item') || text.includes('objet') || text.includes('équipement')) {
      return 'Objets'
    }
    if (text.includes('ui') || text.includes('interface') || text.includes('affichage')) {
      return 'Interface'
    }
    
    return 'Général'
  }
}

export const bugService = new BugService()