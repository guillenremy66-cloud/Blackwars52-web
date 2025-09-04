#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Configuration des mises à jour SANS GIT
const UPDATE_CONFIG = {
  versionsPath: path.join(__dirname, '..', '..', 'versions'),
  preserveFiles: [
    '.env.local',
    '.env.production',
    'config/customizations.json',
    'public/images/custom/**/*'
  ],
  postUpdateCommands: [
    'npm install'
  ]
};

function getCurrentVersion() {
  try {
    const versionFile = path.join(__dirname, '..', 'config', 'version.json');
    if (fs.existsSync(versionFile)) {
      const versionData = JSON.parse(fs.readFileSync(versionFile, 'utf8'));
      return versionData.version;
    }
    return 'V3'; // Version par défaut
  } catch (e) {
    return 'V3';
  }
}

function checkVersionsFolder() {
  const versionsPath = UPDATE_CONFIG.versionsPath;
  if (!fs.existsSync(versionsPath)) {
    console.log('⚠️  Dossier versions non trouvé:', versionsPath);
    return false;
  }
  return true;
}

function getAvailableVersions() {
  const versionsPath = UPDATE_CONFIG.versionsPath;
  
  if (!fs.existsSync(versionsPath)) {
    return [];
  }
  
  return fs.readdirSync(versionsPath)
    .filter(dir => {
      const fullPath = path.join(versionsPath, dir);
      return fs.statSync(fullPath).isDirectory() && dir.startsWith('V');
    })
    .sort((a, b) => {
      const aNum = parseInt(a.substring(1));
      const bNum = parseInt(b.substring(1));
      return bNum - aNum;
    });
}

function getNewerVersions() {
  const availableVersions = getAvailableVersions();
  const currentVersion = getCurrentVersion();
  
  if (!currentVersion || currentVersion === 'unknown') {
    return availableVersions;
  }
  
  const currentNum = parseInt(currentVersion.substring(1));
  
  return availableVersions.filter(version => {
    const versionNum = parseInt(version.substring(1));
    return versionNum > currentNum;
  });
}

function createUpdateBranch() {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const branchName = `update-${timestamp}`;
  
  try {
    execSync(`git checkout -b ${branchName}`);
    console.log(`✅ Branche de mise à jour créée: ${branchName}`);
    return branchName;
  } catch (e) {
    console.error('❌ Impossible de créer la branche de mise à jour:', e.message);
    return null;
  }
}

function mergeUpdates() {
  try {
    console.log('🔄 Application des mises à jour...');
    execSync('git merge origin/main');
    console.log('✅ Mises à jour appliquées avec succès');
    return true;
  } catch (e) {
    console.error('❌ Conflit lors de la mise à jour:', e.message);
    console.log('\n💡 Résolution manuelle requise:');
    console.log('   1. Résolvez les conflits dans les fichiers affichés');
    console.log('   2. Exécutez: git add .');
    console.log('   3. Exécutez: git commit');
    console.log('   4. Exécutez: npm run update:post');
    return false;
  }
}

function runPostUpdateCommands() {
  console.log('\n🔄 Exécution des commandes post-mise à jour...');
  
  for (const command of UPDATE_CONFIG.postUpdateCommands) {
    try {
      console.log(`   Exécution: ${command}`);
      execSync(command, { stdio: 'inherit' });
    } catch (e) {
      console.error(`❌ Erreur lors de l'exécution de "${command}":`, e.message);
      return false;
    }
  }
  
  console.log('✅ Commandes post-mise à jour terminées');
  return true;
}

function validateUpdate() {
  console.log('\n🔍 Validation de la mise à jour...');
  
  // Vérifier que les fichiers essentiels existent
  const essentialFiles = [
    'package.json',
    'App.tsx',
    'styles/globals.css',
    'config/customizations.json'
  ];
  
  let isValid = true;
  
  for (const file of essentialFiles) {
    const filePath = path.join(__dirname, '..', file);
    if (!fs.existsSync(filePath)) {
      console.error(`❌ Fichier essentiel manquant: ${file}`);
      isValid = false;
    } else {
      console.log(`✅ ${file}`);
    }
  }
  
  if (isValid) {
    console.log('\n✅ Validation réussie!');
  } else {
    console.log('\n❌ Validation échouée. Vérifiez les fichiers manquants.');
  }
  
  return isValid;
}

async function performUpdate(options = {}) {
  const { dryRun = false, skipBackup = false } = options;
  
  console.log('🚀 Blackwars52 - Gestionnaire de mise à jour (Sans Git)\n');
  console.log(`📦 Version actuelle: ${getCurrentVersion()}`);
  
  // Vérifier le dossier versions
  if (!checkVersionsFolder()) {
    console.log('❌ Impossible de continuer sans le dossier versions.');
    console.log('💡 Assurez-vous que le dossier Web-blacwars52/versions/ existe.');
    return;
  }
  
  // Vérifier les mises à jour disponibles
  const newerVersions = getNewerVersions();
  if (newerVersions.length === 0) {
    console.log('✅ Aucune mise à jour disponible.');
    console.log('📋 Toutes les versions sont à jour.');
    return;
  }
  
  const latestVersion = newerVersions[0];
  console.log(`🔄 Mise à jour disponible: ${getCurrentVersion()} → ${latestVersion}`);
  console.log(`📦 ${newerVersions.length} version(s) plus récente(s) trouvée(s)`);
  
  if (dryRun) {
    console.log('\n🧪 Mode simulation - Aucune modification réelle effectuée');
    console.log(`Versions disponibles: ${newerVersions.join(', ')}`);
    return;
  }
  
  try {
    // Sauvegarde des configurations
    if (!skipBackup) {
      console.log('\n💾 Sauvegarde des configurations...');
      const backupScript = require('./backup-config.js');
      const backupDir = await backupScript.main();
      console.log(`📁 Sauvegarde créée: ${path.basename(backupDir)}`);
    }
    
    // Utiliser le gestionnaire de versions pour l'installation
    console.log('\n🔄 Lancement du gestionnaire de versions...');
    const versionManager = require('./version-manager.js');
    await versionManager.installVersion();
    
    console.log('\n🎉 Mise à jour terminée avec succès!');
    console.log('\n💡 Prochaines étapes:');
    console.log('   • npm install                # Mettre à jour les dépendances');
    console.log('   • npm run dev                # Redémarrer le serveur');
    console.log('   • Tester les nouvelles fonctionnalités');
    console.log('   • Vérifier vos personnalisations');
    
  } catch (error) {
    console.error('\n❌ Erreur lors de la mise à jour:', error.message);
    console.log('\n🔄 Pour restaurer manuellement:');
    console.log('   1. npm run restore:config');
    console.log('   2. Vérifier les sauvegardes dans ./backups/');
  }
}

// Interface CLI
function main() {
  const args = process.argv.slice(2);
  const options = {};
  
  for (const arg of args) {
    switch (arg) {
      case '--dry-run':
        options.dryRun = true;
        break;
      case '--skip-backup':
        options.skipBackup = true;
        break;
      case '--help':
        console.log(`
🚀 Blackwars52 - Gestionnaire de mise à jour (Sans Git)

Usage: node scripts/update-manager.js [options]

Options:
  --dry-run      Simulation sans modifications réelles
  --skip-backup  Ignorer la sauvegarde automatique
  --help         Afficher cette aide

Structure attendue:
  Web-blacwars52/
  ├── versions/
  │   ├── V1/          # Version 1
  │   ├── V2/          # Version 2  
  │   ├── V3/          # Version 3 (actuelle)
  │   └── V4/          # Version 4 (nouvelle)
  └── current/         # Dossier de travail actuel

Scripts npm disponibles:
  npm run update:check    Vérifier mises à jour disponibles
  npm run update:full     Mise à jour complète automatique
  npm run version:install Installer une version depuis versions/
        `);
        return;
    }
  }
  
  performUpdate(options).catch(console.error);
}

if (require.main === module) {
  main();
}

module.exports = { performUpdate, getCurrentVersion, getNewerVersions, getAvailableVersions };