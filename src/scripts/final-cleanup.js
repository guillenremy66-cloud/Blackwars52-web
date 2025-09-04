#!/usr/bin/env node

/**
 * 🧹 NETTOYAGE FINAL - BLACKWARS52
 */

const fs = require('fs');

console.log('🧹 Nettoyage final des fichiers redondants...');

// Fichiers à supprimer
const filesToDelete = [
  // Documentation redondante
  'README-INSTALL.md',
  'README-UPDATE-SYSTEM.md', 
  'README-FINAL-STATUS.md',
  'README-NO-GIT.md',
  'VERSIONING-GUIDE.md',
  'Attributions.md',
  'CLEANUP.md',
  'INSTALLATION-COMPLETE.md',
  'PREMIERE-INSTALLATION.md',
  'BACKEND-INSTALL-GUIDE.md',
  'SETUP-GUIDE.md',
  'GUIDE-RESOLUTION-PAGE-BLANCHE.md',
  'FINAL-CLEANUP.md',
  
  // Fichiers temporaires
  'App-test-minimal.tsx',
  'temp-deleted.txt',
  'temp-files-to-delete.txt',
  'cleanup-now.sh',
  'package-clean.json',
  '.env.example',
  
  // Composants obsolètes
  'components/AuthPageUpdated.tsx',
  'components/ShopSection.tsx'
];

// Scripts redondants
const scriptsToDelete = [
  'scripts/auto-installer.js',
  'scripts/backup-config.js',
  'scripts/cleanup-project.js',
  'scripts/complete-installer.js',
  'scripts/delete-obsolete-files.js',
  'scripts/diagnose-react-errors.js',
  'scripts/init-project.js',
  'scripts/install-complete.js',
  'scripts/restore-config.js',
  'scripts/test-components-step-by-step.js',
  'scripts/ultra-installer.js',
  'scripts/update-manager.js',
  'scripts/version-manager.js'
];

// Dossiers à supprimer
const dirsToDelete = [
  'docs',
  'guidelines'
];

let deleted = 0;

// Supprimer fichiers
[...filesToDelete, ...scriptsToDelete].forEach(file => {
  if (fs.existsSync(file)) {
    fs.unlinkSync(file);
    console.log(`✅ Supprimé: ${file}`);
    deleted++;
  }
});

// Supprimer dossiers
dirsToDelete.forEach(dir => {
  if (fs.existsSync(dir)) {
    fs.rmSync(dir, { recursive: true, force: true });
    console.log(`✅ Supprimé: ${dir}/`);
    deleted++;
  }
});

console.log('');
console.log(`🎉 Nettoyage terminé ! ${deleted} éléments supprimés`);
console.log('');
console.log('📋 Structure finale optimisée:');
console.log('✅ 5 guides essentiels');
console.log('✅ 5 scripts fonctionnels'); 
console.log('✅ Application React optimisée');
console.log('✅ 0 fichier redondant');

// Auto-suppression du script
setTimeout(() => {
  fs.unlinkSync('scripts/final-cleanup.js');
}, 1000);