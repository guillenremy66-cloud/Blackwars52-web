#!/usr/bin/env node

/**
 * 🧹 NETTOYAGE COMPLET DU PROJET BLACKWARS52
 * 
 * Supprime tous les fichiers redondants et inutiles
 */

const fs = require('fs');
const path = require('path');

const colors = {
    reset: '\x1b[0m', green: '\x1b[32m', red: '\x1b[31m', 
    yellow: '\x1b[33m', cyan: '\x1b[36m', bright: '\x1b[1m'
};

const log = (msg, color = 'reset') => console.log(`${colors[color]}${msg}${colors.reset}`);
const success = (msg) => log(`✅ ${msg}`, 'green');
const warn = (msg) => log(`⚠️  ${msg}`, 'yellow');
const info = (msg) => log(`ℹ️  ${msg}`, 'cyan');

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
    
    // Guides d'installation multiples (garder seulement les essentiels)
    'INSTALLATION-COMPLETE.md',
    'PREMIERE-INSTALLATION.md',
    'BACKEND-INSTALL-GUIDE.md',
    'SETUP-GUIDE.md',
    'GUIDE-RESOLUTION-PAGE-BLANCHE.md',
    
    // Fichiers de test et diagnostic
    'App-test-minimal.tsx',
    
    // Composants obsolètes
    'components/AuthPageUpdated.tsx',
    'components/ShopSection.tsx', // Si non utilisé
    
    // Scripts redondants
    'scripts/ultra-installer.js', // Garder ultra-installer-fixed.js
    'scripts/auto-installer.js',
    'scripts/complete-installer.js',
    'scripts/install-complete.js',
    'scripts/diagnose-react-errors.js',
    'scripts/test-components-step-by-step.js',
    'scripts/backup-config.js',
    'scripts/restore-config.js',
    'scripts/update-manager.js',
    'scripts/version-manager.js',
    'scripts/init-project.js',
    
    // Configurations exemples
    '.env.example'
];

// Dossiers à supprimer
const dirsToDelete = [
    'docs',
    'guidelines'
];

function cleanupProject() {
    log('\n🧹 NETTOYAGE COMPLET BLACKWARS52', 'bright');
    log('='.repeat(50), 'cyan');
    
    let deletedCount = 0;
    
    // Supprimer les fichiers
    info('\n📄 Suppression des fichiers redondants...');
    for (const file of filesToDelete) {
        if (fs.existsSync(file)) {
            try {
                fs.unlinkSync(file);
                success(`✓ Supprimé: ${file}`);
                deletedCount++;
            } catch (error) {
                warn(`✗ Erreur suppression ${file}: ${error.message}`);
            }
        }
    }
    
    // Supprimer les dossiers
    info('\n📁 Suppression des dossiers redondants...');
    for (const dir of dirsToDelete) {
        if (fs.existsSync(dir)) {
            try {
                fs.rmSync(dir, { recursive: true, force: true });
                success(`✓ Supprimé: ${dir}/`);
                deletedCount++;
            } catch (error) {
                warn(`✗ Erreur suppression ${dir}: ${error.message}`);
            }
        }
    }
    
    // Nettoyer package.json des scripts obsolètes
    info('\n⚙️  Nettoyage du package.json...');
    cleanupPackageJson();
    
    log('\n' + '='.repeat(50), 'cyan');
    success(`🎉 Nettoyage terminé ! ${deletedCount} éléments supprimés`);
    
    info('\n📋 Structure finale simplifiée:');
    log('✅ README.md - Guide principal', 'green');
    log('✅ INSTALLATION-CMS-ULTIMATE.md - Guide installation complète', 'green');
    log('✅ INSTALLATION-SIMPLE.md - Installation rapide', 'green');
    log('✅ QUICK-START.md - Démarrage immédiat', 'green');
    log('✅ Guidelines.md - Guidelines développement', 'green');
    log('✅ App.tsx - Application principale', 'green');
    log('✅ components/ - Composants React essentiels', 'green');
    log('✅ scripts/ - Scripts utiles uniquement', 'green');
    log('✅ services/ - Services API', 'green');
}

function cleanupPackageJson() {
    try {
        const packagePath = 'package.json';
        const pkg = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
        
        // Scripts à supprimer
        const scriptsToRemove = [
            'backend:create',
            'config:update',
            'setup:initial',
            'backup:config',
            'restore:config', 
            'update:check',
            'update:full',
            'version:install',
            'version:list',
            'version:current',
            'version:info',
            'clean:backups',
            'diagnose:react',
            'test:components'
        ];
        
        let removedScripts = 0;
        scriptsToRemove.forEach(script => {
            if (pkg.scripts && pkg.scripts[script]) {
                delete pkg.scripts[script];
                removedScripts++;
            }
        });
        
        // Garder seulement les scripts essentiels
        const essentialScripts = {
            "dev": "vite",
            "build": "tsc && vite build", 
            "preview": "vite preview",
            "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
            "install:auto": "node scripts/cms-installer-ultimate.js",
            "install:legacy": "node scripts/ultra-installer-fixed.js",
            "check:install": "node scripts/post-install-check.js",
            "start:all": "node scripts/start-servers.js"
        };
        
        pkg.scripts = essentialScripts;
        
        fs.writeFileSync(packagePath, JSON.stringify(pkg, null, 2));
        success(`✓ Package.json nettoyé (${removedScripts} scripts supprimés)`);
        
    } catch (error) {
        warn(`Erreur nettoyage package.json: ${error.message}`);
    }
}

if (require.main === module) {
    cleanupProject();
}

module.exports = { cleanupProject };