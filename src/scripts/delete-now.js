#!/usr/bin/env node
const fs = require('fs');

// Suppression immédiate
const toDelete = [
  'Attributions.md', 'BACKEND-INSTALL-GUIDE.md', 'CLEANUP.md', 'FINAL-CLEANUP.md',
  'GUIDE-RESOLUTION-PAGE-BLANCHE.md', 'INSTALLATION-COMPLETE.md', 'MISE-A-JOUR.md',
  'PREMIERE-INSTALLATION.md', 'README-FINAL-STATUS.md', 'README-INSTALL.md',
  'README-NO-GIT.md', 'README-UPDATE-SYSTEM.md', 'SETUP-GUIDE.md', 'VERSIONING-GUIDE.md',
  '.env.example', 'App-test-minimal.tsx', 'cleanup-now.sh', 'package-clean.json',
  'temp-deleted.txt', 'temp-files-to-delete.txt', 'TEMP-CLEANUP-LIST.md',
  'scripts/auto-installer.js', 'scripts/backend-creator.js', 'scripts/backup-config.js',
  'scripts/cleanup-project.js', 'scripts/complete-installer.js', 'scripts/delete-obsolete-files.js',
  'scripts/diagnose-react-errors.js', 'scripts/final-cleanup.js', 'scripts/init-project.js',
  'scripts/install-complete.js', 'scripts/restore-config.js', 'scripts/test-components-step-by-step.js',
  'scripts/ultra-installer.js', 'scripts/update-manager.js', 'scripts/version-manager.js',
  'components/AuthPageUpdated.tsx', 'components/ShopSection.tsx',
  'config/customizations.json', 'config/version.json', 'lib/env-production.example.ts'
];

const dirs = ['docs', 'guidelines'];

let count = 0;
toDelete.forEach(f => {
  if (fs.existsSync(f)) { fs.unlinkSync(f); count++; }
});
dirs.forEach(d => {
  if (fs.existsSync(d)) { fs.rmSync(d, {recursive: true}); count++; }
});
if (fs.existsSync('config') && fs.readdirSync('config').length === 0) {
  fs.rmdirSync('config'); count++;
}

console.log(`✅ ${count} éléments supprimés`);
fs.unlinkSync('scripts/delete-now.js');