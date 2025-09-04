import { useState, useEffect, createContext, useContext, ReactNode } from 'react'
import { authService } from '../services/authService'
import type { User } from '../lib/api'
import { toast } from 'sonner'

interface AuthContextType {
  user: User | null
  loading: boolean
  isAuthenticated: boolean
  isAdmin: boolean
  
  // Actions d'authentification
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string, passwordConfirmation: string, referralCode?: string) => Promise<void>
  logout: () => Promise<void>
  updateProfile: (data: { username?: string; email?: string; avatar_url?: string }) => Promise<void>
  
  // OAuth
  signInWithGoogle: () => void
  signInWithDiscord: () => void
  
  // Utilitaires
  refreshUser: () => Promise<void>
  checkAuthStatus: () => Promise<boolean>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  // Initialiser l'authentification au démarrage
  useEffect(() => {
    initializeAuth()
  }, [])

  // Gérer le callback OAuth
  useEffect(() => {
    const handleOAuthCallback = () => {
      const result = authService.handleAuthCallback()
      
      if (result.token) {
        toast.success('Connexion réussie!')
        refreshUser()
      } else if (result.error) {
        toast.error('Erreur lors de la connexion')
      }
    }

    // Vérifier si on est sur une page de callback OAuth
    if (window.location.search.includes('token=') || window.location.search.includes('error=')) {
      handleOAuthCallback()
    }
  }, [])

  const initializeAuth = async () => {
    try {
      if (authService.isAuthenticated()) {
        const userData = await authService.getCurrentUser()
        setUser(userData)
        setIsAdmin(userData.is_admin || false)
      }
    } catch (error) {
      console.error('Erreur lors de l\'initialisation de l\'authentification:', error)
      // Token probablement expiré
      await logout()
    } finally {
      setLoading(false)
    }
  }

  const login = async (email: string, password: string) => {
    try {
      const { user: userData } = await authService.login({ email, password })
      setUser(userData)
      setIsAdmin(userData.is_admin || false)
      toast.success(`Bienvenue ${userData.name}!`)
    } catch (error: any) {
      const message = error.response?.data?.message || 'Erreur lors de la connexion'
      toast.error(message)
      throw error
    }
  }

  const register = async (name: string, email: string, password: string, passwordConfirmation: string, referralCode?: string) => {
    try {
      const { user: userData } = await authService.register({
        name,
        email,
        password,
        password_confirmation: passwordConfirmation,
        referral_code: referralCode
      })
      setUser(userData)
      setIsAdmin(userData.is_admin || false)
      toast.success(`Bienvenue sur Blackwars52, ${userData.name}!`)
    } catch (error: any) {
      const message = error.response?.data?.message || 'Erreur lors de l\'inscription'
      toast.error(message)
      throw error
    }
  }

  const logout = async () => {
    try {
      await authService.logout()
      toast.success('Déconnexion réussie')
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error)
    } finally {
      setUser(null)
      setIsAdmin(false)
    }
  }

  const updateProfile = async (data: { username?: string; email?: string; avatar_url?: string }) => {
    try {
      const updatedUser = await authService.updateProfile(data)
      setUser(updatedUser)
      toast.success('Profil mis à jour avec succès')
    } catch (error: any) {
      const message = error.response?.data?.message || 'Erreur lors de la mise à jour du profil'
      toast.error(message)
      throw error
    }
  }

  const signInWithGoogle = () => {
    authService.redirectToGoogle()
  }

  const signInWithDiscord = () => {
    authService.redirectToDiscord()
  }

  const refreshUser = async () => {
    try {
      if (authService.isAuthenticated()) {
        const userData = await authService.getCurrentUser()
        setUser(userData)
        setIsAdmin(userData.is_admin || false)
      }
    } catch (error) {
      console.error('Erreur lors du rafraîchissement de l\'utilisateur:', error)
      await logout()
    }
  }

  const checkAuthStatus = async (): Promise<boolean> => {
    try {
      if (!authService.isAuthenticated()) {
        return false
      }
      
      const userData = await authService.getCurrentUser()
      setUser(userData)
      setIsAdmin(userData.is_admin || false)
      return true
    } catch (error) {
      await logout()
      return false
    }
  }

  const value: AuthContextType = {
    user,
    loading,
    isAuthenticated: !!user,
    isAdmin,
    login,
    register,
    logout,
    updateProfile,
    signInWithGoogle,
    signInWithDiscord,
    refreshUser,
    checkAuthStatus
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

// Hook pour protéger les routes admin
export function useRequireAdmin() {
  const { isAdmin, loading } = useAuth()
  
  useEffect(() => {
    if (!loading && !isAdmin) {
      toast.error('Accès non autorisé')
      // Rediriger vers l'accueil ou la page de connexion
      window.location.href = '/'
    }
  }, [isAdmin, loading])
  
  return { isAdmin, loading }
}

// Hook pour protéger les routes authentifiées
export function useRequireAuth() {
  const { isAuthenticated, loading } = useAuth()
  
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      toast.error('Vous devez être connecté pour accéder à cette page')
      // Rediriger vers la page de connexion
      window.location.href = '/auth'
    }
  }, [isAuthenticated, loading])
  
  return { isAuthenticated, loading }
}