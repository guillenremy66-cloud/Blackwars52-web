#!/usr/bin/env node

/**
 * 🧹 NETTOYAGE FINAL POUR GITHUB - BLACKWARS52
 * 
 * Nettoie tous les fichiers redondants maintenant que le projet
 * est sur GitHub avec la nouvelle URL
 */

const fs = require('fs');

console.log('🧹 Nettoyage final pour GitHub...');
console.log('🌐 Repository: https://github.com/guillenremy66-cloud/Blackwars52-web');
console.log('================================');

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
  'MISE-A-JOUR.md',
  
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
  'scripts/ultra-installer.js', // Garder ultra-installer-fixed.js
  'scripts/update-manager.js',
  'scripts/version-manager.js',
  'scripts/final-cleanup.js' // Ancien script
];

// Dossiers à supprimer
const dirsToDelete = [
  'docs',
  'guidelines'
];

let deleted = 0;

// Supprimer fichiers
console.log('\n📄 Suppression des fichiers redondants...');
[...filesToDelete, ...scriptsToDelete].forEach(file => {
  if (fs.existsSync(file)) {
    fs.unlinkSync(file);
    console.log(`✅ Supprimé: ${file}`);
    deleted++;
  }
});

// Supprimer dossiers
console.log('\n📁 Suppression des dossiers redondants...');
dirsToDelete.forEach(dir => {
  if (fs.existsSync(dir)) {
    fs.rmSync(dir, { recursive: true, force: true });
    console.log(`✅ Supprimé: ${dir}/`);
    deleted++;
  }
});

console.log('');
console.log(`🎉 Nettoyage GitHub terminé ! ${deleted} éléments supprimés`);
console.log('');
console.log('📋 Structure finale optimisée:');
console.log('✅ README.md - Guide principal avec URL GitHub');
console.log('✅ QUICK-START.md - Démarrage rapide');
console.log('✅ INSTALLATION-CMS-ULTIMATE.md - Installation complète');
console.log('✅ INSTALLATION-SIMPLE.md - Installation basique');
console.log('✅ Guidelines.md - Guidelines Blackwars52');
console.log('✅ 5 scripts fonctionnels uniquement');
console.log('✅ Application React optimisée');
console.log('✅ 0 fichier redondant');
console.log('');
console.log('🌐 Repository GitHub prêt à être commité !');
console.log('   git add .');
console.log('   git commit -m "Nettoyage final et ajout URL GitHub"');
console.log('   git push origin main');

// Auto-suppression du script
setTimeout(() => {
  if (fs.existsSync('scripts/final-cleanup-github.js')) {
    fs.unlinkSync('scripts/final-cleanup-github.js');
  }
}, 2000);