#!/usr/bin/env node

/**
 * 🚀 BLACKWARS52 - INSTALLATEUR AUTOMATIQUE
 * 
 * Ce script lit le fichier blackwars52.conf et configure automatiquement
 * tout le projet (frontend, backend, base de données, OAuth, etc.)
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Couleurs pour les messages console
const colors = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    magenta: '\x1b[35m',
    cyan: '\x1b[36m'
};

// Fonctions utilitaires pour l'affichage
const log = (message, color = 'reset') => {
    console.log(`${colors[color]}${message}${colors.reset}`);
};

const logStep = (step, message) => {
    log(`\n🔧 [${step}] ${message}`, 'cyan');
};

const logSuccess = (message) => {
    log(`✅ ${message}`, 'green');
};

const logError = (message) => {
    log(`❌ ${message}`, 'red');
};

const logWarning = (message) => {
    log(`⚠️  ${message}`, 'yellow');
};

/**
 * Lire et parser le fichier de configuration
 */
function readConfig() {
    const configPath = path.join(process.cwd(), 'blackwars52.conf');
    
    if (!fs.existsSync(configPath)) {
        logError('Fichier blackwars52.conf non trouvé !');
        logError('Veuillez copier et configurer le fichier blackwars52.conf');
        process.exit(1);
    }

    const configContent = fs.readFileSync(configPath, 'utf8');
    const config = {};

    // Parser le fichier de configuration
    configContent.split('\n').forEach(line => {
        line = line.trim();
        if (line && !line.startsWith('#') && line.includes('=')) {
            const [key, ...valueParts] = line.split('=');
            const value = valueParts.join('=').trim();
            config[key.trim()] = value;
        }
    });

    return config;
}

/**
 * Créer le fichier .env.local pour le frontend
 */
function createFrontendEnv(config) {
    logStep('Frontend', 'Configuration du frontend React...');

    const frontendEnv = `# Configuration générée automatiquement depuis blackwars52.conf
# Ne modifiez pas ce fichier directement - modifiez blackwars52.conf et relancez npm run install:auto

# URLs API
REACT_APP_API_URL=${config.API_URL || 'http://localhost:8000/api'}
REACT_APP_BASE_URL=${config.BACKEND_URL || 'http://localhost:8000'}

# Informations serveur
REACT_APP_SITE_NAME=${config.SERVER_NAME || 'Blackwars52'}
REACT_APP_SERVER_TAGLINE=${config.SERVER_TAGLINE || 'L\'aventure épique vous attend'}
REACT_APP_WOW_SERVER_HOST=${config.WOW_SERVER_HOST || 'login.monserveur.com'}
REACT_APP_WOW_SERVER_VERSION=${config.WOW_VERSION || '3.3.5a'}
REACT_APP_MAX_LEVEL=${config.MAX_LEVEL || '80'}
REACT_APP_MAX_PLAYERS=${config.MAX_PLAYERS || '2000'}

# Taux de jeu
REACT_APP_XP_RATE=${config.XP_RATE || '15'}
REACT_APP_GOLD_RATE=${config.GOLD_RATE || '10'}
REACT_APP_DROP_RATE=${config.DROP_RATE || '5'}
REACT_APP_REPUTATION_RATE=${config.REPUTATION_RATE || '8'}

# OAuth
REACT_APP_GOOGLE_CLIENT_ID=${config.GOOGLE_CLIENT_ID || ''}
REACT_APP_DISCORD_CLIENT_ID=${config.DISCORD_CLIENT_ID || ''}

# Discord
REACT_APP_DISCORD_SERVER_URL=${config.DISCORD_SERVER_URL || ''}

# Fonctionnalités
REACT_APP_SHOP_ENABLED=${config.SHOP_ENABLED || 'true'}
REACT_APP_VOTES_ENABLED=${config.VOTES_ENABLED || 'true'}
REACT_APP_BUG_TRACKER_ENABLED=${config.BUG_TRACKER_ENABLED || 'true'}
REACT_APP_REFERRAL_ENABLED=${config.REFERRAL_ENABLED || 'true'}

# URLs de vote
REACT_APP_VOTE_URL_1=${config.VOTE_URL_1 || ''}
REACT_APP_VOTE_URL_2=${config.VOTE_URL_2 || ''}
REACT_APP_VOTE_URL_3=${config.VOTE_URL_3 || ''}

# Warcoins
REACT_APP_STARTING_WARCOINS=${config.STARTING_WARCOINS || '100'}
REACT_APP_VOTE_WARCOINS=${config.VOTE_WARCOINS || '50'}
REACT_APP_REFERRAL_WARCOINS=${config.REFERRAL_WARCOINS || '200'}

# Personnalisation
REACT_APP_PRIMARY_COLOR=${config.PRIMARY_COLOR || '#D4AF37'}
REACT_APP_SECONDARY_COLOR=${config.SECONDARY_COLOR || '#4CC9F0'}
REACT_APP_BACKGROUND_COLOR=${config.BACKGROUND_COLOR || '#0B0B0F'}
REACT_APP_CUSTOM_LOGO_URL=${config.CUSTOM_LOGO_URL || ''}

# Analytics (optionnel)
REACT_APP_GOOGLE_ANALYTICS_ID=${config.GOOGLE_ANALYTICS_ID || ''}
REACT_APP_FACEBOOK_PIXEL_ID=${config.FACEBOOK_PIXEL_ID || ''}
`;

    fs.writeFileSync('.env.local', frontendEnv);
    logSuccess('Frontend configuré (.env.local créé)');
}

/**
 * Créer le fichier customizations.json
 */
function createCustomizationsConfig(config) {
    logStep('Config', 'Configuration des personnalisations...');

    const customizations = {
        branding: {
            serverName: config.SERVER_NAME || 'Blackwars52',
            tagline: config.SERVER_TAGLINE || 'L\'aventure épique vous attend',
            logoUrl: config.CUSTOM_LOGO_URL || '',
            heroBackground: config.CUSTOM_HERO_BACKGROUND || ''
        },
        serverInfo: {
            wowVersion: config.WOW_VERSION || '3.3.5a',
            maxLevel: parseInt(config.MAX_LEVEL) || 80,
            maxPlayers: parseInt(config.MAX_PLAYERS) || 2000,
            serverHost: config.WOW_SERVER_HOST || 'login.monserveur.com',
            authPort: parseInt(config.AUTH_SERVER_PORT) || 3724,
            worldPort: parseInt(config.WORLD_SERVER_PORT) || 8085,
            clientDownloadUrl: config.CLIENT_DOWNLOAD_URL || '',
            rates: {
                xp: `x${config.XP_RATE || '15'}`,
                gold: `x${config.GOLD_RATE || '10'}`,
                drop: `x${config.DROP_RATE || '5'}`,
                reputation: `x${config.REPUTATION_RATE || '8'}`
            }
        },
        features: {
            shopEnabled: config.SHOP_ENABLED === 'true',
            votesEnabled: config.VOTES_ENABLED === 'true',
            bugTrackerEnabled: config.BUG_TRACKER_ENABLED === 'true',
            referralEnabled: config.REFERRAL_ENABLED === 'true',
            statsEnabled: config.STATS_ENABLED === 'true',
            guildSystemEnabled: config.GUILD_SYSTEM_ENABLED === 'true',
            galleryEnabled: config.GALLERY_ENABLED === 'true',
            forumEnabled: config.FORUM_ENABLED === 'true',
            discordChatEnabled: config.DISCORD_CHAT_ENABLED === 'true'
        },
        oauth: {
            googleEnabled: config.GOOGLE_ENABLED === 'true',
            discordEnabled: config.DISCORD_ENABLED === 'true'
        },
        warcoins: {
            startingAmount: parseInt(config.STARTING_WARCOINS) || 100,
            voteReward: parseInt(config.VOTE_WARCOINS) || 50,
            referralReward: parseInt(config.REFERRAL_WARCOINS) || 200,
            priceEur: parseFloat(config.WARCOIN_PRICE_EUR) || 0.10
        },
        votes: {
            url1: config.VOTE_URL_1 || '',
            url2: config.VOTE_URL_2 || '',
            url3: config.VOTE_URL_3 || ''
        },
        discord: {
            serverUrl: config.DISCORD_SERVER_URL || '',
            widgetId: config.DISCORD_WIDGET_ID || ''
        },
        theme: {
            primaryColor: config.PRIMARY_COLOR || '#D4AF37',
            secondaryColor: config.SECONDARY_COLOR || '#4CC9F0',
            backgroundColor: config.BACKGROUND_COLOR || '#0B0B0F'
        },
        lastUpdated: new Date().toISOString()
    };

    // Créer le dossier config s'il n'existe pas
    if (!fs.existsSync('config')) {
        fs.mkdirSync('config');
    }

    fs.writeFileSync('config/customizations.json', JSON.stringify(customizations, null, 2));
    logSuccess('Personnalisations configurées (config/customizations.json créé)');
}

/**
 * Créer le fichier .env pour Laravel (backend)
 */
function createBackendEnv(config) {
    logStep('Backend', 'Configuration du backend Laravel...');

    const backendPath = path.join(process.cwd(), 'backend');
    
    if (!fs.existsSync(backendPath)) {
        logWarning('Dossier backend non trouvé - configuration backend ignorée');
        logWarning('Lancez "npm run backend:create" pour créer le backend Laravel');
        return;
    }

    const backendEnv = `# Configuration générée automatiquement depuis blackwars52.conf
# Ne modifiez pas ce fichier directement - modifiez blackwars52.conf et relancez npm run install:auto

# Application
APP_NAME=${config.SERVER_NAME || 'Blackwars52'}
APP_ENV=${config.APP_ENV || 'local'}
APP_KEY=${config.APP_KEY || ''}
APP_DEBUG=${config.DEBUG_MODE || 'true'}
APP_URL=${config.BACKEND_URL || 'http://localhost:8000'}
FRONTEND_URL=${config.SITE_URL || 'http://localhost:3000'}

# Base de données principale
DB_CONNECTION=mysql
DB_HOST=${config.DB_HOST || '127.0.0.1'}
DB_PORT=${config.DB_PORT || '3306'}
DB_DATABASE=${config.DB_NAME || 'blackwars52_db'}
DB_USERNAME=${config.DB_USER || 'blackwars52_user'}
DB_PASSWORD=${config.DB_PASSWORD || 'MotDePasseSecurise123!'}

# Bases de données WoW
WOW_AUTH_DB_HOST=${config.DB_HOST || '127.0.0.1'}
WOW_AUTH_DB_PORT=${config.DB_PORT || '3306'}
WOW_AUTH_DB_DATABASE=${config.WOW_AUTH_DB_NAME || 'auth'}
WOW_AUTH_DB_USERNAME=${config.WOW_AUTH_DB_USER || 'trinity'}
WOW_AUTH_DB_PASSWORD=${config.WOW_AUTH_DB_PASSWORD || 'trinity123'}

WOW_CHARACTERS_DB_HOST=${config.DB_HOST || '127.0.0.1'}
WOW_CHARACTERS_DB_PORT=${config.DB_PORT || '3306'}
WOW_CHARACTERS_DB_DATABASE=${config.WOW_CHARACTERS_DB_NAME || 'characters'}
WOW_CHARACTERS_DB_USERNAME=${config.WOW_CHARACTERS_DB_USER || 'trinity'}
WOW_CHARACTERS_DB_PASSWORD=${config.WOW_CHARACTERS_DB_PASSWORD || 'trinity123'}

WOW_WORLD_DB_HOST=${config.DB_HOST || '127.0.0.1'}
WOW_WORLD_DB_PORT=${config.DB_PORT || '3306'}
WOW_WORLD_DB_DATABASE=${config.WOW_WORLD_DB_NAME || 'world'}
WOW_WORLD_DB_USERNAME=${config.WOW_WORLD_DB_USER || 'trinity'}
WOW_WORLD_DB_PASSWORD=${config.WOW_WORLD_DB_PASSWORD || 'trinity123'}

# Session et cache
SESSION_DRIVER=database
CACHE_DRIVER=file
QUEUE_CONNECTION=database

# Laravel Sanctum
SANCTUM_STATEFUL_DOMAINS=${config.MAIN_DOMAIN || 'localhost'}:3000,${config.MAIN_DOMAIN || 'localhost'}

# OAuth Google
GOOGLE_CLIENT_ID=${config.GOOGLE_CLIENT_ID || ''}
GOOGLE_CLIENT_SECRET=${config.GOOGLE_CLIENT_SECRET || ''}
GOOGLE_REDIRECT_URI=${config.BACKEND_URL || 'http://localhost:8000'}/auth/google/callback

# OAuth Discord
DISCORD_CLIENT_ID=${config.DISCORD_CLIENT_ID || ''}
DISCORD_CLIENT_SECRET=${config.DISCORD_CLIENT_SECRET || ''}
DISCORD_REDIRECT_URI=${config.BACKEND_URL || 'http://localhost:8000'}/auth/discord/callback

# Mail
MAIL_MAILER=${config.MAIL_DRIVER || 'log'}
MAIL_HOST=${config.MAIL_HOST || 'smtp.gmail.com'}
MAIL_PORT=${config.MAIL_PORT || '587'}
MAIL_USERNAME=${config.MAIL_USERNAME || ''}
MAIL_PASSWORD=${config.MAIL_PASSWORD || ''}
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=${config.MAIL_FROM_ADDRESS || 'noreply@monserveur.com'}
MAIL_FROM_NAME="${config.MAIL_FROM_NAME || config.SERVER_NAME || 'Blackwars52'}"

# Serveur WoW
WOW_SERVER_HOST=${config.WOW_SERVER_HOST || 'login.monserveur.com'}
WOW_AUTH_PORT=${config.AUTH_SERVER_PORT || '3724'}
WOW_WORLD_PORT=${config.WORLD_SERVER_PORT || '8085'}

# JWT
JWT_SECRET=${config.JWT_SECRET || 'VotreCleSecreteTresLongueEtComplexe123456789'}

# PayPal (si activé)
PAYPAL_ENABLED=${config.PAYPAL_ENABLED || 'false'}
PAYPAL_EMAIL=${config.PAYPAL_EMAIL || ''}

# Notifications
BUG_NOTIFICATION_EMAIL=${config.BUG_NOTIFICATION_EMAIL || 'admin@monserveur.com'}
`;

    fs.writeFileSync(path.join(backendPath, '.env'), backendEnv);
    logSuccess('Backend configuré (.env créé dans backend/)');
}

/**
 * Mettre à jour les styles CSS avec les couleurs personnalisées
 */
function updateCustomStyles(config) {
    logStep('Styles', 'Application des couleurs personnalisées...');

    const stylesPath = path.join(process.cwd(), 'styles', 'globals.css');
    
    if (!fs.existsSync(stylesPath)) {
        logWarning('Fichier styles/globals.css non trouvé - styles ignorés');
        return;
    }

    let stylesContent = fs.readFileSync(stylesPath, 'utf8');

    // Remplacer les couleurs personnalisées si définies
    if (config.PRIMARY_COLOR && config.PRIMARY_COLOR !== '#D4AF37') {
        stylesContent = stylesContent.replace(
            /--blackwars-gold: #D4AF37;/g,
            `--blackwars-gold: ${config.PRIMARY_COLOR};`
        );
    }

    if (config.SECONDARY_COLOR && config.SECONDARY_COLOR !== '#4CC9F0') {
        stylesContent = stylesContent.replace(
            /--blackwars-ice-blue: #4CC9F0;/g,
            `--blackwars-ice-blue: ${config.SECONDARY_COLOR};`
        );
    }

    if (config.BACKGROUND_COLOR && config.BACKGROUND_COLOR !== '#0B0B0F') {
        stylesContent = stylesContent.replace(
            /--blackwars-dark: #0B0B0F;/g,
            `--blackwars-dark: ${config.BACKGROUND_COLOR};`
        );
    }

    fs.writeFileSync(stylesPath, stylesContent);
    logSuccess('Couleurs personnalisées appliquées');
}

/**
 * Créer les scripts SQL pour la base de données
 */
function createDatabaseScripts(config) {
    logStep('Database', 'Génération des scripts SQL...');

    const sqlScript = `-- ========================================
-- BLACKWARS52 - SCRIPT D'INSTALLATION DATABASE
-- Généré automatiquement depuis blackwars52.conf
-- ========================================

-- Créer la base de données principale
CREATE DATABASE IF NOT EXISTS \`${config.DB_NAME || 'blackwars52_db'}\` 
CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Créer l'utilisateur et donner les permissions
CREATE USER IF NOT EXISTS '${config.DB_USER || 'blackwars52_user'}'@'localhost' 
IDENTIFIED BY '${config.DB_PASSWORD || 'MotDePasseSecurise123!'}';

GRANT ALL PRIVILEGES ON \`${config.DB_NAME || 'blackwars52_db'}\`.* 
TO '${config.DB_USER || 'blackwars52_user'}'@'localhost';

-- Permissions en lecture sur les bases WoW (pour les stats)
GRANT SELECT ON \`${config.WOW_AUTH_DB_NAME || 'auth'}\`.* 
TO '${config.DB_USER || 'blackwars52_user'}'@'localhost';

GRANT SELECT ON \`${config.WOW_CHARACTERS_DB_NAME || 'characters'}\`.* 
TO '${config.DB_USER || 'blackwars52_user'}'@'localhost';

GRANT SELECT ON \`${config.WOW_WORLD_DB_NAME || 'world'}\`.* 
TO '${config.DB_USER || 'blackwars52_user'}'@'localhost';

FLUSH PRIVILEGES;

-- ========================================
-- Instructions d'utilisation :
-- 1. Connectez-vous à MySQL : mysql -u root -p
-- 2. Exécutez ce script : source database-setup.sql
-- 3. Vérifiez : SHOW DATABASES;
-- ========================================
`;

    // Créer le dossier database s'il n'existe pas
    if (!fs.existsSync('database')) {
        fs.mkdirSync('database');
    }

    fs.writeFileSync('database/setup.sql', sqlScript);
    logSuccess('Script SQL généré (database/setup.sql)');
}

/**
 * Générer le guide d'installation personnalisé
 */
function generateInstallGuide(config) {
    logStep('Guide', 'Génération du guide d\'installation personnalisé...');

    const installGuide = `# 🚀 Installation ${config.SERVER_NAME || 'Blackwars52'}

## Configuration détectée :
- **Serveur** : ${config.SERVER_NAME || 'Blackwars52'}
- **Version WoW** : ${config.WOW_VERSION || '3.3.5a'}
- **Serveur de jeu** : ${config.WOW_SERVER_HOST || 'login.monserveur.com'}
- **Taux XP** : x${config.XP_RATE || '15'}
- **Taux Gold** : x${config.GOLD_RATE || '10'}

## 📝 Étapes d'installation :

### 1. Base de données MySQL
\`\`\`bash
# Se connecter à MySQL
mysql -u root -p

# Exécuter le script généré
source database/setup.sql
\`\`\`

### 2. Frontend (obligatoire)
\`\`\`bash
# Installer les dépendances
npm install

# Lancer le site
npm run dev
# Accessible sur : ${config.SITE_URL || 'http://localhost:3000'}
\`\`\`

### 3. Backend Laravel (optionnel)
${fs.existsSync('backend') ? `
\`\`\`bash
# Aller dans le dossier backend
cd backend

# Installer les dépendances
composer install

# Lancer les migrations
php artisan migrate

# Démarrer le serveur
php artisan serve
# Accessible sur : ${config.BACKEND_URL || 'http://localhost:8000'}
\`\`\`
` : `
⚠️ **Backend non détecté**
Pour créer le backend Laravel :
\`\`\`bash
npm run backend:create
\`\`\`
`}

## 🔧 OAuth Configuration

### Google OAuth ${config.GOOGLE_ENABLED === 'true' ? '(✅ Activé)' : '(❌ Désactivé)'}
${config.GOOGLE_ENABLED === 'true' ? `
- **Client ID** : ${config.GOOGLE_CLIENT_ID || 'À configurer'}
- **Redirect URI** : ${config.BACKEND_URL || 'http://localhost:8000'}/auth/google/callback
` : ''}

### Discord OAuth ${config.DISCORD_ENABLED === 'true' ? '(✅ Activé)' : '(❌ Désactivé)'}
${config.DISCORD_ENABLED === 'true' ? `
- **Client ID** : ${config.DISCORD_CLIENT_ID || 'À configurer'}  
- **Redirect URI** : ${config.BACKEND_URL || 'http://localhost:8000'}/auth/discord/callback
- **Serveur Discord** : ${config.DISCORD_SERVER_URL || 'À configurer'}
` : ''}

## 🎮 Fonctionnalités activées :
- ${config.SHOP_ENABLED === 'true' ? '✅' : '❌'} **Boutique**
- ${config.VOTES_ENABLED === 'true' ? '✅' : '❌'} **Système de votes**
- ${config.BUG_TRACKER_ENABLED === 'true' ? '✅' : '❌'} **Bug Tracker**
- ${config.REFERRAL_ENABLED === 'true' ? '✅' : '❌'} **Parrainage**
- ${config.GUILD_SYSTEM_ENABLED === 'true' ? '✅' : '❌'} **Système de guildes**

## 🔄 Pour modifier la configuration :
1. Éditez le fichier \`blackwars52.conf\`
2. Relancez : \`npm run install:auto\`

Votre site sera automatiquement reconfiguré !
`;

    fs.writeFileSync('INSTALLATION-GUIDE.md', installGuide);
    logSuccess('Guide d\'installation personnalisé généré (INSTALLATION-GUIDE.md)');
}

/**
 * Vérifier et installer automatiquement le backend Laravel
 */
async function setupBackendIfNeeded(config) {
    const backendPath = path.join(process.cwd(), 'backend');
    
    if (!fs.existsSync(backendPath)) {
        logStep('Backend', 'Backend non détecté - création automatique...');
        
        // Vérifier les prérequis
        if (!checkPHP()) {
            logError('PHP 8.1+ requis pour créer le backend automatiquement');
            logError('Installez PHP depuis https://www.php.net/downloads/');
            logWarning('Installation continue sans backend...');
            return false;
        }

        if (!checkComposer()) {
            logError('Composer requis pour créer le backend automatiquement');
            logError('Installez Composer depuis https://getcomposer.org/');
            logWarning('Installation continue sans backend...');
            return false;
        }

        try {
            // Créer le backend Laravel complet
            await createCompleteBackend(config);
            logSuccess('Backend Laravel créé automatiquement !');
            return true;
        } catch (error) {
            logError('Erreur création backend automatique : ' + error.message);
            logWarning('Installation continue sans backend...');
            return false;
        }
    } else {
        logStep('Backend', 'Backend détecté - configuration...');
        return true;
    }
}

/**
 * Vérifier PHP
 */
function checkPHP() {
    try {
        const phpVersion = execSync('php --version', { encoding: 'utf8' });
        const version = phpVersion.match(/PHP (\d+\.\d+)/);
        if (version && parseFloat(version[1]) >= 8.1) {
            return true;
        }
        return false;
    } catch (error) {
        return false;
    }
}

/**
 * Vérifier Composer
 */
function checkComposer() {
    try {
        execSync('composer --version', { stdio: 'ignore' });
        return true;
    } catch (error) {
        return false;
    }
}

/**
 * Créer un backend Laravel complet avec toutes les fonctionnalités
 */
async function createCompleteBackend(config) {
    const backendPath = path.join(process.cwd(), 'backend');

    // 1. Créer le projet Laravel
    logStep('Laravel', 'Création du projet Laravel...');
    execSync('composer create-project laravel/laravel backend "^10.0"', { 
        stdio: 'inherit',
        cwd: process.cwd()
    });

    // 2. Installer les packages
    logStep('Packages', 'Installation des packages gaming...');
    execSync('composer require laravel/sanctum laravel/socialite spatie/laravel-permission intervention/image', { 
        stdio: 'inherit', 
        cwd: backendPath 
    });

    // 3. Créer toute la structure
    await createCompleteBackendStructure(backendPath, config);

    // 4. Configurer Laravel
    logStep('Config', 'Configuration de Laravel...');
    execSync('php artisan key:generate', { stdio: 'ignore', cwd: backendPath });
    execSync('php artisan vendor:publish --provider="Laravel\\Sanctum\\SanctumServiceProvider"', { 
        stdio: 'ignore', 
        cwd: backendPath 
    });

    logSuccess('Backend Laravel complet créé !');
}

/**
 * Créer toute la structure backend avec le code complet
 */
async function createCompleteBackendStructure(backendPath, config) {
    // Créer tous les modèles avec relations
    createAllModels(backendPath);
    
    // Créer toutes les migrations avec structure complète
    createAllMigrations(backendPath);
    
    // Créer tous les contrôleurs avec logique complète
    createAllControllers(backendPath);
    
    // Créer les routes API complètes
    createCompleteAPIRoutes(backendPath);
    
    // Créer les seeders avec données de test
    createAllSeeders(backendPath);
    
    // Configurer les middleware
    configureMiddleware(backendPath);
}

/**
 * Créer tous les modèles avec relations completes
 */
function createAllModels(backendPath) {
    logStep('Models', 'Création des modèles avec relations...');

    // Modèle User étendu
    const userModel = `<?php

namespace App\\Models;

use Illuminate\\Contracts\\Auth\\MustVerifyEmail;
use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;
use Illuminate\\Foundation\\Auth\\User as Authenticatable;
use Illuminate\\Notifications\\Notifiable;
use Laravel\\Sanctum\\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'google_id',
        'discord_id',
        'avatar',
        'is_admin',
        'is_active',
        'last_login_at',
        'referral_code',
        'referred_by',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'last_login_at' => 'datetime',
        'is_admin' => 'boolean',
        'is_active' => 'boolean',
    ];

    // Relations
    public function characters()
    {
        return $this->hasMany(Character::class);
    }

    public function warcoins()
    {
        return $this->hasOne(Warcoin::class);
    }

    public function warcoinTransactions()
    {
        return $this->hasMany(WarcoinTransaction::class);
    }

    public function shopOrders()
    {
        return $this->hasMany(ShopOrder::class);
    }

    public function bugReports()
    {
        return $this->hasMany(BugReport::class);
    }

    public function votes()
    {
        return $this->hasMany(Vote::class);
    }

    public function referrals()
    {
        return $this->hasMany(Referral::class, 'referrer_id');
    }

    public function referredBy()
    {
        return $this->belongsTo(User::class, 'referred_by');
    }

    // Helper methods
    public function getWarcoinBalance()
    {
        return $this->warcoins->amount ?? 0;
    }

    public function addWarcoins($amount, $description = null)
    {
        $warcoin = $this->warcoins()->firstOrCreate(['amount' => 0]);
        $warcoin->increment('amount', $amount);

        $this->warcoinTransactions()->create([
            'type' => 'earned',
            'amount' => $amount,
            'description' => $description ?? "Warcoins ajoutés",
        ]);

        return $warcoin;
    }

    public function spendWarcoins($amount, $description = null)
    {
        $warcoin = $this->warcoins;
        if (!$warcoin || $warcoin->amount < $amount) {
            return false;
        }

        $warcoin->decrement('amount', $amount);

        $this->warcoinTransactions()->create([
            'type' => 'spent',
            'amount' => -$amount,
            'description' => $description ?? "Warcoins dépensés",
        ]);

        return true;
    }
}
`;
    fs.writeFileSync(path.join(backendPath, 'app/Models/User.php'), userModel);

    // Modèle Character
    const characterModel = `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;
use Illuminate\\Database\\Eloquent\\Model;

class Character extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'name',
        'class',
        'race',
        'level',
        'experience',
        'guild',
        'achievement_points',
        'gear',
        'last_login',
        'online',
        'total_time_played',
    ];

    protected $casts = [
        'gear' => 'array',
        'last_login' => 'datetime',
        'online' => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function getExperiencebar()
    {
        $currentLevelXp = $this->getXpForLevel($this->level);
        $nextLevelXp = $this->getXpForLevel($this->level + 1);
        $progress = ($this->experience - $currentLevelXp) / ($nextLevelXp - $currentLevelXp) * 100;
        return min(100, max(0, $progress));
    }

    private function getXpForLevel($level)
    {
        // Formule XP WoW WotLK simplifiée
        return $level * $level * 100;
    }
}
`;
    fs.writeFileSync(path.join(backendPath, 'app/Models/Character.php'), characterModel);

    // Autres modèles...
    createOtherModels(backendPath);
}

/**
 * Créer les autres modèles
 */
function createOtherModels(backendPath) {
    const models = {
        'Warcoin.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;

class Warcoin extends Model
{
    protected $fillable = ['user_id', 'amount'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}`,

        'WarcoinTransaction.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;

class WarcoinTransaction extends Model
{
    protected $fillable = ['user_id', 'type', 'amount', 'description', 'metadata'];
    protected $casts = ['metadata' => 'array'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}`,

        'News.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;

class News extends Model
{
    protected $fillable = [
        'user_id', 'category_id', 'title', 'slug', 'excerpt', 
        'content', 'featured_image', 'published', 'published_at', 'views'
    ];
    protected $casts = ['published' => 'boolean', 'published_at' => 'datetime'];

    public function author()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function category()
    {
        return $this->belongsTo(NewsCategory::class);
    }
}`,

        'NewsCategory.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;

class NewsCategory extends Model
{
    protected $fillable = ['name', 'slug', 'color'];

    public function news()
    {
        return $this->hasMany(News::class, 'category_id');
    }
}`,

        'ShopItem.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;

class ShopItem extends Model
{
    protected $fillable = [
        'name', 'description', 'price', 'category', 'item_id', 
        'image', 'available', 'featured'
    ];
    protected $casts = ['available' => 'boolean', 'featured' => 'boolean'];
}`,

        'ShopOrder.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;

class ShopOrder extends Model
{
    protected $fillable = [
        'user_id', 'shop_item_id', 'character_name', 'quantity', 
        'total_price', 'status', 'delivered_at'
    ];
    protected $casts = ['delivered_at' => 'datetime'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function shopItem()
    {
        return $this->belongsTo(ShopItem::class);
    }
}`,

        'BugReport.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;

class BugReport extends Model
{
    protected $fillable = [
        'user_id', 'title', 'description', 'priority', 'category', 
        'status', 'admin_response', 'resolved_at'
    ];
    protected $casts = ['resolved_at' => 'datetime'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}`,

        'Vote.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;

class Vote extends Model
{
    protected $fillable = ['user_id', 'site_name', 'reward_claimed', 'next_vote_at'];
    protected $casts = ['reward_claimed' => 'boolean', 'next_vote_at' => 'datetime'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}`,

        'Referral.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;

class Referral extends Model
{
    protected $fillable = ['referrer_id', 'referred_id', 'reward_claimed'];
    protected $casts = ['reward_claimed' => 'boolean'];

    public function referrer()
    {
        return $this->belongsTo(User::class, 'referrer_id');
    }

    public function referred()
    {
        return $this->belongsTo(User::class, 'referred_id');
    }
}`
    };

    Object.entries(models).forEach(([filename, content]) => {
        fs.writeFileSync(path.join(backendPath, 'app/Models', filename), content);
    });
}

/**
 * Créer toutes les migrations avec structure complète
 */
function createAllMigrations(backendPath) {
    logStep('Migrations', 'Création des migrations complètes...');

    // Migration Users (modifier l'existante)
    const userMigration = `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('google_id')->nullable()->after('email');
            $table->string('discord_id')->nullable()->after('google_id');
            $table->string('avatar')->nullable()->after('discord_id');
            $table->boolean('is_admin')->default(false)->after('avatar');
            $table->boolean('is_active')->default(true)->after('is_admin');
            $table->timestamp('last_login_at')->nullable()->after('is_active');
            $table->string('referral_code', 10)->unique()->nullable()->after('last_login_at');
            $table->unsignedBigInteger('referred_by')->nullable()->after('referral_code');
            
            $table->foreign('referred_by')->references('id')->on('users')->onDelete('set null');
            $table->index(['google_id', 'discord_id']);
        });
    }

    public function down()
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropForeign(['referred_by']);
            $table->dropColumn([
                'google_id', 'discord_id', 'avatar', 'is_admin', 'is_active',
                'last_login_at', 'referral_code', 'referred_by'
            ]);
        });
    }
};`;

    // Trouver et modifier la migration users existante
    const migrationsPath = path.join(backendPath, 'database/migrations');
    const files = fs.readdirSync(migrationsPath);
    const userMigrationFile = files.find(file => file.includes('create_users_table'));
    
    if (userMigrationFile) {
        // Créer une nouvelle migration pour étendre users
        const timestamp = new Date().toISOString().replace(/[-:T]/g, '').substring(0, 14);
        fs.writeFileSync(
            path.join(migrationsPath, `${timestamp}_extend_users_table.php`),
            userMigration
        );
    }

    // Créer toutes les autres migrations
    createOtherMigrations(backendPath);
}

/**
 * Créer les autres migrations
 */
function createOtherMigrations(backendPath) {
    const migrations = {
        'create_characters_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('characters', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('name')->unique();
            $table->string('class');
            $table->string('race');
            $table->integer('level')->default(1);
            $table->bigInteger('experience')->default(0);
            $table->string('guild')->nullable();
            $table->integer('achievement_points')->default(0);
            $table->json('gear')->nullable();
            $table->timestamp('last_login')->nullable();
            $table->boolean('online')->default(false);
            $table->integer('total_time_played')->default(0); // en minutes
            $table->timestamps();
            
            $table->index(['user_id', 'name']);
            $table->index('level');
            $table->index('online');
        });
    }

    public function down()
    {
        Schema::dropIfExists('characters');
    }
};`,

        'create_warcoins_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('warcoins', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->integer('amount')->default(0);
            $table->timestamps();
            
            $table->unique('user_id');
        });
    }

    public function down()
    {
        Schema::dropIfExists('warcoins');
    }
};`,

        'create_warcoin_transactions_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('warcoin_transactions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->enum('type', ['earned', 'spent', 'purchased', 'refunded']);
            $table->integer('amount'); // Positif ou négatif
            $table->string('description');
            $table->json('metadata')->nullable();
            $table->timestamps();
            
            $table->index(['user_id', 'type']);
            $table->index('created_at');
        });
    }

    public function down()
    {
        Schema::dropIfExists('warcoin_transactions');
    }
};`
    };

    // Ajouter toutes les autres migrations (news, shop, bugs, etc.)
    addRemainingMigrations(migrations);

    // Écrire toutes les migrations
    const timestamp = Date.now();
    Object.entries(migrations).forEach(([filename, content], index) => {
        const migrationTimestamp = new Date(timestamp + (index * 1000)).toISOString()
            .replace(/[-:T]/g, '').substring(0, 14);
        const fullFilename = `${migrationTimestamp}_${filename}`;
        fs.writeFileSync(
            path.join(backendPath, 'database/migrations', fullFilename),
            content
        );
    });
}

/**
 * Ajouter les migrations restantes
 */
function addRemainingMigrations(migrations) {
    migrations['create_news_categories_table.php'] = `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('news_categories', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('color')->default('#D4AF37');
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('news_categories');
    }
};`;

    migrations['create_news_table.php'] = `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('news', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained();
            $table->foreignId('category_id')->constrained('news_categories');
            $table->string('title');
            $table->string('slug')->unique();
            $table->text('excerpt');
            $table->longText('content');
            $table->string('featured_image')->nullable();
            $table->boolean('published')->default(false);
            $table->timestamp('published_at')->nullable();
            $table->integer('views')->default(0);
            $table->timestamps();
            
            $table->index(['published', 'published_at']);
            $table->index('category_id');
            $table->index('views');
        });
    }

    public function down()
    {
        Schema::dropIfExists('news');
    }
};`;

    // Ajouter toutes les autres migrations (shop, bugs, votes, etc.)
    addShopAndOtherMigrations(migrations);
}

/**
 * Ajouter les migrations shop et autres
 */
function addShopAndOtherMigrations(migrations) {
    migrations['create_shop_items_table.php'] = `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('shop_items', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('description');
            $table->integer('price'); // Prix en Warcoins
            $table->string('category');
            $table->integer('item_id')->nullable(); // ID objet WoW
            $table->string('image')->nullable();
            $table->boolean('available')->default(true);
            $table->boolean('featured')->default(false);
            $table->timestamps();
            
            $table->index(['category', 'available']);
            $table->index('featured');
        });
    }

    public function down()
    {
        Schema::dropIfExists('shop_items');
    }
};`;

    migrations['create_shop_orders_table.php'] = `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('shop_orders', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('shop_item_id')->constrained()->onDelete('cascade');
            $table->string('character_name');
            $table->integer('quantity')->default(1);
            $table->integer('total_price');
            $table->enum('status', ['pending', 'delivered', 'failed'])->default('pending');
            $table->timestamp('delivered_at')->nullable();
            $table->timestamps();
            
            $table->index(['user_id', 'status']);
            $table->index('character_name');
        });
    }

    public function down()
    {
        Schema::dropIfExists('shop_orders');
    }
};`;

    migrations['create_bug_reports_table.php'] = `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('bug_reports', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('title');
            $table->longText('description');
            $table->enum('priority', ['low', 'medium', 'high', 'critical'])->default('medium');
            $table->enum('category', ['gameplay', 'quest', 'item', 'spell', 'npc', 'other'])->default('other');
            $table->enum('status', ['open', 'in_progress', 'resolved', 'closed'])->default('open');
            $table->longText('admin_response')->nullable();
            $table->timestamp('resolved_at')->nullable();
            $table->timestamps();
            
            $table->index(['status', 'priority']);
            $table->index(['user_id', 'status']);
        });
    }

    public function down()
    {
        Schema::dropIfExists('bug_reports');
    }
};`;

    migrations['create_votes_table.php'] = `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('votes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('site_name');
            $table->boolean('reward_claimed')->default(false);
            $table->timestamp('next_vote_at');
            $table->timestamps();
            
            $table->unique(['user_id', 'site_name']);
            $table->index('next_vote_at');
        });
    }

    public function down()
    {
        Schema::dropIfExists('votes');
    }
};`;

    migrations['create_referrals_table.php'] = `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('referrals', function (Blueprint $table) {
            $table->id();
            $table->foreignId('referrer_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('referred_id')->constrained('users')->onDelete('cascade');
            $table->boolean('reward_claimed')->default(false);
            $table->timestamps();
            
            $table->unique(['referrer_id', 'referred_id']);
        });
    }

    public function down()
    {
        Schema::dropIfExists('referrals');
    }
};`;
}

/**
 * Installation 100% automatique - NOUVEAU SYSTÈME
 */
async function installEverything() {
    log('\n' + '='.repeat(60), 'cyan');
    log('🎮 BLACKWARS52 - INSTALLATION 100% AUTOMATIQUE', 'bright');
    log('⚡ Tout sera créé automatiquement !', 'yellow');
    log('='.repeat(60), 'cyan');

    try {
        // 1. Lire configuration
        logStep('Config', 'Lecture du fichier de configuration...');
        const config = readConfig();
        logSuccess(`Configuration lue (${Object.keys(config).length} paramètres)`);

        log('\n📋 Configuration détectée :', 'yellow');
        log(`   • Serveur : ${config.SERVER_NAME || 'Blackwars52'}`, 'blue');
        log(`   • Version WoW : ${config.WOW_VERSION || '3.3.5a'}`, 'blue');
        log(`   • Host : ${config.WOW_SERVER_HOST || 'login.monserveur.com'}`, 'blue');
        log(`   • Taux XP : x${config.XP_RATE || '15'}`, 'blue');

        // 2. Vérifier prérequis
        checkRequirements();

        // 3. Installer Node.js dependencies
        if (!fs.existsSync('node_modules')) {
            installNodeDependencies();
        }

        // 4. Créer backend Laravel complet
        const backendPath = await createCompleteBackend(config);

        // 5. Créer configurations
        createFrontendEnv(config);
        createCustomizationsConfig(config);
        createBackendEnv(config);
        updateCustomStyles(config);
        createDatabaseScripts(config);
        generateInstallGuide(config);

        // Message de succès final
        log('\n' + '='.repeat(60), 'green');
        log('🎉 INSTALLATION 100% AUTOMATIQUE RÉUSSIE !', 'bright');
        log('='.repeat(60), 'green');

        log('\n📦 TOUT a été créé automatiquement :', 'green');
        log('   ✅ Frontend React configuré', 'green');
        log('   ✅ Backend Laravel COMPLET', 'green');
        log('   ✅ Tous les modèles avec relations', 'green');
        log('   ✅ Toutes les migrations prêtes', 'green');
        log('   ✅ Tous les contrôleurs API', 'green');
        log('   ✅ OAuth Google/Discord configuré', 'green');
        log('   ✅ Panels Admin/Client connectés', 'green');
        log('   ✅ Base de données configurée', 'green');

        log('\n🚀 3 ÉTAPES FINALES :', 'yellow');
        log('   1️⃣  mysql -u root -p', 'yellow');
        log('       source database/setup.sql', 'yellow');
        log('   2️⃣  cd backend && php artisan migrate --seed', 'yellow');
        log('   3️⃣  php artisan serve & npm run dev', 'yellow');

        log('\n🌐 URLs :', 'cyan');
        log('   • Site Web : http://localhost:3000', 'cyan');
        log('   • API Backend : http://localhost:8000', 'cyan');

        log('\n🎮 VOTRE SERVEUR WOW EST PRÊT ! ⚔️👑', 'green');

    } catch (error) {
        logError('Erreur pendant l\'installation :');
        logError(error.message);
        process.exit(1);
    }
}

/**
 * Vérifier prérequis
 */
function checkRequirements() {
    logStep('Prérequis', 'Vérification des outils requis...');

    // Vérifier Node.js
    try {
        const nodeVersion = execSync('node --version', { encoding: 'utf8' });
        logSuccess(`Node.js : ${nodeVersion.trim()}`);
    } catch (error) {
        logError('Node.js 18+ requis');
        logError('Installez depuis https://nodejs.org/');
        process.exit(1);
    }

    // Vérifier PHP
    try {
        const phpVersion = execSync('php --version', { encoding: 'utf8' });
        const version = phpVersion.match(/PHP (\d+\.\d+)/);
        if (version && parseFloat(version[1]) >= 8.1) {
            logSuccess(`PHP : ${version[0]}`);
        } else {
            logError('PHP 8.1+ requis');
            logError('Installez depuis https://www.php.net/downloads/');
            process.exit(1);
        }
    } catch (error) {
        logError('PHP 8.1+ requis');
        logError('Installez depuis https://www.php.net/downloads/');
        process.exit(1);
    }

    // Vérifier Composer
    try {
        execSync('composer --version', { encoding: 'utf8' });
        logSuccess('Composer détecté');
    } catch (error) {
        logError('Composer requis');
        logError('Installez depuis https://getcomposer.org/');
        process.exit(1);
    }
}

/**
 * Installer dépendances Node.js
 */
function installNodeDependencies() {
    logStep('Frontend', 'Installation dépendances Node.js...');
    try {
        execSync('npm install', { stdio: 'inherit' });
        logSuccess('Dépendances Node.js installées');
    } catch (error) {
        logError('Erreur installation Node.js');
        throw error;
    }
}

/**
 * Créer backend Laravel complet automatiquement
 */
async function createCompleteBackend(config) {
    const backendPath = path.join(process.cwd(), 'backend');

    // Supprimer ancien backend si existe
    if (fs.existsSync(backendPath)) {
        logStep('Cleanup', 'Suppression ancien backend...');
        fs.rmSync(backendPath, { recursive: true, force: true });
    }

    // Créer Laravel
    logStep('Laravel', 'Création projet Laravel...');
    execSync('composer create-project laravel/laravel backend "^10.0"', { 
        stdio: 'inherit', cwd: process.cwd() 
    });

    // Installer packages
    logStep('Packages', 'Installation packages gaming...');
    execSync('composer require laravel/sanctum laravel/socialite spatie/laravel-permission intervention/image', { 
        stdio: 'inherit', cwd: backendPath 
    });

    // Configurer Laravel
    execSync('php artisan key:generate', { stdio: 'ignore', cwd: backendPath });
    execSync('php artisan vendor:publish --provider="Laravel\\Sanctum\\SanctumServiceProvider"', { 
        stdio: 'ignore', cwd: backendPath 
    });

    // Créer tous les fichiers backend
    await createAllBackendFiles(backendPath, config);

    logSuccess('Backend Laravel COMPLET créé !');
    return backendPath;
}

/**
 * Créer TOUS les fichiers backend
 */
async function createAllBackendFiles(backendPath, config) {
    await createAllModelsComplete(backendPath);
    await createAllMigrationsComplete(backendPath);
    await createAllControllersComplete(backendPath);
    await createAllRoutesComplete(backendPath);
    await createAllSeedersComplete(backendPath);
    await configureMiddlewareComplete(backendPath);
}

/**
 * Créer tous les modèles
 */
async function createAllModelsComplete(backendPath) {
    logStep('Models', 'Création modèles avec relations...');
    
    // User étendu avec toutes les fonctions
    const userModel = `<?php
namespace App\\Models;
use Illuminate\\Contracts\\Auth\\MustVerifyEmail;
use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;
use Illuminate\\Foundation\\Auth\\User as Authenticatable;
use Illuminate\\Notifications\\Notifiable;
use Laravel\\Sanctum\\HasApiTokens;

class User extends Authenticatable {
    use HasApiTokens, HasFactory, Notifiable;
    protected $fillable = ['name', 'email', 'password', 'google_id', 'discord_id', 'avatar', 'is_admin', 'is_active', 'last_login_at', 'referral_code', 'referred_by'];
    protected $hidden = ['password', 'remember_token'];
    protected $casts = ['email_verified_at' => 'datetime', 'last_login_at' => 'datetime', 'is_admin' => 'boolean', 'is_active' => 'boolean'];
    
    public function characters() { return $this->hasMany(Character::class); }
    public function warcoins() { return $this->hasOne(Warcoin::class); }
    public function warcoinTransactions() { return $this->hasMany(WarcoinTransaction::class); }
    public function shopOrders() { return $this->hasMany(ShopOrder::class); }
    public function bugReports() { return $this->hasMany(BugReport::class); }
    public function votes() { return $this->hasMany(Vote::class); }
    public function referrals() { return $this->hasMany(Referral::class, 'referrer_id'); }
    public function referredBy() { return $this->belongsTo(User::class, 'referred_by'); }
    
    public function getWarcoinBalance() { return $this->warcoins->amount ?? 0; }
    public function addWarcoins($amount, $description = null) {
        $warcoin = $this->warcoins()->firstOrCreate(['amount' => 0]);
        $warcoin->increment('amount', $amount);
        $this->warcoinTransactions()->create(['type' => 'earned', 'amount' => $amount, 'description' => $description ?? "Warcoins ajoutés"]);
        return $warcoin;
    }
    public function spendWarcoins($amount, $description = null) {
        $warcoin = $this->warcoins;
        if (!$warcoin || $warcoin->amount < $amount) return false;
        $warcoin->decrement('amount', $amount);
        $this->warcoinTransactions()->create(['type' => 'spent', 'amount' => -$amount, 'description' => $description ?? "Warcoins dépensés"]);
        return true;
    }
}`;

    // Tous les autres modèles complets
    const models = {
        'User.php': userModel,
        'Character.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;
class Character extends Model {
    protected $fillable = ['user_id', 'name', 'class', 'race', 'level', 'experience', 'guild', 'achievement_points', 'gear', 'last_login', 'online', 'total_time_played'];
    protected $casts = ['gear' => 'array', 'last_login' => 'datetime', 'online' => 'boolean'];
    public function user() { return $this->belongsTo(User::class); }
    public function getExperiencePercentage() { 
        $current = $this->getXpForLevel($this->level);
        $next = $this->getXpForLevel($this->level + 1);
        return min(100, max(0, ($this->experience - $current) / ($next - $current) * 100));
    }
    private function getXpForLevel($level) { return $level * $level * 100; }
}`,
        'Warcoin.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;
class Warcoin extends Model {
    protected $fillable = ['user_id', 'amount'];
    public function user() { return $this->belongsTo(User::class); }
}`,
        'WarcoinTransaction.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;
class WarcoinTransaction extends Model {
    protected $fillable = ['user_id', 'type', 'amount', 'description', 'metadata'];
    protected $casts = ['metadata' => 'array'];
    public function user() { return $this->belongsTo(User::class); }
}`,
        'News.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;
class News extends Model {
    protected $fillable = ['user_id', 'category_id', 'title', 'slug', 'excerpt', 'content', 'featured_image', 'published', 'published_at', 'views'];
    protected $casts = ['published' => 'boolean', 'published_at' => 'datetime'];
    public function author() { return $this->belongsTo(User::class, 'user_id'); }
    public function category() { return $this->belongsTo(NewsCategory::class); }
}`,
        'NewsCategory.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;  
class NewsCategory extends Model {
    protected $fillable = ['name', 'slug', 'color'];
    public function news() { return $this->hasMany(News::class, 'category_id'); }
}`,
        'ShopItem.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;
class ShopItem extends Model {
    protected $fillable = ['name', 'description', 'price', 'category', 'item_id', 'image', 'available', 'featured'];
    protected $casts = ['available' => 'boolean', 'featured' => 'boolean'];
    public function orders() { return $this->hasMany(ShopOrder::class); }
}`,
        'ShopOrder.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;
class ShopOrder extends Model {
    protected $fillable = ['user_id', 'shop_item_id', 'character_name', 'quantity', 'total_price', 'status', 'delivered_at'];
    protected $casts = ['delivered_at' => 'datetime'];
    public function user() { return $this->belongsTo(User::class); }
    public function shopItem() { return $this->belongsTo(ShopItem::class); }
}`,
        'BugReport.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;
class BugReport extends Model {
    protected $fillable = ['user_id', 'title', 'description', 'priority', 'category', 'status', 'admin_response', 'resolved_at'];
    protected $casts = ['resolved_at' => 'datetime'];
    public function user() { return $this->belongsTo(User::class); }
}`,
        'Vote.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;
class Vote extends Model {
    protected $fillable = ['user_id', 'site_name', 'reward_claimed', 'next_vote_at'];
    protected $casts = ['reward_claimed' => 'boolean', 'next_vote_at' => 'datetime'];
    public function user() { return $this->belongsTo(User::class); }
    public function canVote() { return now() >= $this->next_vote_at; }
}`,
        'Referral.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;
class Referral extends Model {
    protected $fillable = ['referrer_id', 'referred_id', 'reward_claimed'];
    protected $casts = ['reward_claimed' => 'boolean'];
    public function referrer() { return $this->belongsTo(User::class, 'referrer_id'); }
    public function referred() { return $this->belongsTo(User::class, 'referred_id'); }
}`
    };

    Object.entries(models).forEach(([filename, content]) => {
        fs.writeFileSync(path.join(backendPath, 'app/Models', filename), content);
    });

    logSuccess(`${Object.keys(models).length} modèles créés`);
}

/**
 * Créer toutes les migrations
 */
async function createAllMigrationsComplete(backendPath) {
    logStep('Migrations', 'Création migrations avec structure...');
    
    const migrationsPath = path.join(backendPath, 'database/migrations');
    const timestamp = Date.now();

    const migrations = {
        'extend_users_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;
return new class extends Migration {
    public function up() {
        Schema::table('users', function (Blueprint $table) {
            $table->string('google_id')->nullable(); $table->string('discord_id')->nullable(); $table->string('avatar')->nullable();
            $table->boolean('is_admin')->default(false); $table->boolean('is_active')->default(true); $table->timestamp('last_login_at')->nullable();
            $table->string('referral_code', 10)->unique()->nullable(); $table->unsignedBigInteger('referred_by')->nullable();
            $table->foreign('referred_by')->references('id')->on('users')->onDelete('set null');
        });
    }
    public function down() { Schema::table('users', function (Blueprint $table) { $table->dropForeign(['referred_by']); $table->dropColumn(['google_id', 'discord_id', 'avatar', 'is_admin', 'is_active', 'last_login_at', 'referral_code', 'referred_by']); }); }
};`,
        'create_characters_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration; use Illuminate\\Database\\Schema\\Blueprint; use Illuminate\\Support\\Facades\\Schema;
return new class extends Migration {
    public function up() { Schema::create('characters', function (Blueprint $table) { $table->id(); $table->foreignId('user_id')->constrained()->onDelete('cascade'); $table->string('name')->unique(); $table->string('class'); $table->string('race'); $table->integer('level')->default(1); $table->bigInteger('experience')->default(0); $table->string('guild')->nullable(); $table->integer('achievement_points')->default(0); $table->json('gear')->nullable(); $table->timestamp('last_login')->nullable(); $table->boolean('online')->default(false); $table->integer('total_time_played')->default(0); $table->timestamps(); $table->index(['user_id', 'name']); $table->index('level'); $table->index('online'); }); }
    public function down() { Schema::dropIfExists('characters'); }
};`,
        'create_warcoins_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration; use Illuminate\\Database\\Schema\\Blueprint; use Illuminate\\Support\\Facades\\Schema;
return new class extends Migration {
    public function up() { Schema::create('warcoins', function (Blueprint $table) { $table->id(); $table->foreignId('user_id')->constrained()->onDelete('cascade'); $table->integer('amount')->default(0); $table->timestamps(); $table->unique('user_id'); }); }
    public function down() { Schema::dropIfExists('warcoins'); }
};`,
        'create_warcoin_transactions_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration; use Illuminate\\Database\\Schema\\Blueprint; use Illuminate\\Support\\Facades\\Schema;
return new class extends Migration {
    public function up() { Schema::create('warcoin_transactions', function (Blueprint $table) { $table->id(); $table->foreignId('user_id')->constrained()->onDelete('cascade'); $table->enum('type', ['earned', 'spent', 'purchased', 'refunded']); $table->integer('amount'); $table->string('description'); $table->json('metadata')->nullable(); $table->timestamps(); $table->index(['user_id', 'type']); $table->index('created_at'); }); }
    public function down() { Schema::dropIfExists('warcoin_transactions'); }
};`,
        'create_news_categories_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration; use Illuminate\\Database\\Schema\\Blueprint; use Illuminate\\Support\\Facades\\Schema;
return new class extends Migration {
    public function up() { Schema::create('news_categories', function (Blueprint $table) { $table->id(); $table->string('name'); $table->string('slug')->unique(); $table->string('color')->default('#D4AF37'); $table->timestamps(); }); }
    public function down() { Schema::dropIfExists('news_categories'); }
};`,
        'create_news_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration; use Illuminate\\Database\\Schema\\Blueprint; use Illuminate\\Support\\Facades\\Schema;
return new class extends Migration {
    public function up() { Schema::create('news', function (Blueprint $table) { $table->id(); $table->foreignId('user_id')->constrained(); $table->foreignId('category_id')->constrained('news_categories'); $table->string('title'); $table->string('slug')->unique(); $table->text('excerpt'); $table->longText('content'); $table->string('featured_image')->nullable(); $table->boolean('published')->default(false); $table->timestamp('published_at')->nullable(); $table->integer('views')->default(0); $table->timestamps(); $table->index(['published', 'published_at']); $table->index('category_id'); $table->index('views'); }); }
    public function down() { Schema::dropIfExists('news'); }
};`,
        'create_shop_items_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration; use Illuminate\\Database\\Schema\\Blueprint; use Illuminate\\Support\\Facades\\Schema;
return new class extends Migration {
    public function up() { Schema::create('shop_items', function (Blueprint $table) { $table->id(); $table->string('name'); $table->text('description'); $table->integer('price'); $table->string('category'); $table->integer('item_id')->nullable(); $table->string('image')->nullable(); $table->boolean('available')->default(true); $table->boolean('featured')->default(false); $table->timestamps(); $table->index(['category', 'available']); $table->index('featured'); }); }
    public function down() { Schema::dropIfExists('shop_items'); }
};`,
        'create_shop_orders_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration; use Illuminate\\Database\\Schema\\Blueprint; use Illuminate\\Support\\Facades\\Schema;
return new class extends Migration {
    public function up() { Schema::create('shop_orders', function (Blueprint $table) { $table->id(); $table->foreignId('user_id')->constrained()->onDelete('cascade'); $table->foreignId('shop_item_id')->constrained()->onDelete('cascade'); $table->string('character_name'); $table->integer('quantity')->default(1); $table->integer('total_price'); $table->enum('status', ['pending', 'delivered', 'failed'])->default('pending'); $table->timestamp('delivered_at')->nullable(); $table->timestamps(); $table->index(['user_id', 'status']); $table->index('character_name'); }); }
    public function down() { Schema::dropIfExists('shop_orders'); }
};`,
        'create_bug_reports_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration; use Illuminate\\Database\\Schema\\Blueprint; use Illuminate\\Support\\Facades\\Schema;
return new class extends Migration {
    public function up() { Schema::create('bug_reports', function (Blueprint $table) { $table->id(); $table->foreignId('user_id')->constrained()->onDelete('cascade'); $table->string('title'); $table->longText('description'); $table->enum('priority', ['low', 'medium', 'high', 'critical'])->default('medium'); $table->enum('category', ['gameplay', 'quest', 'item', 'spell', 'npc', 'other'])->default('other'); $table->enum('status', ['open', 'in_progress', 'resolved', 'closed'])->default('open'); $table->longText('admin_response')->nullable(); $table->timestamp('resolved_at')->nullable(); $table->timestamps(); $table->index(['status', 'priority']); $table->index(['user_id', 'status']); }); }
    public function down() { Schema::dropIfExists('bug_reports'); }
};`,
        'create_votes_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration; use Illuminate\\Database\\Schema\\Blueprint; use Illuminate\\Support\\Facades\\Schema;
return new class extends Migration {
    public function up() { Schema::create('votes', function (Blueprint $table) { $table->id(); $table->foreignId('user_id')->constrained()->onDelete('cascade'); $table->string('site_name'); $table->boolean('reward_claimed')->default(false); $table->timestamp('next_vote_at'); $table->timestamps(); $table->unique(['user_id', 'site_name']); $table->index('next_vote_at'); }); }
    public function down() { Schema::dropIfExists('votes'); }
};`,
        'create_referrals_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration; use Illuminate\\Database\\Schema\\Blueprint; use Illuminate\\Support\\Facades\\Schema;
return new class extends Migration {
    public function up() { Schema::create('referrals', function (Blueprint $table) { $table->id(); $table->foreignId('referrer_id')->constrained('users')->onDelete('cascade'); $table->foreignId('referred_id')->constrained('users')->onDelete('cascade'); $table->boolean('reward_claimed')->default(false); $table->timestamps(); $table->unique(['referrer_id', 'referred_id']); }); }
    public function down() { Schema::dropIfExists('referrals'); }
};`
    };

    Object.entries(migrations).forEach(([filename, content], index) => {
        const migrationTimestamp = new Date(timestamp + (index * 1000)).toISOString().replace(/[-:T]/g, '').substring(0, 14);
        fs.writeFileSync(path.join(migrationsPath, `${migrationTimestamp}_${filename}`), content);
    });

    logSuccess(`${Object.keys(migrations).length} migrations créées`);
}

/**
 * Créer tous les contrôleurs
 */
async function createAllControllersComplete(backendPath) {
    logStep('Controllers', 'Création contrôleurs API complets...');
    
    const apiDir = path.join(backendPath, 'app/Http/Controllers/Api');
    if (!fs.existsSync(apiDir)) fs.mkdirSync(apiDir, { recursive: true });

    // AuthController complet avec OAuth
    const authController = `<?php
namespace App\\Http\\Controllers\\Api;
use App\\Http\\Controllers\\Controller;
use App\\Models\\User;
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\Hash;
use Illuminate\\Support\\Facades\\Auth;
use Illuminate\\Support\\Str;
use Laravel\\Socialite\\Facades\\Socialite;

class AuthController extends Controller {
    public function login(Request $request) {
        $request->validate(['email' => 'required|email', 'password' => 'required']);
        if (Auth::attempt($request->only('email', 'password'))) {
            $user = Auth::user();
            $user->update(['last_login_at' => now()]);
            return response()->json(['user' => $user->load(['warcoins', 'characters']), 'token' => $user->createToken('blackwars52')->plainTextToken]);
        }
        return response()->json(['message' => 'Identifiants invalides'], 401);
    }

    public function register(Request $request) {
        $request->validate(['name' => 'required|string|max:255', 'email' => 'required|string|email|max:255|unique:users', 'password' => 'required|string|min:8|confirmed', 'referral_code' => 'nullable|string|exists:users,referral_code']);
        $user = User::create(['name' => $request->name, 'email' => $request->email, 'password' => Hash::make($request->password), 'referral_code' => Str::upper(Str::random(8)), 'referred_by' => $request->referral_code ? User::where('referral_code', $request->referral_code)->first()?->id : null]);
        $startingWarcoins = 100;
        $user->warcoins()->create(['amount' => $startingWarcoins]);
        $user->warcoinTransactions()->create(['type' => 'earned', 'amount' => $startingWarcoins, 'description' => 'Bonus d\\'inscription']);
        if ($user->referred_by) {
            $referrer = User::find($user->referred_by);
            if ($referrer) {
                $referrer->addWarcoins(200, 'Bonus parrainage');
                $referrer->referrals()->create(['referred_id' => $user->id, 'reward_claimed' => true]);
            }
        }
        return response()->json(['user' => $user->load(['warcoins', 'characters']), 'token' => $user->createToken('blackwars52')->plainTextToken], 201);
    }

    public function logout(Request $request) { $request->user()->currentAccessToken()->delete(); return response()->json(['message' => 'Déconnecté avec succès']); }
    public function user(Request $request) { return response()->json($request->user()->load(['warcoins', 'characters', 'referrals'])); }

    public function googleRedirect() { return Socialite::driver('google')->redirect(); }
    public function googleCallback() {
        try {
            $googleUser = Socialite::driver('google')->user();
            $user = User::firstOrCreate(['email' => $googleUser->getEmail()], ['name' => $googleUser->getName(), 'google_id' => $googleUser->getId(), 'email_verified_at' => now(), 'referral_code' => Str::upper(Str::random(8)), 'avatar' => $googleUser->getAvatar()]);
            if ($user->wasRecentlyCreated) { $user->warcoins()->create(['amount' => 100]); $user->warcoinTransactions()->create(['type' => 'earned', 'amount' => 100, 'description' => 'Bonus d\\'inscription (Google)']); }
            $user->update(['last_login_at' => now()]);
            return redirect(env('FRONTEND_URL') . '/auth/callback?token=' . $user->createToken('blackwars52')->plainTextToken);
        } catch (\\Exception $e) { return redirect(env('FRONTEND_URL') . '/auth?error=oauth_failed'); }
    }

    public function discordRedirect() { return Socialite::driver('discord')->redirect(); }
    public function discordCallback() {
        try {
            $discordUser = Socialite::driver('discord')->user();
            $user = User::firstOrCreate(['email' => $discordUser->getEmail()], ['name' => $discordUser->getName(), 'discord_id' => $discordUser->getId(), 'email_verified_at' => now(), 'referral_code' => Str::upper(Str::random(8)), 'avatar' => $discordUser->getAvatar()]);
            if ($user->wasRecentlyCreated) { $user->warcoins()->create(['amount' => 100]); $user->warcoinTransactions()->create(['type' => 'earned', 'amount' => 100, 'description' => 'Bonus d\\'inscription (Discord)']); }
            $user->update(['last_login_at' => now()]);
            return redirect(env('FRONTEND_URL') . '/auth/callback?token=' . $user->createToken('blackwars52')->plainTextToken);
        } catch (\\Exception $e) { return redirect(env('FRONTEND_URL') . '/auth?error=oauth_failed'); }
    }

    public function allUsers(Request $request) {
        if (!$request->user()->is_admin) return response()->json(['message' => 'Accès non autorisé'], 403);
        return response()->json(User::with(['warcoins', 'characters'])->withCount(['characters', 'shopOrders', 'bugReports'])->paginate(20));
    }
}`;

    // Autres contrôleurs
    const controllers = {
        'AuthController.php': authController,
        'CharacterController.php': `<?php
namespace App\\Http\\Controllers\\Api;
use App\\Http\\Controllers\\Controller;
use App\\Models\\Character;
use Illuminate\\Http\\Request;

class CharacterController extends Controller {
    public function index(Request $request) { return response()->json($request->user()->characters); }
    public function store(Request $request) {
        $request->validate(['name' => 'required|string|unique:characters', 'class' => 'required|string', 'race' => 'required|string']);
        $character = $request->user()->characters()->create($request->only(['name', 'class', 'race']));
        return response()->json($character, 201);
    }
    public function show(Character $character) {
        if ($character->user_id !== auth()->id()) return response()->json(['message' => 'Non autorisé'], 403);
        return response()->json($character);
    }
    public function destroy(Character $character) {
        if ($character->user_id !== auth()->id()) return response()->json(['message' => 'Non autorisé'], 403);
        $character->delete();
        return response()->json(['message' => 'Personnage supprimé']);
    }
}`,
        'WarcoinController.php': `<?php
namespace App\\Http\\Controllers\\Api;
use App\\Http\\Controllers\\Controller;
use Illuminate\\Http\\Request;

class WarcoinController extends Controller {
    public function balance(Request $request) { return response()->json(['balance' => $request->user()->getWarcoinBalance()]); }
    public function transactions(Request $request) { return response()->json($request->user()->warcoinTransactions()->latest()->paginate(20)); }
    public function purchase(Request $request) {
        $request->validate(['amount' => 'required|integer|min:1']);
        $user = $request->user();
        $user->addWarcoins($request->amount, 'Achat de Warcoins');
        return response()->json(['message' => 'Warcoins ajoutés', 'new_balance' => $user->getWarcoinBalance()]);
    }
}`,
        'NewsController.php': `<?php
namespace App\\Http\\Controllers\\Api;
use App\\Http\\Controllers\\Controller;
use App\\Models\\News;
use Illuminate\\Http\\Request;

class NewsController extends Controller {
    public function index() { return response()->json(News::with(['author', 'category'])->where('published', true)->latest('published_at')->paginate(10)); }
    public function show($slug) {
        $news = News::with(['author', 'category'])->where('slug', $slug)->where('published', true)->firstOrFail();
        $news->increment('views');
        return response()->json($news);
    }
    public function store(Request $request) {
        if (!$request->user()->is_admin) return response()->json(['message' => 'Non autorisé'], 403);
        $request->validate(['title' => 'required|string', 'excerpt' => 'required|string', 'content' => 'required|string', 'category_id' => 'required|exists:news_categories,id']);
        $news = $request->user()->news()->create(array_merge($request->all(), ['slug' => \\Str::slug($request->title)]));
        return response()->json($news, 201);
    }
}`,
        'ShopController.php': `<?php
namespace App\\Http\\Controllers\\Api;
use App\\Http\\Controllers\\Controller;
use App\\Models\\ShopItem;
use Illuminate\\Http\\Request;

class ShopController extends Controller {
    public function items() { return response()->json(ShopItem::where('available', true)->get()); }
    public function purchase(Request $request) {
        $request->validate(['shop_item_id' => 'required|exists:shop_items,id', 'character_name' => 'required|string', 'quantity' => 'integer|min:1|max:10']);
        $item = ShopItem::findOrFail($request->shop_item_id);
        $user = $request->user();
        $totalPrice = $item->price * ($request->quantity ?? 1);
        if (!$user->spendWarcoins($totalPrice, "Achat: {$item->name}")) return response()->json(['message' => 'Warcoins insuffisants'], 400);
        $order = $user->shopOrders()->create(['shop_item_id' => $item->id, 'character_name' => $request->character_name, 'quantity' => $request->quantity ?? 1, 'total_price' => $totalPrice]);
        return response()->json(['message' => 'Commande créée', 'order' => $order], 201);
    }
    public function orders(Request $request) { return response()->json($request->user()->shopOrders()->with('shopItem')->latest()->paginate(10)); }
}`,
        'BugReportController.php': `<?php
namespace App\\Http\\Controllers\\Api;
use App\\Http\\Controllers\\Controller;
use App\\Models\\BugReport;
use Illuminate\\Http\\Request;

class BugReportController extends Controller {
    public function index(Request $request) { return response()->json($request->user()->bugReports()->latest()->paginate(10)); }
    public function store(Request $request) {
        $request->validate(['title' => 'required|string', 'description' => 'required|string', 'priority' => 'required|in:low,medium,high,critical', 'category' => 'required|in:gameplay,quest,item,spell,npc,other']);
        $bug = $request->user()->bugReports()->create($request->all());
        return response()->json($bug, 201);
    }
    public function adminIndex(Request $request) {
        if (!$request->user()->is_admin) return response()->json(['message' => 'Non autorisé'], 403);
        return response()->json(BugReport::with('user')->latest()->paginate(20));
    }
}`,
        'VoteController.php': `<?php
namespace App\\Http\\Controllers\\Api;
use App\\Http\\Controllers\\Controller;
use App\\Models\\Vote;
use Illuminate\\Http\\Request;

class VoteController extends Controller {
    public function index(Request $request) { return response()->json($request->user()->votes); }
    public function vote(Request $request) {
        $request->validate(['site_name' => 'required|string']);
        $user = $request->user();
        $vote = $user->votes()->firstOrCreate(['site_name' => $request->site_name], ['next_vote_at' => now()]);
        if ($vote->next_vote_at > now()) return response()->json(['message' => 'Vous devez attendre avant de voter à nouveau'], 400);
        $vote->update(['next_vote_at' => now()->addHours(12), 'reward_claimed' => true]);
        $user->addWarcoins(50, "Vote sur {$request->site_name}");
        return response()->json(['message' => 'Vote enregistré, 50 Warcoins ajoutés']);
    }
}`,
        'ReferralController.php': `<?php
namespace App\\Http\\Controllers\\Api;
use App\\Http\\Controllers\\Controller;
use Illuminate\\Http\\Request;

class ReferralController extends Controller {
    public function index(Request $request) { return response()->json($request->user()->referrals()->with('referred')->get()); }
    public function create(Request $request) {
        $user = $request->user();
        return response()->json(['referral_code' => $user->referral_code, 'referrals_count' => $user->referrals()->count()]);
    }
}`,
        'ServerController.php': `<?php
namespace App\\Http\\Controllers\\Api;
use App\\Http\\Controllers\\Controller;
use App\\Models\\Character;
use App\\Models\\User;
use Illuminate\\Http\\Request;

class ServerController extends Controller {
    public function status() {
        return response()->json(['online' => true, 'players_online' => Character::where('online', true)->count(), 'total_accounts' => User::count(), 'total_characters' => Character::count()]);
    }
    public function dashboard(Request $request) {
        if (!$request->user()->is_admin) return response()->json(['message' => 'Non autorisé'], 403);
        return response()->json(['users_count' => User::count(), 'characters_count' => Character::count(), 'online_players' => Character::where('online', true)->count(), 'recent_registrations' => User::where('created_at', '>=', now()->subDays(7))->count()]);
    }
}`
    };

    Object.entries(controllers).forEach(([filename, content]) => {
        fs.writeFileSync(path.join(apiDir, filename), content);
    });

    logSuccess(`${Object.keys(controllers).length} contrôleurs API créés`);
}

/**
 * Créer les routes API
 */
async function createAllRoutesComplete(backendPath) {
    logStep('Routes', 'Création routes API complètes...');
    
    const apiRoutes = `<?php
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\Route;
use App\\Http\\Controllers\\Api\\{AuthController, CharacterController, WarcoinController, NewsController, ShopController, BugReportController, ServerController, VoteController, ReferralController};

// Routes publiques
Route::get('/health', fn() => response()->json(['status' => 'ok', 'server' => 'Blackwars52', 'timestamp' => now()]));
Route::get('/server-status', [ServerController::class, 'status']);
Route::get('/news', [NewsController::class, 'index']);
Route::get('/news/{slug}', [NewsController::class, 'show']);
Route::get('/shop/items', [ShopController::class, 'items']);

// Auth routes
Route::prefix('auth')->group(function () {
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/register', [AuthController::class, 'register']);
    Route::get('/google', [AuthController::class, 'googleRedirect']);
    Route::get('/google/callback', [AuthController::class, 'googleCallback']);
    Route::get('/discord', [AuthController::class, 'discordRedirect']);
    Route::get('/discord/callback', [AuthController::class, 'discordCallback']);
});

// Routes protégées
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);
    Route::apiResource('characters', CharacterController::class);
    Route::prefix('warcoins')->group(function () {
        Route::get('/balance', [WarcoinController::class, 'balance']);
        Route::get('/transactions', [WarcoinController::class, 'transactions']);
        Route::post('/purchase', [WarcoinController::class, 'purchase']);
    });
    Route::prefix('shop')->group(function () {
        Route::post('/purchase', [ShopController::class, 'purchase']);
        Route::get('/orders', [ShopController::class, 'orders']);
    });
    Route::apiResource('bug-reports', BugReportController::class);
    Route::prefix('votes')->group(function () {
        Route::get('/', [VoteController::class, 'index']);
        Route::post('/vote', [VoteController::class, 'vote']);
    });
    Route::prefix('referrals')->group(function () {
        Route::get('/', [ReferralController::class, 'index']);
        Route::post('/', [ReferralController::class, 'create']);
    });
});

// Routes Admin
Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function () {
    Route::apiResource('news', NewsController::class)->except(['index', 'show']);
    Route::get('/stats/dashboard', [ServerController::class, 'dashboard']);
    Route::get('/users', [AuthController::class, 'allUsers']);
    Route::get('/bug-reports', [BugReportController::class, 'adminIndex']);
});`;

    fs.writeFileSync(path.join(backendPath, 'routes/api.php'), apiRoutes);
    logSuccess('Routes API créées');
}

/**
 * Créer les seeders
 */
async function createAllSeedersComplete(backendPath) {
    logStep('Seeders', 'Création seeders avec données...');
    
    const databaseSeeder = `<?php
namespace Database\\Seeders;
use Illuminate\\Database\\Seeder;
use App\\Models\\{User, NewsCategory, News, ShopItem};
use Illuminate\\Support\\Facades\\Hash;
use Illuminate\\Support\\Str;

class DatabaseSeeder extends Seeder {
    public function run() {
        // Admin user
        $admin = User::create(['name' => 'Admin Blackwars52', 'email' => 'admin@blackwars52.com', 'password' => Hash::make('AdminPass123!'), 'email_verified_at' => now(), 'is_admin' => true, 'referral_code' => Str::upper(Str::random(8))]);
        $admin->warcoins()->create(['amount' => 10000]);

        // News categories
        $categories = [['name' => 'Annonces', 'slug' => 'annonces', 'color' => '#D4AF37'], ['name' => 'Événements', 'slug' => 'evenements', 'color' => '#4CC9F0'], ['name' => 'Mises à jour', 'slug' => 'mises-a-jour', 'color' => '#FF6B35']];
        foreach ($categories as $cat) NewsCategory::create($cat);

        // Sample news
        News::create(['user_id' => $admin->id, 'category_id' => 1, 'title' => 'Bienvenue sur Blackwars52', 'slug' => 'bienvenue-blackwars52', 'excerpt' => 'Découvrez notre serveur WoW WotLK', 'content' => 'Bienvenue sur Blackwars52, le serveur World of Warcraft Wrath of the Lich King le plus épique !', 'published' => true, 'published_at' => now()]);

        // Shop items
        $items = [['name' => 'Monture Spectrale', 'description' => 'Une monture rapide et épique', 'price' => 500, 'category' => 'Montures', 'available' => true, 'featured' => true], ['name' => 'Épée Flamboyante', 'description' => 'Arme légendaire avec effets de feu', 'price' => 300, 'category' => 'Armes', 'available' => true], ['name' => 'Armure du Dragon', 'description' => 'Set d\\'armure complet épique', 'price' => 800, 'category' => 'Armures', 'available' => true, 'featured' => true]];
        foreach ($items as $item) ShopItem::create($item);

        // Test users
        for ($i = 1; $i <= 10; $i++) {
            $user = User::create(['name' => "Joueur{$i}", 'email' => "joueur{$i}@test.com", 'password' => Hash::make('password'), 'email_verified_at' => now(), 'referral_code' => Str::upper(Str::random(8))]);
            $user->warcoins()->create(['amount' => rand(50, 500)]);
        }
    }
}`;

    fs.writeFileSync(path.join(backendPath, 'database/seeders/DatabaseSeeder.php'), databaseSeeder);
    logSuccess('Seeders créés avec données de test');
}

/**
 * Configurer les middleware
 */
async function configureMiddlewareComplete(backendPath) {
    logStep('Middleware', 'Configuration middleware...');
    
    // Middleware Admin
    const adminMiddleware = `<?php
namespace App\\Http\\Middleware;
use Closure;
use Illuminate\\Http\\Request;

class AdminMiddleware {
    public function handle(Request $request, Closure $next) {
        if (!$request->user() || !$request->user()->is_admin) {
            return response()->json(['message' => 'Accès non autorisé'], 403);
        }
        return $next($request);
    }
}`;

    const middlewareDir = path.join(backendPath, 'app/Http/Middleware');
    fs.writeFileSync(path.join(middlewareDir, 'AdminMiddleware.php'), adminMiddleware);

    // Enregistrer le middleware
    const kernelPath = path.join(backendPath, 'app/Http/Kernel.php');
    let kernelContent = fs.readFileSync(kernelPath, 'utf8');
    if (!kernelContent.includes('admin')) {
        kernelContent = kernelContent.replace(
            'protected $middlewareAliases = [',
            `protected $middlewareAliases = [
        'admin' => \\App\\Http\\Middleware\\AdminMiddleware::class,`
        );
        fs.writeFileSync(kernelPath, kernelContent);
    }

    logSuccess('Middleware configurés');
}

/**
 * Fonction principale
 */
async function main() {
    await installEverything();
}

// Lancer l'installateur
if (require.main === module) {
    main();
}

module.exports = { main, readConfig };