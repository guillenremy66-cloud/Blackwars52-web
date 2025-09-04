import { env } from '../lib/env'

// Configuration de l'application
export const APP_CONFIG = {
  name: env.SITE_NAME,
  version: env.VERSION,
  description: env.SITE_DESCRIPTION,
  server: {
    name: 'Blackwars52',
    version: '3.3.5a',
    expansion: 'Wrath of the Lich King',
    type: 'PvP/PvE',
    host: env.WOW_SERVER_HOST,
    port: 3724
  },
  social: {
    discord: 'https://discord.gg/blackwars52',
    youtube: 'https://youtube.com/@blackwars52',
    twitch: 'https://twitch.tv/blackwars52',
    facebook: 'https://facebook.com/blackwars52'
  },
  legal: {
    company: 'Blackwars52',
    email: 'contact@blackwars52.com',
    address: 'France'
  }
} as const

// Catégories de la boutique
export const SHOP_CATEGORIES = [
  'Montures',
  'Familiers',
  'Équipements',
  'Consommables',
  'Or',
  'Boost',
  'Cosmétiques'
] as const

// Catégories de news
export const NEWS_CATEGORIES = [
  'Annonces',
  'Événements',
  'Mise à jour',
  'Correctifs',
  'PvP',
  'PvE',
  'Communauté'
] as const

// Catégories de bugs
export const BUG_CATEGORIES = [
  'Authentification',
  'Boutique',
  'Personnages',
  'Guildes',
  'Quêtes',
  'Objets',
  'Interface',
  'PvP',
  'PvE',
  'Général'
] as const

// Priorités de bugs
export const BUG_PRIORITIES = [
  { value: 'low', label: 'Faible', color: 'text-green-500' },
  { value: 'medium', label: 'Moyenne', color: 'text-yellow-500' },
  { value: 'high', label: 'Élevée', color: 'text-orange-500' },
  { value: 'critical', label: 'Critique', color: 'text-red-500' }
] as const

// Statuts de bugs
export const BUG_STATUSES = [
  { value: 'open', label: 'Ouvert', color: 'text-blue-500' },
  { value: 'in_progress', label: 'En cours', color: 'text-yellow-500' },
  { value: 'resolved', label: 'Résolu', color: 'text-green-500' },
  { value: 'closed', label: 'Fermé', color: 'text-gray-500' }
] as const

// Classes de personnages WoW
export const WOW_CLASSES = [
  { name: 'Warrior', label: 'Guerrier', icon: '⚔️', color: '#C79C6E' },
  { name: 'Paladin', label: 'Paladin', icon: '🛡️', color: '#F58CBA' },
  { name: 'Hunter', label: 'Chasseur', icon: '🏹', color: '#ABD473' },
  { name: 'Rogue', label: 'Voleur', icon: '🗡️', color: '#FFF569' },
  { name: 'Priest', label: 'Prêtre', icon: '✨', color: '#FFFFFF' },
  { name: 'Death Knight', label: 'Chevalier de la mort', icon: '💀', color: '#C41F3B' },
  { name: 'Shaman', label: 'Chaman', icon: '⚡', color: '#0070DE' },
  { name: 'Mage', label: 'Mage', icon: '🔮', color: '#69CCF0' },
  { name: 'Warlock', label: 'Démoniste', icon: '🔥', color: '#9482C9' },
  { name: 'Druid', label: 'Druide', icon: '🌿', color: '#FF7D0A' }
] as const

// Races de personnages WoW
export const WOW_RACES = {
  alliance: [
    { name: 'Human', label: 'Humain', icon: '👤' },
    { name: 'Dwarf', label: 'Nain', icon: '🧔' },
    { name: 'Night Elf', label: 'Elfe de la nuit', icon: '🧝' },
    { name: 'Gnome', label: 'Gnome', icon: '👨‍🔬' },
    { name: 'Draenei', label: 'Draeneï', icon: '👹' }
  ],
  horde: [
    { name: 'Orc', label: 'Orc', icon: '👹' },
    { name: 'Undead', label: 'Mort-vivant', icon: '💀' },
    { name: 'Tauren', label: 'Tauren', icon: '🐂' },
    { name: 'Troll', label: 'Troll', icon: '🧌' },
    { name: 'Blood Elf', label: 'Elfe de sang', icon: '🧝‍♂️' }
  ]
} as const

// Types de transactions Warcoins
export const WARCOIN_TRANSACTION_TYPES = [
  { value: 'purchase', label: 'Achat boutique', color: 'text-red-500' },
  { value: 'reward', label: 'Récompense', color: 'text-green-500' },
  { value: 'admin_add', label: 'Ajout administrateur', color: 'text-blue-500' },
  { value: 'admin_remove', label: 'Retrait administrateur', color: 'text-red-500' },
  { value: 'vote_reward', label: 'Récompense de vote', color: 'text-purple-500' },
  { value: 'referral_bonus', label: 'Bonus parrainage', color: 'text-yellow-500' },
  { value: 'daily_bonus', label: 'Bonus quotidien', color: 'text-green-400' },
  { value: 'refund', label: 'Remboursement', color: 'text-blue-500' }
] as const

// Statuts de commandes
export const ORDER_STATUSES = [
  { value: 'pending', label: 'En attente', color: 'text-yellow-500' },
  { value: 'completed', label: 'Terminée', color: 'text-green-500' },
  { value: 'cancelled', label: 'Annulée', color: 'text-red-500' },
  { value: 'refunded', label: 'Remboursée', color: 'text-blue-500' }
] as const

// Sites de vote
export const VOTE_SITES = [
  {
    name: 'MMOTOP',
    url: 'https://mmotop.ru/servers/wow/vote/123',
    reward: 5,
    cooldown: 12 // heures
  },
  {
    name: 'XtremeTop100',
    url: 'https://xtremetop100.com/wow/vote/123',
    reward: 5,
    cooldown: 12
  },
  {
    name: 'TopWow',
    url: 'https://topwow.org/vote/123',
    reward: 10,
    cooldown: 24
  },
  {
    name: 'WoWServers',
    url: 'https://wowservers.com/vote/123',
    reward: 8,
    cooldown: 24
  }
] as const

// Packages Warcoins
export const WARCOIN_PACKAGES = [
  {
    id: 'starter',
    name: 'Pack Débutant',
    amount: 1000,
    price_eur: 5,
    bonus_percentage: 0,
    popular: false
  },
  {
    id: 'standard',
    name: 'Pack Standard',
    amount: 2500,
    price_eur: 10,
    bonus_percentage: 25,
    popular: true
  },
  {
    id: 'premium',
    name: 'Pack Premium',
    amount: 5500,
    price_eur: 20,
    bonus_percentage: 37.5,
    popular: false
  },
  {
    id: 'legendary',
    name: 'Pack Légendaire',
    amount: 12000,
    price_eur: 40,
    bonus_percentage: 50,
    popular: false
  }
] as const

// Limites et validations
export const VALIDATION_RULES = {
  username: {
    minLength: 3,
    maxLength: 20,
    pattern: /^[a-zA-Z0-9_]+$/,
    message: 'Le nom d\'utilisateur doit contenir entre 3 et 20 caractères (lettres, chiffres et underscore uniquement)'
  },
  password: {
    minLength: 8,
    maxLength: 128,
    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
    message: 'Le mot de passe doit contenir au moins 8 caractères avec au moins une minuscule, une majuscule et un chiffre'
  },
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Veuillez entrer une adresse email valide'
  },
  bugTitle: {
    minLength: 5,
    maxLength: 200,
    message: 'Le titre doit contenir entre 5 et 200 caractères'
  },
  bugDescription: {
    minLength: 10,
    maxLength: 2000,
    message: 'La description doit contenir entre 10 et 2000 caractères'
  },
  newsTitle: {
    minLength: 5,
    maxLength: 200,
    message: 'Le titre doit contenir entre 5 et 200 caractères'
  },
  newsContent: {
    minLength: 50,
    maxLength: 10000,
    message: 'Le contenu doit contenir entre 50 et 10000 caractères'
  }
} as const

// Pagination par défaut
export const PAGINATION_CONFIG = {
  defaultPerPage: 10,
  perPageOptions: [5, 10, 20, 50, 100],
  maxPages: 10 // Nombre maximum de pages à afficher dans la pagination
} as const

// Messages d'erreur courants
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Erreur de connexion. Veuillez vérifier votre connexion internet.',
  UNAUTHORIZED: 'Vous devez être connecté pour effectuer cette action.',
  FORBIDDEN: 'Vous n\'avez pas les permissions nécessaires pour effectuer cette action.',
  NOT_FOUND: 'La ressource demandée n\'a pas été trouvée.',
  SERVER_ERROR: 'Une erreur serveur est survenue. Veuillez réessayer plus tard.',
  VALIDATION_ERROR: 'Les données saisies ne sont pas valides.',
  INSUFFICIENT_WARCOINS: 'Vous n\'avez pas assez de Warcoins pour effectuer cet achat.',
  ITEM_OUT_OF_STOCK: 'Cet article n\'est plus en stock.',
  ALREADY_VOTED: 'Vous avez déjà voté sur ce site aujourd\'hui.',
  COOLDOWN_ACTIVE: 'Vous devez attendre avant de pouvoir voter à nouveau.'
} as const

// Messages de succès courants
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Connexion réussie!',
  REGISTER_SUCCESS: 'Inscription réussie! Bienvenue sur Blackwars52!',
  LOGOUT_SUCCESS: 'Déconnexion réussie.',
  PROFILE_UPDATED: 'Profil mis à jour avec succès.',
  PURCHASE_SUCCESS: 'Achat effectué avec succès!',
  BUG_REPORTED: 'Rapport de bug envoyé avec succès.',
  NEWS_CREATED: 'Article créé avec succès.',
  VOTE_RECORDED: 'Vote enregistré! Vos Warcoins ont été ajoutés.',
  PASSWORD_RESET_SENT: 'Email de réinitialisation envoyé.',
  EMAIL_VERIFIED: 'Email vérifié avec succès.'
} as const

// Délais et timeouts
export const TIMEOUTS = {
  API_TIMEOUT: 30000, // 30 secondes
  DEBOUNCE_SEARCH: 300, // 300ms
  TOAST_DURATION: 5000, // 5 secondes
  REFRESH_INTERVAL: 30000, // 30 secondes pour les données temps réel
  RETRY_DELAY: 1000, // 1 seconde avant retry
  MAX_RETRIES: 3
} as const

// Tailles de fichiers
export const FILE_LIMITS = {
  AVATAR_MAX_SIZE: 5 * 1024 * 1024, // 5MB
  NEWS_IMAGE_MAX_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_FORMATS: ['jpg', 'jpeg', 'png', 'gif', 'webp']
} as const

// URLs et endpoints
export const ENDPOINTS = {
  AUTH: '/auth',
  SHOP: '/shop',
  NEWS: '/news',
  BUGS: '/bugs',
  WARCOINS: '/warcoins',
  SERVER: '/server',
  ADMIN: '/admin',
  USERS: '/users',
  CHARACTERS: '/characters',
  VOTES: '/votes',
  REFERRALS: '/referrals'
} as const