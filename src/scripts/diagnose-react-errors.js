#!/usr/bin/env node

/**
 * 🔍 DIAGNOSTIC ERREURS REACT - BLACKWARS52
 * 
 * Script pour diagnostiquer les erreurs React qui causent la page blanche
 */

const fs = require('fs');
const path = require('path');

const colors = {
    reset: '\x1b[0m', green: '\x1b[32m', red: '\x1b[31m', 
    yellow: '\x1b[33m', cyan: '\x1b[36m', bright: '\x1b[1m'
};

const log = (msg, color = 'reset') => console.log(`${colors[color]}${msg}${colors.reset}`);
const success = (msg) => log(`✅ ${msg}`, 'green');
const error = (msg) => log(`❌ ${msg}`, 'red');
const warn = (msg) => log(`⚠️  ${msg}`, 'yellow');
const info = (msg) => log(`ℹ️  ${msg}`, 'cyan');

function diagnoseReactErrors() {
    log('\n🔍 DIAGNOSTIC ERREURS REACT BLACKWARS52', 'bright');
    log('='.repeat(60), 'cyan');
    
    // 1. Vérifier App.tsx
    diagnoseAppTsx();
    
    // 2. Vérifier tous les composants importés
    diagnoseImportedComponents();
    
    // 3. Vérifier les hooks et contextes
    diagnoseHooksAndContexts();
    
    // 4. Vérifier les services
    diagnoseServices();
    
    // 5. Vérifier la configuration
    diagnoseConfiguration();
    
    log('\n🎯 SOLUTIONS RECOMMANDÉES', 'bright');
    generateSolutions();
}

function diagnoseAppTsx() {
    info('1. Diagnostic App.tsx...');
    
    const appPath = path.join(process.cwd(), 'App.tsx');
    if (!fs.existsSync(appPath)) {
        error('App.tsx non trouvé !');
        return;
    }
    
    try {
        const content = fs.readFileSync(appPath, 'utf8');
        
        // Vérifier la syntaxe de base
        const issues = [];
        
        if (!content.includes('export default')) {
            issues.push('Pas d\'export default');
        }
        
        if (!content.includes('import React') && !content.includes('import { useState }')) {
            issues.push('Import React manquant');
        }
        
        // Compter les imports
        const imports = content.match(/^import .+;$/gm) || [];
        info(`   • ${imports.length} imports détectés`);
        
        // Vérifier les imports problématiques
        const problematicImports = imports.filter(imp => 
            imp.includes('../') || 
            imp.includes('./') && !imp.includes('./components/') && !imp.includes('./hooks/') && !imp.includes('./contexts/')
        );
        
        if (problematicImports.length > 0) {
            warn(`   • ${problematicImports.length} imports suspects :`);
            problematicImports.forEach(imp => warn(`     ${imp}`));
        }
        
        if (issues.length === 0) {
            success('App.tsx structure OK');
        } else {
            error(`App.tsx problèmes: ${issues.join(', ')}`);
        }
        
    } catch (err) {
        error(`Erreur lecture App.tsx: ${err.message}`);
    }
}

function diagnoseImportedComponents() {
    info('2. Diagnostic composants importés...');
    
    const componentsToCheck = [
        'Header', 'HeroSection', 'ServerStatus', 'NewsSection', 
        'ExclusiveContentSection', 'Footer', 'AuthPage', 'HowToPlayPage',
        'ShopPage', 'WarcoinPage', 'NewsPage', 'AdminPage', 
        'BugTrackerPage', 'ClientPanelPage', 'TermsOfServicePage',
        'PrivacyPolicyPage', 'LegalNoticePage', 'ParticleConnector'
    ];
    
    let missingComponents = [];
    let brokenComponents = [];
    
    for (const component of componentsToCheck) {
        const componentPath = path.join(process.cwd(), 'components', `${component}.tsx`);
        
        if (!fs.existsSync(componentPath)) {
            missingComponents.push(component);
            continue;
        }
        
        try {
            const content = fs.readFileSync(componentPath, 'utf8');
            
            // Vérifications basiques
            if (!content.includes('export')) {
                brokenComponents.push(`${component} - pas d'export`);
            }
            
            if (!content.includes('function') && !content.includes('const')) {
                brokenComponents.push(`${component} - pas de fonction`);
            }
            
        } catch (err) {
            brokenComponents.push(`${component} - erreur lecture: ${err.message}`);
        }
    }
    
    if (missingComponents.length === 0 && brokenComponents.length === 0) {
        success('Tous les composants OK');
    } else {
        if (missingComponents.length > 0) {
            error(`Composants manquants: ${missingComponents.join(', ')}`);
        }
        if (brokenComponents.length > 0) {
            error(`Composants cassés: ${brokenComponents.join(', ')}`);
        }
    }
}

function diagnoseHooksAndContexts() {
    info('3. Diagnostic hooks et contextes...');
    
    const hooksToCheck = [
        { file: 'hooks/useAuth.tsx', export: 'useAuth' },
        { file: 'contexts/AppProvider.tsx', export: 'AppProvider' }
    ];
    
    let issues = [];
    
    for (const hook of hooksToCheck) {
        const hookPath = path.join(process.cwd(), hook.file);
        
        if (!fs.existsSync(hookPath)) {
            issues.push(`${hook.file} manquant`);
            continue;
        }
        
        try {
            const content = fs.readFileSync(hookPath, 'utf8');
            
            if (!content.includes(`export function ${hook.export}`) && 
                !content.includes(`export const ${hook.export}`) &&
                !content.includes(`export { ${hook.export} }`)) {
                issues.push(`${hook.file} - export ${hook.export} manquant`);
            }
            
        } catch (err) {
            issues.push(`${hook.file} - erreur: ${err.message}`);
        }
    }
    
    if (issues.length === 0) {
        success('Hooks et contextes OK');
    } else {
        error(`Problèmes hooks/contextes: ${issues.join(', ')}`);
    }
}

function diagnoseServices() {
    info('4. Diagnostic services...');
    
    const servicesDir = path.join(process.cwd(), 'services');
    if (!fs.existsSync(servicesDir)) {
        warn('Dossier services manquant');
        return;
    }
    
    const services = fs.readdirSync(servicesDir).filter(f => f.endsWith('.ts'));
    info(`   • ${services.length} services trouvés`);
    
    let brokenServices = [];
    
    for (const service of services) {
        const servicePath = path.join(servicesDir, service);
        try {
            const content = fs.readFileSync(servicePath, 'utf8');
            if (!content.includes('export')) {
                brokenServices.push(service);
            }
        } catch (err) {
            brokenServices.push(`${service} - erreur: ${err.message}`);
        }
    }
    
    if (brokenServices.length === 0) {
        success('Services OK');
    } else {
        error(`Services cassés: ${brokenServices.join(', ')}`);
    }
}

function diagnoseConfiguration() {
    info('5. Diagnostic configuration...');
    
    const configFiles = [
        'package.json',
        'tsconfig.json', 
        'vite.config.ts',
        '.env.local'
    ];
    
    let missingConfigs = [];
    
    for (const config of configFiles) {
        if (!fs.existsSync(config)) {
            missingConfigs.push(config);
        }
    }
    
    if (missingConfigs.length === 0) {
        success('Configuration OK');
    } else {
        error(`Fichiers config manquants: ${missingConfigs.join(', ')}`);
    }
    
    // Vérifier package.json
    if (fs.existsSync('package.json')) {
        try {
            const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
            const requiredDeps = ['react', 'react-dom', 'vite', '@vitejs/plugin-react'];
            const missingDeps = requiredDeps.filter(dep => 
                !pkg.dependencies?.[dep] && !pkg.devDependencies?.[dep]
            );
            
            if (missingDeps.length > 0) {
                error(`Dépendances manquantes: ${missingDeps.join(', ')}`);
            }
        } catch (err) {
            error(`Package.json invalide: ${err.message}`);
        }
    }
}

function generateSolutions() {
    log('\n🛠️ SOLUTIONS POUR CORRIGER LES ERREURS:', 'cyan');
    
    log('\n1️⃣ VÉRIFICATIONS RAPIDES:', 'yellow');
    log('   • Redémarrez Vite: npm run dev', 'cyan');
    log('   • Vérifiez la console navigateur (F12)', 'cyan');
    log('   • Nettoyez le cache: rm -rf node_modules/.vite', 'cyan');
    
    log('\n2️⃣ CORRECTIONS IMPORTS:', 'yellow');
    log('   • Vérifiez tous les chemins d\'imports', 'cyan');
    log('   • Assurez-vous que tous les composants exportent correctement', 'cyan');
    log('   • Vérifiez les extensions de fichiers (.tsx vs .ts)', 'cyan');
    
    log('\n3️⃣ SI LE PROBLÈME PERSISTE:', 'yellow');
    log('   • Créez un App.tsx minimal pour tester', 'cyan');
    log('   • Importez les composants un par un', 'cyan');
    log('   • Vérifiez les logs Vite pour les erreurs spécifiques', 'cyan');
    
    log('\n4️⃣ COMMANDES DE DIAGNOSTIC:', 'yellow');
    log('   • curl -I https://blackwars52.fr', 'cyan');
    log('   • ps aux | grep vite', 'cyan');
    log('   • sudo tail -f /var/log/nginx/blackwars52_error.log', 'cyan');
    
    log('\n5️⃣ RÉINSTALLATION CLEAN:', 'yellow');
    log('   • rm -rf node_modules', 'cyan');
    log('   • npm install', 'cyan');
    log('   • npm run dev', 'cyan');
}

// Créer un App.tsx minimal pour test
function createMinimalApp() {
    const minimalApp = `import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-4xl font-bold mb-4">🚀 Blackwars52 Test</h1>
      <p className="text-lg">Si vous voyez ceci, React fonctionne !</p>
      <div className="mt-4 p-4 bg-gray-800 rounded">
        <h2 className="text-xl mb-2">Diagnostic:</h2>
        <ul className="space-y-1">
          <li>✅ React est chargé</li>
          <li>✅ Tailwind CSS fonctionne</li>
          <li>✅ Vite sert les fichiers</li>
        </ul>
      </div>
    </div>
  );
}

export default App;`;

    fs.writeFileSync('App-minimal.tsx', minimalApp);
    success('App-minimal.tsx créé pour test');
    info('Renommez temporairement: mv App.tsx App-broken.tsx && mv App-minimal.tsx App.tsx');
}

if (require.main === module) {
    diagnoseReactErrors();
    
    // Proposer de créer un App minimal
    log('\n❓ Voulez-vous créer un App.tsx minimal pour test ? (y/N)', 'yellow');
    
    // En mode automatique, on crée le fichier de test
    if (process.argv.includes('--create-minimal')) {
        createMinimalApp();
    }
}

module.exports = { diagnoseReactErrors };