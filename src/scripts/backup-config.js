#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Fichiers à sauvegarder lors des mises à jour
const CONFIG_FILES = [
  '.env.local',
  '.env.production',
  'config/customizations.json',
  'lib/env.ts',
  'utils/constants.ts',
  'styles/globals.css' // Pour les couleurs personnalisées
];

// Dossiers à sauvegarder (personnalisations utilisateur)
const CUSTOM_DIRS = [
  'assets/custom',
  'public/images/custom',
  'config/custom'
];

// Configuration pour système sans Git
const BACKUP_CONFIG = {
  versionsPath: '../versions', // Chemin vers le dossier versions parent
  currentVersion: 'V3', // Version actuelle (à mettre à jour)
  backupLocation: './backups'
};

function createBackupDir() {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupDir = path.join(__dirname, '..', 'backups', `backup-${timestamp}`);
  
  if (!fs.existsSync(path.dirname(backupDir))) {
    fs.mkdirSync(path.dirname(backupDir), { recursive: true });
  }
  
  fs.mkdirSync(backupDir, { recursive: true });
  return backupDir;
}

function backupFile(filePath, backupDir) {
  const fullPath = path.join(__dirname, '..', filePath);
  
  if (fs.existsSync(fullPath)) {
    const backupPath = path.join(backupDir, filePath);
    const backupDirPath = path.dirname(backupPath);
    
    if (!fs.existsSync(backupDirPath)) {
      fs.mkdirSync(backupDirPath, { recursive: true });
    }
    
    fs.copyFileSync(fullPath, backupPath);
    console.log(`✅ Sauvegardé: ${filePath}`);
    return true;
  } else {
    console.log(`⚠️  Fichier non trouvé: ${filePath}`);
    return false;
  }
}

function backupDirectory(dirPath, backupDir) {
  const fullPath = path.join(__dirname, '..', dirPath);
  
  if (fs.existsSync(fullPath)) {
    const backupPath = path.join(backupDir, dirPath);
    
    // Copie récursive du dossier
    function copyRecursive(src, dest) {
      if (!fs.existsSync(dest)) {
        fs.mkdirSync(dest, { recursive: true });
      }
      
      const items = fs.readdirSync(src);
      
      for (const item of items) {
        const srcPath = path.join(src, item);
        const destPath = path.join(dest, item);
        
        if (fs.statSync(srcPath).isDirectory()) {
          copyRecursive(srcPath, destPath);
        } else {
          fs.copyFileSync(srcPath, destPath);
        }
      }
    }
    
    copyRecursive(fullPath, backupPath);
    console.log(`✅ Dossier sauvegardé: ${dirPath}`);
    return true;
  } else {
    console.log(`⚠️  Dossier non trouvé: ${dirPath}`);
    return false;
  }
}

function createBackupManifest(backupDir, backedUpFiles, backedUpDirs) {
  const manifest = {
    timestamp: new Date().toISOString(),
    version: require('../package.json').version,
    files: backedUpFiles,
    directories: backedUpDirs,
    customizations: fs.existsSync(path.join(__dirname, '..', 'config/customizations.json')) ?
      JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'config/customizations.json'), 'utf8')) : null
  };
  
  fs.writeFileSync(
    path.join(backupDir, 'backup-manifest.json'),
    JSON.stringify(manifest, null, 2)
  );
}

async function main() {
  console.log('🔄 Début de la sauvegarde des configurations...\n');
  
  const backupDir = createBackupDir();
  const backedUpFiles = [];
  const backedUpDirs = [];
  
  // Sauvegarde des fichiers de configuration
  console.log('📁 Sauvegarde des fichiers de configuration:');
  for (const file of CONFIG_FILES) {
    if (backupFile(file, backupDir)) {
      backedUpFiles.push(file);
    }
  }
  
  console.log('\n📁 Sauvegarde des dossiers personnalisés:');
  for (const dir of CUSTOM_DIRS) {
    if (backupDirectory(dir, backupDir)) {
      backedUpDirs.push(dir);
    }
  }
  
  // Créer le manifeste de sauvegarde
  createBackupManifest(backupDir, backedUpFiles, backedUpDirs);
  
  console.log(`\n✅ Sauvegarde terminée dans: ${backupDir}`);
  console.log(`📋 Fichiers sauvegardés: ${backedUpFiles.length}`);
  console.log(`📋 Dossiers sauvegardés: ${backedUpDirs.length}`);
  
  // Mettre à jour le fichier de configuration avec l'info de sauvegarde
  const customizationsPath = path.join(__dirname, '..', 'config/customizations.json');
  if (fs.existsSync(customizationsPath)) {
    const config = JSON.parse(fs.readFileSync(customizationsPath, 'utf8'));
    config.backupInfo.lastBackup = new Date().toISOString();
    config.backupInfo.backupLocation = backupDir;
    fs.writeFileSync(customizationsPath, JSON.stringify(config, null, 2));
  }
  
  return backupDir;
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = { main, backupFile, backupDirectory };