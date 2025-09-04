import { api } from '../lib/api'
import type { NewsArticle, PaginatedResponse, CreateNewsData } from '../lib/api'

class NewsService {
  // Récupérer les articles de news
  async getNews(params?: {
    category?: string
    published?: boolean
    search?: string
    page?: number
    per_page?: number
    sort_by?: 'created_at' | 'published_at' | 'title'
    sort_order?: 'asc' | 'desc'
  }): Promise<PaginatedResponse<NewsArticle>> {
    const { data } = await api.get('/news', { params })
    return data
  }

  // Récupérer un article spécifique
  async getArticle(id: number): Promise<NewsArticle> {
    const { data } = await api.get(`/news/${id}`)
    return data
  }

  // Récupérer les catégories de news
  async getCategories(): Promise<string[]> {
    const { data } = await api.get('/news/categories')
    return data
  }

  // Récupérer les articles récents pour la page d'accueil
  async getRecentNews(limit: number = 3): Promise<NewsArticle[]> {
    const { data } = await api.get('/news/recent', { params: { limit } })
    return data
  }

  // Récupérer les articles populaires
  async getPopularNews(limit: number = 5): Promise<NewsArticle[]> {
    const { data } = await api.get('/news/popular', { params: { limit } })
    return data
  }

  // Rechercher dans les articles
  async searchNews(query: string, params?: {
    category?: string
    page?: number
    per_page?: number
  }): Promise<PaginatedResponse<NewsArticle>> {
    const { data } = await api.get('/news/search', { 
      params: { q: query, ...params } 
    })
    return data
  }

  // === ADMIN ENDPOINTS ===

  // Créer un nouvel article (admin)
  async createArticle(articleData: CreateNewsData): Promise<NewsArticle> {
    const { data } = await api.post('/admin/news', articleData)
    return data
  }

  // Mettre à jour un article (admin)
  async updateArticle(id: number, articleData: Partial<CreateNewsData>): Promise<NewsArticle> {
    const { data } = await api.put(`/admin/news/${id}`, articleData)
    return data
  }

  // Supprimer un article (admin)
  async deleteArticle(id: number): Promise<void> {
    await api.delete(`/admin/news/${id}`)
  }

  // Publier/dépublier un article (admin)
  async togglePublished(id: number, published: boolean): Promise<NewsArticle> {
    const { data } = await api.put(`/admin/news/${id}/publish`, { published })
    return data
  }

  // Récupérer tous les articles y compris non publiés (admin)
  async getAllArticles(params?: {
    category?: string
    published?: boolean
    author_id?: number
    search?: string
    page?: number
    per_page?: number
    sort_by?: 'created_at' | 'published_at' | 'title'
    sort_order?: 'asc' | 'desc'
  }): Promise<PaginatedResponse<NewsArticle>> {
    const { data } = await api.get('/admin/news', { params })
    return data
  }

  // Dupliquer un article (admin)
  async duplicateArticle(id: number): Promise<NewsArticle> {
    const { data } = await api.post(`/admin/news/${id}/duplicate`)
    return data
  }

  // Planifier la publication d'un article (admin)
  async schedulePublication(id: number, publishedAt: string): Promise<NewsArticle> {
    const { data } = await api.put(`/admin/news/${id}/schedule`, { 
      published_at: publishedAt 
    })
    return data
  }

  // Statistiques des articles (admin)
  async getNewsStats(params?: {
    date_from?: string
    date_to?: string
  }): Promise<{
    total_articles: number
    published_articles: number
    draft_articles: number
    articles_by_category: Array<{
      category: string
      count: number
    }>
    articles_by_author: Array<{
      author: {
        id: number
        username: string
      }
      count: number
    }>
    monthly_publications: Array<{
      month: string
      count: number
    }>
  }> {
    const { data } = await api.get('/admin/news/stats', { params })
    return data
  }

  // === UTILITAIRES ===

  // Extraire un extrait automatiquement du contenu
  generateExcerpt(content: string, maxLength: number = 200): string {
    // Supprimer les balises HTML
    const textContent = content.replace(/<[^>]*>/g, '')
    
    if (textContent.length <= maxLength) {
      return textContent
    }
    
    // Couper au dernier espace avant la limite
    const truncated = textContent.substring(0, maxLength)
    const lastSpace = truncated.lastIndexOf(' ')
    
    return lastSpace > 0 
      ? truncated.substring(0, lastSpace) + '...'
      : truncated + '...'
  }

  // Valider les données d'un article
  validateArticle(articleData: Partial<CreateNewsData>): {
    isValid: boolean
    errors: string[]
  } {
    const errors: string[] = []
    
    if (!articleData.title || articleData.title.trim().length === 0) {
      errors.push('Le titre est requis')
    }
    
    if (articleData.title && articleData.title.length > 200) {
      errors.push('Le titre ne peut pas dépasser 200 caractères')
    }
    
    if (!articleData.content || articleData.content.trim().length === 0) {
      errors.push('Le contenu est requis')
    }
    
    if (!articleData.category || articleData.category.trim().length === 0) {
      errors.push('La catégorie est requise')
    }
    
    if (articleData.image_url && !this.isValidUrl(articleData.image_url)) {
      errors.push('L\'URL de l\'image n\'est pas valide')
    }
    
    return {
      isValid: errors.length === 0,
      errors
    }
  }

  // Vérifier si une URL est valide
  private isValidUrl(url: string): boolean {
    try {
      new URL(url)
      return true
    } catch {
      return false
    }
  }

  // Formater la date de publication
  formatPublishedDate(article: NewsArticle): string {
    const date = article.published_at || article.created_at
    return new Date(date).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // Calculer le temps de lecture estimé
  calculateReadingTime(content: string): number {
    const wordsPerMinute = 200
    const textContent = content.replace(/<[^>]*>/g, '')
    const wordCount = textContent.split(/\s+/).length
    return Math.ceil(wordCount / wordsPerMinute)
  }

  // Récupérer les articles liés
  async getRelatedArticles(id: number, limit: number = 3): Promise<NewsArticle[]> {
    const { data } = await api.get(`/news/${id}/related`, { params: { limit } })
    return data
  }

  // Marquer un article comme lu (pour les statistiques)
  async markAsRead(id: number): Promise<void> {
    await api.post(`/news/${id}/read`)
  }
}

export const newsService = new NewsService()