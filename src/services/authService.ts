import { api, authApi } from '../lib/api'
import { env } from '../lib/env'
import type { 
  User, 
  AuthResponse, 
  LoginCredentials, 
  RegisterCredentials, 
  UpdateProfileData 
} from '../lib/api'

class AuthService {
  // Connexion avec email/password
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const { data } = await api.post('/auth/login', credentials)
    this.setToken(data.token)
    return data
  }

  // Inscription
  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    const { data } = await api.post('/auth/register', credentials)
    this.setToken(data.token)
    return data
  }

  // Déconnexion
  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout')
    } finally {
      this.removeToken()
    }
  }

  // Récupérer l'utilisateur actuel
  async getCurrentUser(): Promise<User> {
    const { data } = await api.get('/user')
    return data
  }

  // Mettre à jour le profil
  async updateProfile(profileData: UpdateProfileData): Promise<User> {
    const { data } = await api.put('/auth/profile', profileData)
    return data
  }

  // Actualiser le token
  async refreshToken(): Promise<string> {
    const { data } = await api.post('/auth/refresh')
    this.setToken(data.token)
    return data.token
  }

  // Connexion Google OAuth
  redirectToGoogle(): void {
    window.location.href = `${env.BASE_URL || 'http://localhost:8000'}/api/auth/google`
  }

  // Connexion Discord OAuth
  redirectToDiscord(): void {
    window.location.href = `${env.BASE_URL || 'http://localhost:8000'}/api/auth/discord`
  }

  // Vérifier l'état de l'authentification depuis l'URL (callback OAuth)
  handleAuthCallback(): { token?: string; error?: string } {
    const urlParams = new URLSearchParams(window.location.search)
    const token = urlParams.get('token')
    const error = urlParams.get('error')
    
    if (token) {
      this.setToken(token)
      // Nettoyer l'URL
      window.history.replaceState({}, document.title, window.location.pathname)
      return { token }
    }
    
    if (error) {
      return { error }
    }
    
    return {}
  }

  // Gestion du token
  private setToken(token: string): void {
    localStorage.setItem('auth_token', token)
  }

  private removeToken(): void {
    localStorage.removeItem('auth_token')
  }

  getToken(): string | null {
    return localStorage.getItem('auth_token')
  }

  isAuthenticated(): boolean {
    return !!this.getToken()
  }

  // Vérifier si l'utilisateur est admin
  async isAdmin(): Promise<boolean> {
    try {
      const user = await this.getCurrentUser()
      return user.is_admin || false
    } catch {
      return false
    }
  }

  // Demander la réinitialisation du mot de passe
  async requestPasswordReset(email: string): Promise<void> {
    await api.post('/auth/password/email', { email })
  }

  // Réinitialiser le mot de passe
  async resetPassword(data: {
    email: string
    password: string
    password_confirmation: string
    token: string
  }): Promise<void> {
    await api.post('/auth/password/reset', data)
  }

  // Vérifier l'email
  async verifyEmail(token: string): Promise<void> {
    await api.post('/auth/email/verify', { token })
  }

  // Renvoyer l'email de vérification
  async resendVerificationEmail(): Promise<void> {
    await api.post('/auth/email/resend')
  }
}

export const authService = new AuthService()