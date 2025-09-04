// Exemple de configuration pour la production
// Copiez ce fichier vers env.ts et remplacez les valeurs par vos vraies variables d'environnement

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

// Fonction pour récupérer les vraies variables d'environnement en production
function getEnvVar(key: string, fallback: string = ''): string {
  // En production, utilisez les vraies variables d'environnement
  if (typeof process !== 'undefined' && process.env && process.env[key]) {
    return process.env[key] as string
  }
  
  // Fallback pour le développement
  return fallback
}

// Configuration pour la production
export const env: EnvConfig = {
  // URLs de l'API - À configurer avec vos vraies URLs
  API_URL: getEnvVar('REACT_APP_API_URL', 'https://votre-domaine.com/api'),
  BASE_URL: getEnvVar('REACT_APP_BASE_URL', 'https://votre-domaine.com'),
  
  // Informations de l'application
  SITE_NAME: getEnvVar('REACT_APP_SITE_NAME', 'Blackwars52'),
  SITE_DESCRIPTION: getEnvVar('REACT_APP_SITE_DESCRIPTION', 'Serveur privé World of Warcraft Wrath of the Lich King'),
  VERSION: getEnvVar('REACT_APP_VERSION', '1.0.0'),
  
  // Configuration du serveur de jeu
  WOW_SERVER_HOST: getEnvVar('REACT_APP_WOW_SERVER_HOST', 'login.blackwars52.com'),
  
  // OAuth - Configurez avec vos vraies clés
  GOOGLE_CLIENT_ID: getEnvVar('REACT_APP_GOOGLE_CLIENT_ID'),
  DISCORD_CLIENT_ID: getEnvVar('REACT_APP_DISCORD_CLIENT_ID'),
  
  // Environnement
  NODE_ENV: getEnvVar('NODE_ENV', 'production'),
  isDevelopment: getEnvVar('NODE_ENV', 'production') === 'development',
  isProduction: getEnvVar('NODE_ENV', 'production') === 'production'
}

// Validation des variables d'environnement critiques
export function validateEnv(): { isValid: boolean; errors: string[] } {
  const errors: string[] = []
  
  if (env.isProduction) {
    if (!env.API_URL || env.API_URL.includes('localhost')) {
      errors.push('REACT_APP_API_URL doit être configurée pour la production')
    }
    
    if (!env.BASE_URL || env.BASE_URL.includes('localhost')) {
      errors.push('REACT_APP_BASE_URL doit être configurée pour la production')
    }
    
    if (!env.WOW_SERVER_HOST) {
      errors.push('REACT_APP_WOW_SERVER_HOST doit être configurée')
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

export default env