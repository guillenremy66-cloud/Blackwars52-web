#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

function getLatestBackup() {
  const backupsDir = path.join(__dirname, '..', 'backups');
  
  if (!fs.existsSync(backupsDir)) {
    return null;
  }
  
  const backups = fs.readdirSync(backupsDir)
    .filter(dir => dir.startsWith('backup-'))
    .sort()
    .reverse();
  
  return backups.length > 0 ? path.join(backupsDir, backups[0]) : null;
}

function listAvailableBackups() {
  const backupsDir = path.join(__dirname, '..', 'backups');
  
  if (!fs.existsSync(backupsDir)) {
    return [];
  }
  
  return fs.readdirSync(backupsDir)
    .filter(dir => dir.startsWith('backup-'))
    .map(dir => {
      const manifestPath = path.join(backupsDir, dir, 'backup-manifest.json');
      let manifest = null;
      
      if (fs.existsSync(manifestPath)) {
        try {
          manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
        } catch (e) {
          console.warn(`⚠️  Impossible de lire le manifeste: ${manifestPath}`);
        }
      }
      
      return {
        dir: path.join(backupsDir, dir),
        name: dir,
        manifest
      };
    })
    .sort((a, b) => b.name.localeCompare(a.name)); // Plus récent en premier
}

function restoreFile(backupFilePath, targetPath) {
  if (fs.existsSync(backupFilePath)) {
    const targetDir = path.dirname(targetPath);
    
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }
    
    fs.copyFileSync(backupFilePath, targetPath);
    console.log(`✅ Restauré: ${path.relative(path.join(__dirname, '..'), targetPath)}`);
    return true;
  } else {
    console.log(`⚠️  Fichier de sauvegarde non trouvé: ${backupFilePath}`);
    return false;
  }
}

function restoreDirectory(backupDirPath, targetPath) {
  if (fs.existsSync(backupDirPath)) {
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
    
    copyRecursive(backupDirPath, targetPath);
    console.log(`✅ Dossier restauré: ${path.relative(path.join(__dirname, '..'), targetPath)}`);
    return true;
  } else {
    console.log(`⚠️  Dossier de sauvegarde non trouvé: ${backupDirPath}`);
    return false;
  }
}

async function selectBackup() {
  const backups = listAvailableBackups();
  
  if (backups.length === 0) {
    console.log('❌ Aucune sauvegarde trouvée.');
    return null;
  }
  
  console.log('\n📋 Sauvegardes disponibles:');
  backups.forEach((backup, index) => {
    const date = backup.manifest ? 
      new Date(backup.manifest.timestamp).toLocaleString('fr-FR') : 
      'Date inconnue';
    const version = backup.manifest?.version || 'Version inconnue';
    
    console.log(`${index + 1}. ${backup.name} (${date}) - v${version}`);
  });
  
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  
  return new Promise((resolve) => {
    rl.question('\nChoisissez une sauvegarde (numéro) ou appuyez sur Entrée pour la plus récente: ', (answer) => {
      rl.close();
      
      if (!answer.trim()) {
        resolve(backups[0]);
      } else {
        const index = parseInt(answer) - 1;
        if (index >= 0 && index < backups.length) {
          resolve(backups[index]);
        } else {
          console.log('❌ Sélection invalide.');
          resolve(null);
        }
      }
    });
  });
}

async function main(backupPath = null) {
  console.log('🔄 Restauration des configurations...\n');
  
  let selectedBackup;
  
  if (backupPath) {
    selectedBackup = { dir: backupPath };
  } else {
    selectedBackup = await selectBackup();
  }
  
  if (!selectedBackup) {
    console.log('❌ Aucune sauvegarde sélectionnée.');
    return;
  }
  
  const backupDir = selectedBackup.dir;
  const manifestPath = path.join(backupDir, 'backup-manifest.json');
  
  if (!fs.existsSync(manifestPath)) {
    console.log('⚠️  Manifeste de sauvegarde non trouvé. Restauration manuelle...');
    return;
  }
  
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  
  console.log(`📦 Restauration depuis: ${path.basename(backupDir)}`);
  console.log(`📅 Date: ${new Date(manifest.timestamp).toLocaleString('fr-FR')}`);
  console.log(`🏷️  Version: ${manifest.version}\n`);
  
  const projectRoot = path.join(__dirname, '..');
  let restoredCount = 0;
  
  // Restaurer les fichiers
  console.log('📁 Restauration des fichiers:');
  for (const file of manifest.files) {
    const backupFilePath = path.join(backupDir, file);
    const targetPath = path.join(projectRoot, file);
    
    if (restoreFile(backupFilePath, targetPath)) {
      restoredCount++;
    }
  }
  
  // Restaurer les dossiers
  console.log('\n📁 Restauration des dossiers:');
  for (const dir of manifest.directories) {
    const backupDirPath = path.join(backupDir, dir);
    const targetPath = path.join(projectRoot, dir);
    
    if (restoreDirectory(backupDirPath, targetPath)) {
      restoredCount++;
    }
  }
  
  console.log(`\n✅ Restauration terminée!`);
  console.log(`📋 Éléments restaurés: ${restoredCount}`);
  
  // Afficher les personnalisations restaurées si disponibles
  if (manifest.customizations) {
    console.log('\n🎨 Personnalisations restaurées:');
    console.log(`   • Serveur: ${manifest.customizations.branding?.serverName || 'N/A'}`);
    console.log(`   • Version WoW: ${manifest.customizations.serverInfo?.version || 'N/A'}`);
    console.log(`   • Fonctionnalités actives: ${Object.values(manifest.customizations.features || {}).filter(Boolean).length}`);
  }
  
  console.log('\n💡 N\'oubliez pas de:');
  console.log('   • Vérifier vos variables d\'environnement');
  console.log('   • Redémarrer le serveur de développement');
  console.log('   • Tester les fonctionnalités personnalisées');
}

if (require.main === module) {
  const backupPath = process.argv[2];
  main(backupPath).catch(console.error);
}

module.exports = { main, restoreFile, restoreDirectory, listAvailableBackups };