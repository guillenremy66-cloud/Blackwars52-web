// Configuration centralisée des variables d'environnement
// avec fallbacks sécurisés pour le développement

interface EnvConfig {
  API_URL: string
  BASE_URL: string
  SITE_NAME: string
  SITE_DESCRIPTION: string
  VERSION: string
  WOW_SERVER_HOST: string
  GOOGLE_CLIENT_ID?: string
  DISCORD_CLIENT_ID?: string
  NODE_ENV: string
  isDevelopment: boolean
  isProduction: boolean
}

// Fonction simplifiée pour récupérer une variable d'environnement
function getEnvVar(key: string, fallback: string = ''): string {
  // Valeurs par défaut pour le développement
  const defaults: Record<string, string> = {
    'REACT_APP_API_URL': 'http://localhost:8000/api',
    'REACT_APP_BASE_URL': 'http://localhost:8000',
    'REACT_APP_SITE_NAME': 'Blackwars52',
    'REACT_APP_SITE_DESCRIPTION': 'Serveur privé WoW WotLK',
    'REACT_APP_VERSION': '1.0.0',
    'REACT_APP_WOW_SERVER_HOST': 'login.blackwars52.com',
    'NODE_ENV': 'development'
  }

  // Retourner la valeur par défaut ou le fallback
  return defaults[key] || fallback
}

// Configuration de l'environnement
export const env: EnvConfig = {
  // URLs de l'API
  API_URL: getEnvVar('REACT_APP_API_URL', 'http://localhost:8000/api'),
  BASE_URL: getEnvVar('REACT_APP_BASE_URL', 'http://localhost:8000'),
  
  // Informations de l'application
  SITE_NAME: getEnvVar('REACT_APP_SITE_NAME', 'Blackwars52'),
  SITE_DESCRIPTION: getEnvVar('REACT_APP_SITE_DESCRIPTION', 'Serveur privé WoW WotLK'),
  VERSION: getEnvVar('REACT_APP_VERSION', '1.0.0'),
  
  // Configuration du serveur de jeu
  WOW_SERVER_HOST: getEnvVar('REACT_APP_WOW_SERVER_HOST', 'login.blackwars52.com'),
  
  // OAuth (optionnel pour le frontend)
  GOOGLE_CLIENT_ID: getEnvVar('REACT_APP_GOOGLE_CLIENT_ID'),
  DISCORD_CLIENT_ID: getEnvVar('REACT_APP_DISCORD_CLIENT_ID'),
  
  // Environnement
  NODE_ENV: getEnvVar('NODE_ENV', 'development'),
  isDevelopment: getEnvVar('NODE_ENV', 'development') === 'development',
  isProduction: getEnvVar('NODE_ENV', 'development') === 'production'
}

// Validation des variables d'environnement critiques
export function validateEnv(): { isValid: boolean; errors: string[] } {
  const errors: string[] = []
  
  // Vérifier que l'URL de l'API est définie en production
  if (env.isProduction && env.API_URL.includes('localhost')) {
    errors.push('REACT_APP_API_URL doit être configurée pour la production')
  }
  
  // Vérifier que l'URL de base est définie en production
  if (env.isProduction && env.BASE_URL.includes('localhost')) {
    errors.push('REACT_APP_BASE_URL doit être configurée pour la production')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

export default env