import { api } from '../lib/api'
import type { ServerStats } from '../lib/api'

class ServerService {
  // Récupérer les statistiques du serveur
  async getServerStats(): Promise<ServerStats> {
    const { data } = await api.get('/server/stats')
    return data
  }

  // Récupérer le statut détaillé du serveur
  async getServerStatus(): Promise<{
    auth_server: {
      status: 'online' | 'offline' | 'maintenance'
      response_time: number
      players_online: number
    }
    world_server: {
      status: 'online' | 'offline' | 'maintenance'
      response_time: number
      uptime: string
    }
    database: {
      status: 'online' | 'offline'
      response_time: number
    }
    website: {
      status: 'online' | 'offline'
      response_time: number
    }
  }> {
    const { data } = await api.get('/server/status')
    return data
  }

  // Récupérer les joueurs en ligne
  async getOnlinePlayers(): Promise<Array<{
    name: string
    level: number
    class: string
    race: string
    zone: string
    guild?: string
  }>> {
    const { data } = await api.get('/server/players')
    return data
  }

  // Récupérer les dernières nouvelles du serveur
  async getServerNews(): Promise<Array<{
    id: number
    title: string
    message: string
    type: 'info' | 'warning' | 'maintenance' | 'event'
    created_at: string
  }>> {
    const { data } = await api.get('/server/news')
    return data
  }

  // Récupérer les événements en cours
  async getCurrentEvents(): Promise<Array<{
    id: number
    name: string
    description: string
    start_date: string
    end_date: string
    type: 'double_xp' | 'holiday' | 'pvp' | 'raid'
    active: boolean
  }>> {
    const { data } = await api.get('/server/events')
    return data
  }

  // === ADMIN ENDPOINTS ===

  // Envoyer un message global (admin)
  async sendGlobalMessage(message: string, type: 'info' | 'warning' | 'announcement' = 'info'): Promise<void> {
    await api.post('/admin/server/global-message', { message, type })
  }

  // Redémarrer le serveur (admin)
  async restartServer(delay_minutes: number = 5): Promise<{
    restart_scheduled: boolean
    restart_time: string
  }> {
    const { data } = await api.post('/admin/server/restart', { delay_minutes })
    return data
  }

  // Activer/désactiver la maintenance (admin)
  async toggleMaintenance(enabled: boolean, message?: string): Promise<{
    maintenance_enabled: boolean
    message?: string
  }> {
    const { data } = await api.post('/admin/server/maintenance', { enabled, message })
    return data
  }

  // Récupérer les logs du serveur (admin)
  async getServerLogs(params?: {
    level?: 'error' | 'warning' | 'info' | 'debug'
    date_from?: string
    date_to?: string
    limit?: number
  }): Promise<Array<{
    id: number
    level: string
    message: string
    context?: any
    created_at: string
  }>> {
    const { data } = await api.get('/admin/server/logs', { params })
    return data
  }

  // Récupérer les métriques de performance (admin)
  async getPerformanceMetrics(params?: {
    date_from?: string
    date_to?: string
    interval?: 'hour' | 'day' | 'week'
  }): Promise<{
    cpu_usage: Array<{ timestamp: string; value: number }>
    memory_usage: Array<{ timestamp: string; value: number }>
    network_io: Array<{ timestamp: string; in: number; out: number }>
    database_connections: Array<{ timestamp: string; value: number }>
    response_times: Array<{ timestamp: string; value: number }>
  }> {
    const { data } = await api.get('/admin/server/metrics', { params })
    return data
  }

  // Créer un événement serveur (admin)
  async createEvent(eventData: {
    name: string
    description: string
    start_date: string
    end_date: string
    type: 'double_xp' | 'holiday' | 'pvp' | 'raid'
    config?: any
  }): Promise<{
    id: number
    name: string
    description: string
    start_date: string
    end_date: string
    type: string
    active: boolean
  }> {
    const { data } = await api.post('/admin/server/events', eventData)
    return data
  }

  // Mettre à jour un événement (admin)
  async updateEvent(id: number, updates: {
    name?: string
    description?: string
    start_date?: string
    end_date?: string
    active?: boolean
  }): Promise<void> {
    await api.put(`/admin/server/events/${id}`, updates)
  }

  // Supprimer un événement (admin)
  async deleteEvent(id: number): Promise<void> {
    await api.delete(`/admin/server/events/${id}`)
  }

  // Configuration du serveur (admin)
  async getServerConfig(): Promise<{
    max_players: number
    rates: {
      xp: number
      honor: number
      drop: number
      reputation: number
    }
    features: {
      cross_faction: boolean
      instant_max_level: boolean
      custom_content: boolean
    }
  }> {
    const { data } = await api.get('/admin/server/config')
    return data
  }

  // Mettre à jour la configuration (admin)
  async updateServerConfig(config: {
    max_players?: number
    rates?: {
      xp?: number
      honor?: number
      drop?: number
      reputation?: number
    }
    features?: {
      cross_faction?: boolean
      instant_max_level?: boolean
      custom_content?: boolean
    }
  }): Promise<void> {
    await api.put('/admin/server/config', config)
  }

  // === UTILITAIRES ===

  // Formater l'uptime
  formatUptime(uptimeString: string): string {
    try {
      const seconds = parseInt(uptimeString)
      const days = Math.floor(seconds / 86400)
      const hours = Math.floor((seconds % 86400) / 3600)
      const minutes = Math.floor((seconds % 3600) / 60)
      
      if (days > 0) {
        return `${days}j ${hours}h ${minutes}m`
      } else if (hours > 0) {
        return `${hours}h ${minutes}m`
      } else {
        return `${minutes}m`
      }
    } catch {
      return uptimeString
    }
  }

  // Récupérer la couleur du statut
  getStatusColor(status: string): string {
    const colors: Record<string, string> = {
      'online': 'text-green-500',
      'offline': 'text-red-500',
      'maintenance': 'text-yellow-500'
    }
    return colors[status] || 'text-gray-500'
  }

  // Récupérer l'icône du statut
  getStatusIcon(status: string): string {
    const icons: Record<string, string> = {
      'online': '🟢',
      'offline': '🔴',
      'maintenance': '🟡'
    }
    return icons[status] || '⚪'
  }

  // Formater la latence
  formatLatency(responseTime: number): string {
    if (responseTime < 100) {
      return `${responseTime}ms`
    } else if (responseTime < 1000) {
      return `${responseTime}ms`
    } else {
      return `${(responseTime / 1000).toFixed(1)}s`
    }
  }

  // Récupérer la couleur de la latence
  getLatencyColor(responseTime: number): string {
    if (responseTime < 100) {
      return 'text-green-500'
    } else if (responseTime < 300) {
      return 'text-yellow-500'
    } else {
      return 'text-red-500'
    }
  }

  // Calculer le pourcentage de joueurs en ligne
  calculatePlayerPercentage(online: number, max: number): number {
    return max > 0 ? Math.round((online / max) * 100) : 0
  }

  // Récupérer la couleur de charge du serveur
  getServerLoadColor(percentage: number): string {
    if (percentage < 70) {
      return 'text-green-500'
    } else if (percentage < 90) {
      return 'text-yellow-500'
    } else {
      return 'text-red-500'
    }
  }

  // Formater les métriques de performance
  formatMetricValue(value: number, type: 'cpu' | 'memory' | 'network' | 'time'): string {
    switch (type) {
      case 'cpu':
        return `${value.toFixed(1)}%`
      case 'memory':
        return `${(value / 1024 / 1024).toFixed(1)} MB`
      case 'network':
        return `${(value / 1024).toFixed(1)} KB/s`
      case 'time':
        return `${value.toFixed(0)}ms`
      default:
        return value.toString()
    }
  }

  // Vérifier si le serveur est en bonne santé
  isServerHealthy(stats: ServerStats): boolean {
    return stats.server_status === 'online' && 
           stats.online_players >= 0 &&
           stats.uptime !== '0'
  }

  // Récupérer le niveau de charge du serveur
  getServerLoadLevel(onlinePlayers: number, maxPlayers: number): 'low' | 'medium' | 'high' | 'full' {
    const percentage = this.calculatePlayerPercentage(onlinePlayers, maxPlayers)
    
    if (percentage >= 100) return 'full'
    if (percentage >= 80) return 'high'
    if (percentage >= 50) return 'medium'
    return 'low'
  }

  // Récupérer les recommandations serveur
  getServerRecommendations(stats: ServerStats): string[] {
    const recommendations: string[] = []
    
    if (stats.server_status === 'offline') {
      recommendations.push('Serveur hors ligne - Vérifier la connectivité')
    }
    
    const playerPercentage = this.calculatePlayerPercentage(
      stats.online_players, 
      stats.max_players
    )
    
    if (playerPercentage > 90) {
      recommendations.push('Serveur très chargé - Considérer augmenter la capacité')
    }
    
    if (stats.uptime === '0') {
      recommendations.push('Serveur récemment redémarré')
    }
    
    return recommendations
  }
}

export const serverService = new ServerService()