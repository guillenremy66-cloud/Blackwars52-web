#!/usr/bin/env node

/**
 * 🔄 MISE À JOUR SIMPLE - BLACKWARS52
 * 
 * Script de mise à jour minimaliste et efficace
 */

const { execSync } = require('child_process');
const fs = require('fs');

console.log('🔄 Mise à jour Blackwars52...');
console.log('📡 Repository: https://github.com/guillenremy66-cloud/Blackwars52-web');
console.log('==============================');

try {
  // 1. Vérifier si on est dans un repo Git
  console.log('📡 Vérification du repository...');
  try {
    execSync('git status', { stdio: 'pipe' });
  } catch (error) {
    console.log('⚠️  Pas de repository Git détecté');
    console.log('💡 Pour mettre à jour manuellement:');
    console.log('   1. Téléchargez la nouvelle version');
    console.log('   2. Copiez vos fichiers personnalisés');
    console.log('   3. npm install && npm run start:all');
    process.exit(0);
  }

  // 2. Sauvegarder les fichiers importants
  console.log('💾 Sauvegarde des configurations...');
  const filesToBackup = ['.env', '.env.local', 'config/customizations.json'];
  const backups = [];
  
  filesToBackup.forEach(file => {
    if (fs.existsSync(file)) {
      const backupName = `${file}.update-backup`;
      fs.copyFileSync(file, backupName);
      backups.push({ original: file, backup: backupName });
      console.log(`✅ Sauvegardé: ${file}`);
    }
  });

  // 3. Mise à jour Git
  console.log('⬇️  Téléchargement des mises à jour...');
  execSync('git fetch origin', { stdio: 'inherit' });
  
  // Vérifier s'il y a des mises à jour
  const currentCommit = execSync('git rev-parse HEAD', { encoding: 'utf8' }).trim();
  const remoteCommit = execSync('git rev-parse origin/main', { encoding: 'utf8' }).trim();
  
  if (currentCommit === remoteCommit) {
    console.log('✅ Déjà à jour ! Aucune mise à jour disponible.');
    // Nettoyer les sauvegardes
    backups.forEach(({ backup }) => {
      if (fs.existsSync(backup)) fs.unlinkSync(backup);
    });
    process.exit(0);
  }

  console.log('🔄 Application des mises à jour...');
  execSync('git pull origin main', { stdio: 'inherit' });

  // 4. Restaurer les sauvegardes
  console.log('🔙 Restauration des configurations...');
  backups.forEach(({ original, backup }) => {
    if (fs.existsSync(backup)) {
      fs.copyFileSync(backup, original);
      fs.unlinkSync(backup);
      console.log(`✅ Restauré: ${original}`);
    }
  });

  // 5. Mise à jour des dépendances
  console.log('📦 Mise à jour des dépendances...');
  execSync('npm install', { stdio: 'inherit' });

  // 6. Succès
  console.log('');
  console.log('🎉 Mise à jour terminée avec succès !');
  console.log('');
  console.log('🚀 Prochaines étapes:');
  console.log('   npm run start:all    # Démarrer les serveurs');
  console.log('   ou');
  console.log('   npm run dev         # Mode développement');

} catch (error) {
  console.error('❌ Erreur lors de la mise à jour:', error.message);
  console.log('');
  console.log('🛠️  Solutions:');
  console.log('   1. Vérifiez votre connexion internet');
  console.log('   2. Vérifiez les droits Git');
  console.log('   3. Mise à jour manuelle:');
  console.log('      git pull && npm install');
  process.exit(1);
}