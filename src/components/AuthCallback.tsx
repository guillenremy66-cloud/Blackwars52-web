import { useEffect } from 'react'
import { toast } from 'sonner'
import { authService } from '../services/authService'

interface AuthCallbackProps {
  onSuccess?: () => void
  onError?: () => void
}

export function AuthCallback({ onSuccess, onError }: AuthCallbackProps) {
  useEffect(() => {
    const handleCallback = () => {
      const result = authService.handleAuthCallback()
      
      if (result.token) {
        toast.success('Connexion réussie!')
        onSuccess?.()
      } else if (result.error) {
        let errorMessage = 'Erreur lors de la connexion'
        
        switch (result.error) {
          case 'google_auth_failed':
            errorMessage = 'Erreur lors de la connexion Google'
            break
          case 'discord_auth_failed':
            errorMessage = 'Erreur lors de la connexion Discord'
            break
          case 'access_denied':
            errorMessage = 'Accès refusé'
            break
          case 'invalid_request':
            errorMessage = 'Requête invalide'
            break
          default:
            errorMessage = 'Erreur lors de la connexion'
        }
        
        toast.error(errorMessage)
        onError?.()
      }
    }

    // Vérifier si on est sur une page de callback OAuth
    const urlParams = new URLSearchParams(window.location.search)
    if (urlParams.has('token') || urlParams.has('error')) {
      handleCallback()
    }
  }, [onSuccess, onError])

  return (
    <div className="min-h-screen flex items-center justify-center bg-blackwars-dark">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blackwars-gold"></div>
        <p className="mt-4 text-white">Connexion en cours...</p>
      </div>
    </div>
  )
}