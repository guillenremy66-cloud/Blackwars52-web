#!/usr/bin/env node

/**
 * 🗑️ SUPPRESSION FICHIERS OBSOLÈTES - BLACKWARS52
 */

const fs = require('fs');

console.log('🧹 Suppression des fichiers obsolètes...');

// Supprimer les fichiers temporaires créés
const tempFiles = [
  'temp-files-to-delete.txt',
  'temp-deleted.txt',
  'cleanup-now.sh',
  'package-clean.json',
  'FINAL-CLEANUP.md',
  'scripts/cleanup-project.js',
  'scripts/delete-obsolete-files.js' // Ce script se supprime lui-même en dernier
];

let deleted = 0;

tempFiles.forEach((file, index) => {
  if (fs.existsSync(file)) {
    // Ne pas se supprimer tant que ce n'est pas le dernier
    if (index === tempFiles.length - 1) {
      console.log(`🎉 Nettoyage terminé ! ${deleted} fichiers supprimés`);
      // Se supprimer en dernier
      setTimeout(() => {
        fs.unlinkSync(file);
      }, 1000);
    } else {
      fs.unlinkSync(file);
      console.log(`✅ Supprimé: ${file}`);
      deleted++;
    }
  }
});

console.log('');
console.log('📋 Structure finale:');
console.log('✅ README.md - Guide principal');
console.log('✅ INSTALLATION-CMS-ULTIMATE.md - Installation complète');
console.log('✅ INSTALLATION-SIMPLE.md - Installation rapide');
console.log('✅ QUICK-START.md - Démarrage immédiat');
console.log('✅ Guidelines.md - Guidelines développement');
console.log('✅ 4 scripts essentiels dans scripts/');
console.log('✅ Components, hooks, services, contexts optimisés');
console.log('');
console.log('🎮 Blackwars52 est maintenant ultra-propre ! ⚔️👑');