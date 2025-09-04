import { api } from '../lib/api'
import type { WarcoinTransaction, User } from '../lib/api'

class WarcoinService {
  // Récupérer le solde de Warcoins de l'utilisateur
  async getBalance(): Promise<{ balance: number; user: User }> {
    const { data } = await api.get('/warcoins/balance')
    return data
  }

  // Récupérer l'historique des transactions
  async getTransactions(params?: {
    type?: string
    date_from?: string
    date_to?: string
    page?: number
    per_page?: number
  }): Promise<{
    data: WarcoinTransaction[]
    current_page: number
    last_page: number
    total: number
  }> {
    const { data } = await api.get('/warcoins/transactions', { params })
    return data
  }

  // Récupérer une transaction spécifique
  async getTransaction(id: number): Promise<WarcoinTransaction> {
    const { data } = await api.get(`/warcoins/transactions/${id}`)
    return data
  }

  // Récupérer les méthodes d'achat de Warcoins
  async getPurchaseOptions(): Promise<Array<{
    id: string
    name: string
    amount: number
    price_eur: number
    bonus_percentage?: number
    popular?: boolean
  }>> {
    const { data } = await api.get('/warcoins/purchase-options')
    return data
  }

  // Initier un achat de Warcoins
  async initiatePurchase(params: {
    package_id: string
    payment_method: 'stripe' | 'paypal'
    success_url?: string
    cancel_url?: string
  }): Promise<{
    payment_url: string
    session_id: string
  }> {
    const { data } = await api.post('/warcoins/purchase', params)
    return data
  }

  // Vérifier le statut d'un paiement
  async checkPaymentStatus(sessionId: string): Promise<{
    status: 'pending' | 'completed' | 'failed' | 'cancelled'
    warcoins_added?: number
    transaction_id?: number
  }> {
    const { data } = await api.get(`/warcoins/payment-status/${sessionId}`)
    return data
  }

  // === ADMIN ENDPOINTS ===

  // Ajouter des Warcoins à un utilisateur (admin)
  async addWarcoins(params: {
    user_id: number
    amount: number
    description: string
  }): Promise<{
    transaction: WarcoinTransaction
    new_balance: number
  }> {
    const { data } = await api.post('/admin/warcoins/add', params)
    return data
  }

  // Retirer des Warcoins à un utilisateur (admin)
  async removeWarcoins(params: {
    user_id: number
    amount: number
    description: string
  }): Promise<{
    transaction: WarcoinTransaction
    new_balance: number
  }> {
    const { data } = await api.post('/admin/warcoins/remove', params)
    return data
  }

  // Récupérer toutes les transactions (admin)
  async getAllTransactions(params?: {
    user_id?: number
    type?: string
    date_from?: string
    date_to?: string
    page?: number
    per_page?: number
  }): Promise<{
    data: WarcoinTransaction[]
    current_page: number
    last_page: number
    total: number
  }> {
    const { data } = await api.get('/admin/warcoins/transactions', { params })
    return data
  }

  // Statistiques des Warcoins (admin)
  async getWarcoinStats(params?: {
    date_from?: string
    date_to?: string
  }): Promise<{
    total_warcoins_in_circulation: number
    total_transactions: number
    total_purchases: number
    total_spent: number
    daily_transactions: Array<{
      date: string
      total_amount: number
      transaction_count: number
    }>
    transaction_types: Array<{
      type: string
      count: number
      total_amount: number
    }>
    top_spenders: Array<{
      user: User
      total_spent: number
    }>
    revenue_by_package: Array<{
      package_name: string
      sales_count: number
      total_revenue: number
    }>
  }> {
    const { data } = await api.get('/admin/warcoins/stats', { params })
    return data
  }

  // Générer un rapport financier (admin)
  async generateFinancialReport(params: {
    date_from: string
    date_to: string
    format: 'json' | 'csv' | 'pdf'
  }): Promise<{
    report_url?: string
    report_data?: any
  }> {
    const { data } = await api.post('/admin/warcoins/report', params)
    return data
  }

  // === RÉCOMPENSES ET BONUS ===

  // Réclamer une récompense de vote
  async claimVoteReward(voteId: number): Promise<{
    warcoins_earned: number
    transaction: WarcoinTransaction
    new_balance: number
  }> {
    const { data } = await api.post(`/warcoins/vote-reward/${voteId}`)
    return data
  }

  // Réclamer un bonus de parrainage
  async claimReferralBonus(referralId: number): Promise<{
    warcoins_earned: number
    transaction: WarcoinTransaction
    new_balance: number
  }> {
    const { data } = await api.post(`/warcoins/referral-bonus/${referralId}`)
    return data
  }

  // Récupérer les récompenses disponibles
  async getAvailableRewards(): Promise<{
    daily_bonus: {
      available: boolean
      amount: number
      next_available: string
    }
    vote_rewards: Array<{
      id: number
      site_name: string
      reward_amount: number
      can_vote: boolean
      next_vote_time?: string
    }>
    referral_bonuses: Array<{
      id: number
      referred_user: string
      bonus_amount: number
      can_claim: boolean
    }>
  }> {
    const { data } = await api.get('/warcoins/rewards')
    return data
  }

  // Réclamer le bonus quotidien
  async claimDailyBonus(): Promise<{
    warcoins_earned: number
    transaction: WarcoinTransaction
    new_balance: number
    next_bonus_time: string
  }> {
    const { data } = await api.post('/warcoins/daily-bonus')
    return data
  }

  // === UTILITAIRES ===

  // Formater un montant de Warcoins
  formatWarcoins(amount: number): string {
    return `${amount.toLocaleString()} Warcoins`
  }

  // Calculer le bonus pour un achat
  calculateBonus(baseAmount: number, bonusPercentage: number): number {
    return Math.floor(baseAmount * (bonusPercentage / 100))
  }

  // Vérifier si un utilisateur peut effectuer une transaction
  canAffordTransaction(userBalance: number, amount: number): boolean {
    return userBalance >= amount
  }

  // Récupérer le type de transaction en français
  getTransactionTypeLabel(type: string): string {
    const labels: Record<string, string> = {
      'purchase': 'Achat boutique',
      'reward': 'Récompense',
      'admin_add': 'Ajout administrateur',
      'admin_remove': 'Retrait administrateur',
      'vote_reward': 'Récompense de vote',
      'referral_bonus': 'Bonus parrainage',
      'daily_bonus': 'Bonus quotidien',
      'refund': 'Remboursement'
    }
    return labels[type] || type
  }

  // Récupérer la couleur pour un type de transaction
  getTransactionColor(type: string): string {
    const colors: Record<string, string> = {
      'purchase': 'text-red-500',
      'reward': 'text-green-500',
      'admin_add': 'text-blue-500',
      'admin_remove': 'text-red-500',
      'vote_reward': 'text-purple-500',
      'referral_bonus': 'text-yellow-500',
      'daily_bonus': 'text-green-400',
      'refund': 'text-blue-500'
    }
    return colors[type] || 'text-gray-500'
  }

  // Calculer les statistiques personnelles
  calculatePersonalStats(transactions: WarcoinTransaction[]): {
    total_earned: number
    total_spent: number
    favorite_purchase_type: string
    average_transaction: number
  } {
    const earned = transactions
      .filter(t => t.amount > 0)
      .reduce((sum, t) => sum + t.amount, 0)
    
    const spent = transactions
      .filter(t => t.amount < 0)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0)
    
    const purchaseTypes = transactions
      .filter(t => t.amount < 0)
      .reduce((acc, t) => {
        acc[t.type] = (acc[t.type] || 0) + 1
        return acc
      }, {} as Record<string, number>)
    
    const favoritePurchaseType = Object.entries(purchaseTypes)
      .sort(([,a], [,b]) => b - a)[0]?.[0] || 'Aucun'
    
    const averageTransaction = transactions.length > 0
      ? Math.abs(transactions.reduce((sum, t) => sum + t.amount, 0)) / transactions.length
      : 0
    
    return {
      total_earned: earned,
      total_spent: spent,
      favorite_purchase_type: this.getTransactionTypeLabel(favoritePurchaseType),
      average_transaction: averageTransaction
    }
  }
}

export const warcoinService = new WarcoinService()