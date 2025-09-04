import { api } from '../lib/api'
import type { 
  ShopItem, 
  Order, 
  PaginatedResponse, 
  CreateShopItemData, 
  PurchaseItemData 
} from '../lib/api'

class ShopService {
  // Récupérer les articles de la boutique
  async getItems(params?: {
    category?: string
    search?: string
    page?: number
    per_page?: number
    sort_by?: 'name' | 'price' | 'created_at'
    sort_order?: 'asc' | 'desc'
  }): Promise<PaginatedResponse<ShopItem>> {
    const { data } = await api.get('/shop/items', { params })
    return data
  }

  // Récupérer un article spécifique
  async getItem(id: number): Promise<ShopItem> {
    const { data } = await api.get(`/shop/items/${id}`)
    return data
  }

  // Récupérer les catégories disponibles
  async getCategories(): Promise<string[]> {
    const { data } = await api.get('/shop/categories')
    return data
  }

  // Acheter un article
  async purchaseItem(purchaseData: PurchaseItemData): Promise<{
    order: Order
    remaining_warcoins: number
    message: string
  }> {
    const { data } = await api.post('/shop/purchase', purchaseData)
    return data
  }

  // Récupérer les commandes de l'utilisateur
  async getUserOrders(params?: {
    status?: string
    page?: number
    per_page?: number
  }): Promise<PaginatedResponse<Order>> {
    const { data } = await api.get('/shop/orders', { params })
    return data
  }

  // Récupérer une commande spécifique
  async getOrder(id: number): Promise<Order> {
    const { data } = await api.get(`/shop/orders/${id}`)
    return data
  }

  // === ADMIN ENDPOINTS ===

  // Créer un nouvel article (admin)
  async createItem(itemData: CreateShopItemData): Promise<ShopItem> {
    const { data } = await api.post('/admin/shop/items', itemData)
    return data
  }

  // Mettre à jour un article (admin)
  async updateItem(id: number, itemData: Partial<CreateShopItemData>): Promise<ShopItem> {
    const { data } = await api.put(`/admin/shop/items/${id}`, itemData)
    return data
  }

  // Supprimer un article (admin)
  async deleteItem(id: number): Promise<void> {
    await api.delete(`/admin/shop/items/${id}`)
  }

  // Récupérer toutes les commandes (admin)
  async getAllOrders(params?: {
    status?: string
    user_id?: number
    date_from?: string
    date_to?: string
    page?: number
    per_page?: number
  }): Promise<PaginatedResponse<Order>> {
    const { data } = await api.get('/admin/shop/orders', { params })
    return data
  }

  // Mettre à jour le statut d'une commande (admin)
  async updateOrderStatus(id: number, status: Order['status']): Promise<Order> {
    const { data } = await api.put(`/admin/shop/orders/${id}/status`, { status })
    return data
  }

  // Rembourser une commande (admin)
  async refundOrder(id: number): Promise<Order> {
    const { data } = await api.post(`/admin/shop/orders/${id}/refund`)
    return data
  }

  // Statistiques de la boutique (admin)
  async getShopStats(params?: {
    date_from?: string
    date_to?: string
  }): Promise<{
    total_revenue: number
    total_orders: number
    top_selling_items: Array<{
      item: ShopItem
      sales_count: number
      total_revenue: number
    }>
    revenue_by_category: Array<{
      category: string
      revenue: number
      count: number
    }>
    daily_sales: Array<{
      date: string
      revenue: number
      orders: number
    }>
  }> {
    const { data } = await api.get('/admin/shop/stats', { params })
    return data
  }

  // Gérer le stock d'un article (admin)
  async updateStock(id: number, in_stock: boolean): Promise<ShopItem> {
    const { data } = await api.put(`/admin/shop/items/${id}/stock`, { in_stock })
    return data
  }

  // Appliquer une promotion (admin)
  async applyPromotion(params: {
    item_ids?: number[]
    category?: string
    discount_percentage: number
    start_date: string
    end_date: string
    name: string
  }): Promise<void> {
    await api.post('/admin/shop/promotions', params)
  }

  // === UTILITAIRES ===

  // Vérifier la disponibilité d'un article
  async checkItemAvailability(id: number): Promise<{
    available: boolean
    stock_count?: number
    reason?: string
  }> {
    const { data } = await api.get(`/shop/items/${id}/availability`)
    return data
  }

  // Calculer le prix total avec les taxes/frais
  calculateTotalPrice(item: ShopItem, quantity: number = 1): number {
    // Pour l'instant, simple multiplication
    // Peut être étendu pour inclure des taxes, remises, etc.
    return item.price * quantity
  }

  // Vérifier si l'utilisateur peut acheter un article
  async canPurchaseItem(itemId: number, quantity: number, userWarcoins: number): Promise<{
    can_purchase: boolean
    required_warcoins: number
    missing_warcoins?: number
    reason?: string
  }> {
    try {
      const item = await this.getItem(itemId)
      const totalPrice = this.calculateTotalPrice(item, quantity)
      
      if (!item.in_stock) {
        return {
          can_purchase: false,
          required_warcoins: totalPrice,
          reason: 'Article en rupture de stock'
        }
      }
      
      if (userWarcoins < totalPrice) {
        return {
          can_purchase: false,
          required_warcoins: totalPrice,
          missing_warcoins: totalPrice - userWarcoins,
          reason: 'Warcoins insuffisants'
        }
      }
      
      return {
        can_purchase: true,
        required_warcoins: totalPrice
      }
    } catch (error) {
      return {
        can_purchase: false,
        required_warcoins: 0,
        reason: 'Erreur lors de la vérification'
      }
    }
  }

  // Récupérer les articles recommandés
  async getRecommendedItems(userId?: number): Promise<ShopItem[]> {
    const params = userId ? { user_id: userId } : {}
    const { data } = await api.get('/shop/recommended', { params })
    return data
  }

  // Récupérer les articles récemment ajoutés
  async getNewItems(limit: number = 6): Promise<ShopItem[]> {
    const { data } = await api.get('/shop/new', { params: { limit } })
    return data
  }

  // Récupérer les articles populaires
  async getPopularItems(limit: number = 6): Promise<ShopItem[]> {
    const { data } = await api.get('/shop/popular', { params: { limit } })
    return data
  }
}

export const shopService = new ShopService()