#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

// Configuration du gestionnaire de versions sans Git
const VERSION_CONFIG = {
  versionsBasePath: path.join(__dirname, '..', '..', 'versions'), // Web-blacwars52/versions/
  currentVersionFile: path.join(__dirname, '..', 'config', 'version.json'),
  backupLocation: path.join(__dirname, '..', 'backups')
};

function getCurrentVersion() {
  try {
    const versionFile = VERSION_CONFIG.currentVersionFile;
    
    if (fs.existsSync(versionFile)) {
      const versionData = JSON.parse(fs.readFileSync(versionFile, 'utf8'));
      return versionData.version;
    } else {
      // Créer le fichier version s'il n'existe pas
      const defaultVersion = { version: 'V3', installed: new Date().toISOString() };
      fs.writeFileSync(versionFile, JSON.stringify(defaultVersion, null, 2));
      return 'V3';
    }
  } catch (e) {
    console.error('Erreur lors de la lecture de la version:', e.message);
    return 'V3'; // Version par défaut
  }
}

function setCurrentVersion(version) {
  try {
    const versionData = {
      version: version,
      installed: new Date().toISOString(),
      previousVersion: getCurrentVersion()
    };
    
    fs.writeFileSync(VERSION_CONFIG.currentVersionFile, JSON.stringify(versionData, null, 2));
    console.log(`✅ Version mise à jour: ${version}`);
    return true;
  } catch (e) {
    console.error('❌ Erreur lors de la mise à jour de la version:', e.message);
    return false;
  }
}

function listAvailableVersions() {
  const versionsPath = VERSION_CONFIG.versionsBasePath;
  
  if (!fs.existsSync(versionsPath)) {
    console.log('⚠️  Dossier versions non trouvé:', versionsPath);
    return [];
  }
  
  const versions = fs.readdirSync(versionsPath)
    .filter(dir => {
      const fullPath = path.join(versionsPath, dir);
      return fs.statSync(fullPath).isDirectory() && dir.startsWith('V');
    })
    .sort((a, b) => {
      // Tri par numéro de version (V1, V2, V3, etc.)
      const aNum = parseInt(a.substring(1));
      const bNum = parseInt(b.substring(1));
      return bNum - aNum; // Plus récent en premier
    });
  
  return versions.map(version => {
    const versionPath = path.join(versionsPath, version);
    const packageJsonPath = path.join(versionPath, 'package.json');
    
    let versionInfo = {
      name: version,
      path: versionPath,
      date: null,
      description: null
    };
    
    // Essayer de lire les infos depuis package.json
    if (fs.existsSync(packageJsonPath)) {
      try {
        const packageData = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
        versionInfo.description = packageData.description || 'Version Blackwars52';
      } catch (e) {
        // Ignorer les erreurs de lecture
      }
    }
    
    // Date de modification du dossier
    try {
      const stats = fs.statSync(versionPath);
      versionInfo.date = stats.mtime;
    } catch (e) {
      // Ignorer les erreurs
    }
    
    return versionInfo;
  });
}

function copyVersion(sourceVersion, targetPath) {
  const sourcePath = path.join(VERSION_CONFIG.versionsBasePath, sourceVersion);
  
  if (!fs.existsSync(sourcePath)) {
    throw new Error(`Version source non trouvée: ${sourcePath}`);
  }
  
  console.log(`📁 Copie de ${sourceVersion} vers ${targetPath}...`);
  
  // Fonction de copie récursive
  function copyRecursive(src, dest, excludeDirs = ['node_modules', 'dist', '.git', 'backups']) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    
    const items = fs.readdirSync(src);
    let copiedFiles = 0;
    
    for (const item of items) {
      const srcPath = path.join(src, item);
      const destPath = path.join(dest, item);
      const stats = fs.statSync(srcPath);
      
      if (stats.isDirectory()) {
        // Ignorer certains dossiers
        if (excludeDirs.includes(item)) {
          console.log(`⏭️  Ignoré: ${item}/`);
          continue;
        }
        
        copiedFiles += copyRecursive(srcPath, destPath, excludeDirs);
      } else {
        fs.copyFileSync(srcPath, destPath);
        copiedFiles++;
      }
    }
    
    return copiedFiles;
  }
  
  const copiedFiles = copyRecursive(sourcePath, targetPath);
  console.log(`✅ ${copiedFiles} fichiers copiés`);
  
  return copiedFiles;
}

async function selectVersion() {
  const versions = listAvailableVersions();
  
  if (versions.length === 0) {
    console.log('❌ Aucune version trouvée dans le dossier versions.');
    return null;
  }
  
  const currentVersion = getCurrentVersion();
  
  console.log(`\n📦 Version actuelle: ${currentVersion}`);
  console.log('\n📋 Versions disponibles:');
  
  versions.forEach((version, index) => {
    const isCurrent = version.name === currentVersion;
    const dateStr = version.date ? version.date.toLocaleDateString('fr-FR') : 'Date inconnue';
    const currentFlag = isCurrent ? ' (ACTUELLE)' : '';
    
    console.log(`${index + 1}. ${version.name}${currentFlag} - ${dateStr}`);
    if (version.description) {
      console.log(`   ${version.description}`);
    }
  });
  
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  
  return new Promise((resolve) => {
    rl.question('\nChoisissez une version (numéro): ', (answer) => {
      rl.close();
      
      const index = parseInt(answer) - 1;
      if (index >= 0 && index < versions.length) {
        resolve(versions[index]);
      } else {
        console.log('❌ Sélection invalide.');
        resolve(null);
      }
    });
  });
}

async function installVersion() {
  console.log('🔄 Installation d\'une nouvelle version...\n');
  
  const selectedVersion = await selectVersion();
  if (!selectedVersion) {
    return;
  }
  
  const projectRoot = path.join(__dirname, '..');
  const currentVersion = getCurrentVersion();
  
  // Vérifier si c'est la même version
  if (selectedVersion.name === currentVersion) {
    console.log('⚠️  Cette version est déjà installée.');
    
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
    
    const reinstall = await new Promise((resolve) => {
      rl.question('Voulez-vous réinstaller cette version? (y/n): ', (answer) => {
        rl.close();
        resolve(answer.toLowerCase() === 'y' || answer.toLowerCase() === 'yes');
      });
    });
    
    if (!reinstall) {
      console.log('👋 Installation annulée.');
      return;
    }
  }
  
  try {
    // Sauvegarder les configurations actuelles
    console.log('💾 Sauvegarde des configurations...');
    const backupScript = require('./backup-config.js');
    const backupDir = await backupScript.main();
    
    // Copier la nouvelle version
    console.log(`\n📦 Installation de ${selectedVersion.name}...`);
    const copiedFiles = copyVersion(selectedVersion.name, projectRoot);
    
    // Restaurer les configurations
    console.log('\n🔄 Restauration des configurations...');
    const restoreScript = require('./restore-config.js');
    await restoreScript.main(backupDir);
    
    // Mettre à jour la version actuelle
    setCurrentVersion(selectedVersion.name);
    
    console.log(`\n🎉 Installation de ${selectedVersion.name} terminée avec succès!`);
    console.log('\n📋 Prochaines étapes:');
    console.log('   1. npm install              # Mettre à jour les dépendances');
    console.log('   2. npm run dev              # Lancer le serveur de développement');
    console.log('   3. Vérifier les personnalisations');
    
  } catch (error) {
    console.error('\n❌ Erreur lors de l\'installation:', error.message);
  }
}

async function createVersionInfo() {
  console.log('📝 Création des informations de version...\n');
  
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  
  const versionName = await new Promise((resolve) => {
    rl.question('Nom de la version (ex: V4): ', (answer) => {
      resolve(answer.trim());
    });
  });
  
  const description = await new Promise((resolve) => {
    rl.question('Description de la version: ', (answer) => {
      resolve(answer.trim());
    });
  });
  
  rl.close();
  
  // Créer le fichier version.json pour cette version
  const versionInfo = {
    version: versionName,
    description: description,
    created: new Date().toISOString(),
    features: [
      'Interface utilisateur Blackwars52',
      'Design Wrath of the Lich King',
      'Panel Admin complet',
      'Panel Client complet',
      'Système Warcoin'
    ]
  };
  
  const versionPath = path.join(__dirname, '..', 'config', 'current-version.json');
  fs.writeFileSync(versionPath, JSON.stringify(versionInfo, null, 2));
  
  console.log(`✅ Informations de version créées: ${versionName}`);
  console.log(`📝 Description: ${description}`);
  
  return versionInfo;
}

function showVersionInfo() {
  const currentVersion = getCurrentVersion();
  const versions = listAvailableVersions();
  
  console.log('📦 Informations sur les versions\n');
  console.log(`🎯 Version actuelle: ${currentVersion}`);
  console.log(`📁 Dossier versions: ${VERSION_CONFIG.versionsBasePath}`);
  console.log(`💾 Dossier sauvegardes: ${VERSION_CONFIG.backupLocation}`);
  
  console.log(`\n📋 Versions disponibles (${versions.length}):`);
  versions.forEach(version => {
    const isCurrent = version.name === currentVersion;
    const flag = isCurrent ? ' ← ACTUELLE' : '';
    console.log(`   • ${version.name}${flag}`);
  });
}

// Interface CLI
async function main() {
  const args = process.argv.slice(2);
  const command = args[0];
  
  switch (command) {
    case 'install':
      await installVersion();
      break;
      
    case 'list':
    case 'ls':
      showVersionInfo();
      break;
      
    case 'current':
      console.log(`Version actuelle: ${getCurrentVersion()}`);
      break;
      
    case 'create-info':
      await createVersionInfo();
      break;
      
    case 'help':
    case '--help':
    case '-h':
    default:
      console.log(`
🎮 Blackwars52 - Gestionnaire de Versions (Sans Git)

Usage: node scripts/version-manager.js [commande]

Commandes:
  install        Installer une version depuis le dossier versions/
  list, ls       Lister toutes les versions disponibles
  current        Afficher la version actuelle
  create-info    Créer les informations pour la version actuelle
  help           Afficher cette aide

Structure attendue:
  Web-blacwars52/
  ├── versions/
  │   ├── V1/          # Version 1
  │   ├── V2/          # Version 2  
  │   ├── V3/          # Version 3 (actuelle)
  │   └── V4/          # Version 4 (future)
  └── current/         # Version actuellement utilisée

Exemples:
  node scripts/version-manager.js install    # Installer une nouvelle version
  node scripts/version-manager.js list       # Voir les versions disponibles
  node scripts/version-manager.js current    # Version actuelle
      `);
      break;
  }
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = { 
  getCurrentVersion, 
  setCurrentVersion, 
  listAvailableVersions, 
  installVersion,
  copyVersion
};