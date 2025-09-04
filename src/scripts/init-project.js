#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

// Configuration par défaut
const DEFAULT_CONFIG = {
  branding: {
    serverName: "Blackwars52",
    tagline: "L'aventure épique vous attend",
    discordInvite: "https://discord.gg/blackwars52",
    logoUrl: "/images/logo.png"
  },
  colors: {
    primaryGold: "#D4AF37",
    secondaryIceBlue: "#4CC9F0",
    backgroundDark: "#0B0B0F",
    cardDark: "#171B25",
    borderDark: "#2A3441"
  },
  serverInfo: {
    version: "3.3.5a",
    maxLevel: 80,
    rates: {
      xp: "x5",
      gold: "x3",
      drop: "x2"
    },
    playerCap: 5000
  },
  features: {
    enableVoteRewards: true,
    enableReferralSystem: true,
    enableBugTracker: true,
    enableShop: true,
    enableWarcoins: true,
    maintenanceMode: false
  }
};

function createInterface() {
  return readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
}

async function askQuestion(rl, question, defaultValue = '') {
  return new Promise((resolve) => {
    const prompt = defaultValue ? `${question} (${defaultValue}): ` : `${question}: `;
    rl.question(prompt, (answer) => {
      resolve(answer.trim() || defaultValue);
    });
  });
}

async function setupBranding(rl) {
  console.log('\n🎨 Configuration du branding');
  console.log('─'.repeat(40));
  
  const branding = {
    serverName: await askQuestion(rl, 'Nom du serveur', DEFAULT_CONFIG.branding.serverName),
    tagline: await askQuestion(rl, 'Slogan/Tagline', DEFAULT_CONFIG.branding.tagline),
    discordInvite: await askQuestion(rl, 'Lien Discord', DEFAULT_CONFIG.branding.discordInvite),
  };
  
  return branding;
}

async function setupServerInfo(rl) {
  console.log('\n⚙️ Configuration du serveur');
  console.log('─'.repeat(40));
  
  const serverInfo = {
    version: await askQuestion(rl, 'Version WoW', DEFAULT_CONFIG.serverInfo.version),
    maxLevel: parseInt(await askQuestion(rl, 'Niveau maximum', DEFAULT_CONFIG.serverInfo.maxLevel.toString())),
    playerCap: parseInt(await askQuestion(rl, 'Limite de joueurs', DEFAULT_CONFIG.serverInfo.playerCap.toString())),
    rates: {
      xp: await askQuestion(rl, 'Taux XP (ex: x5)', DEFAULT_CONFIG.serverInfo.rates.xp),
      gold: await askQuestion(rl, 'Taux Gold (ex: x3)', DEFAULT_CONFIG.serverInfo.rates.gold),
      drop: await askQuestion(rl, 'Taux Drop (ex: x2)', DEFAULT_CONFIG.serverInfo.rates.drop),
    }
  };
  
  return serverInfo;
}

async function setupFeatures(rl) {
  console.log('\n🔧 Configuration des fonctionnalités');
  console.log('─'.repeat(40));
  
  const features = {};
  
  for (const [feature, defaultValue] of Object.entries(DEFAULT_CONFIG.features)) {
    if (feature === 'maintenanceMode') continue; // Skip maintenance mode in setup
    
    const featureName = feature.replace('enable', '').replace(/([A-Z])/g, ' $1').trim();
    const answer = await askQuestion(rl, `Activer ${featureName}? (y/n)`, defaultValue ? 'y' : 'n');
    features[feature] = answer.toLowerCase() === 'y' || answer.toLowerCase() === 'yes';
  }
  
  features.maintenanceMode = false; // Always start with maintenance mode off
  
  return features;
}

async function setupEnvironment(rl) {
  console.log('\n🌐 Configuration de l\'environnement');
  console.log('─'.repeat(40));
  
  const apiUrl = await askQuestion(rl, 'URL de l\'API backend', 'http://localhost:8000/api');
  const baseUrl = await askQuestion(rl, 'URL de base backend', 'http://localhost:8000');
  const wowServerHost = await askQuestion(rl, 'Host du serveur WoW', 'login.blackwars52.com');
  
  return {
    apiUrl,
    baseUrl,
    wowServerHost
  };
}

function generateEnvFile(config) {
  const envContent = `# Blackwars52 Frontend Configuration
# Généré automatiquement le ${new Date().toISOString()}

# API Backend Laravel
REACT_APP_API_URL=${config.apiUrl}
REACT_APP_BASE_URL=${config.baseUrl}

# Application Settings
REACT_APP_SITE_NAME=${config.branding.serverName}
REACT_APP_SITE_DESCRIPTION=Serveur privé WoW WotLK

# Game Server Info
REACT_APP_WOW_SERVER_HOST=${config.wowServerHost}
REACT_APP_WOW_SERVER_VERSION=${config.serverInfo.version}

# OAuth (à configurer plus tard)
REACT_APP_GOOGLE_CLIENT_ID=
REACT_APP_DISCORD_CLIENT_ID=

# Environment
NODE_ENV=development
`;

  return envContent;
}

function createDirectories() {
  const dirs = [
    'config',
    'backups',
    'assets/custom',
    'public/images/custom',
    'config/custom'
  ];
  
  console.log('\n📁 Création des dossiers...');
  
  for (const dir of dirs) {
    const fullPath = path.join(__dirname, '..', dir);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
      console.log(`✅ Créé: ${dir}`);
    } else {
      console.log(`ℹ️  Existe déjà: ${dir}`);
    }
  }
}

function saveConfiguration(customizations, envConfig) {
  const configPath = path.join(__dirname, '..', 'config', 'customizations.json');
  const envPath = path.join(__dirname, '..', '.env.local');
  
  // Configuration personnalisée
  const fullConfig = {
    version: "1.0.0",
    lastUpdate: new Date().toISOString(),
    customizations: {
      branding: customizations.branding,
      colors: DEFAULT_CONFIG.colors, // Couleurs par défaut, modifiables après
      features: customizations.features,
      serverInfo: customizations.serverInfo,
      content: {
        heroTitle: "Rejoignez l'aventure épique",
        heroSubtitle: `Explorez Norfendre sur ${customizations.branding.serverName}`,
        newsCategories: ["Actualités", "Mises à jour", "Événements", "Maintenance"],
        shopCategories: ["Montures", "Équipements", "Consommables", "Cosmétiques"]
      },
      integrations: {
        googleAnalytics: "",
        discordWebhook: "",
        paymentProvider: "stripe",
        emailProvider: "smtp"
      }
    },
    backupInfo: {
      lastBackup: null,
      backupLocation: "./backups/",
      autoBackup: true
    }
  };
  
  // Sauvegarder la configuration
  fs.writeFileSync(configPath, JSON.stringify(fullConfig, null, 2));
  console.log(`✅ Configuration sauvegardée: config/customizations.json`);
  
  // Générer le fichier .env.local
  const envContent = generateEnvFile({
    ...envConfig,
    branding: customizations.branding,
    serverInfo: customizations.serverInfo
  });
  
  fs.writeFileSync(envPath, envContent);
  console.log(`✅ Variables d'environnement créées: .env.local`);
}

function displaySummary(config) {
  console.log('\n🎉 Configuration terminée !');
  console.log('═'.repeat(50));
  console.log(`📝 Serveur: ${config.branding.serverName}`);
  console.log(`🏷️  Slogan: ${config.branding.tagline}`);
  console.log(`⚙️  Version WoW: ${config.serverInfo.version}`);
  console.log(`📈 Taux XP: ${config.serverInfo.rates.xp}`);
  console.log(`👥 Limite joueurs: ${config.serverInfo.playerCap}`);
  
  const enabledFeatures = Object.entries(config.features)
    .filter(([key, value]) => value && key !== 'maintenanceMode')
    .map(([key]) => key.replace('enable', ''));
  
  console.log(`🔧 Fonctionnalités: ${enabledFeatures.join(', ')}`);
  
  console.log('\n📋 Prochaines étapes:');
  console.log('   1. npm install           # Installer les dépendances');
  console.log('   2. npm run dev           # Lancer le serveur de développement');
  console.log('   3. Configurer OAuth      # Dans .env.local');
  console.log('   4. Personnaliser styles  # Dans styles/globals.css');
  console.log('\n💡 Conseils:');
  console.log('   • Éditez config/customizations.json pour plus d\'options');
  console.log('   • Utilisez npm run backup:config avant les modifications');
  console.log('   • Consultez VERSIONING-GUIDE.md pour les mises à jour');
}

async function main() {
  console.log('🚀 Initialisation du projet Blackwars52');
  console.log('═'.repeat(50));
  console.log('Ce script va configurer votre serveur personnalisé.\n');
  
  const rl = createInterface();
  
  try {
    // Vérifier si déjà configuré
    const configPath = path.join(__dirname, '..', 'config', 'customizations.json');
    if (fs.existsSync(configPath)) {
      const override = await askQuestion(rl, 'Configuration existante détectée. Écraser? (y/n)', 'n');
      if (override.toLowerCase() !== 'y' && override.toLowerCase() !== 'yes') {
        console.log('👋 Configuration annulée.');
        rl.close();
        return;
      }
    }
    
    // Configuration étape par étape
    const branding = await setupBranding(rl);
    const serverInfo = await setupServerInfo(rl);
    const features = await setupFeatures(rl);
    const envConfig = await setupEnvironment(rl);
    
    // Création des dossiers nécessaires
    createDirectories();
    
    // Sauvegarde de la configuration
    const customizations = { branding, serverInfo, features };
    saveConfiguration(customizations, envConfig);
    
    // Résumé final
    displaySummary(customizations);
    
  } catch (error) {
    console.error('❌ Erreur lors de l\'initialisation:', error.message);
  } finally {
    rl.close();
  }
}

if (require.main === module) {
  main();
}

module.exports = { main };