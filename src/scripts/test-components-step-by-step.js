#!/usr/bin/env node

/**
 * 🔧 TEST COMPOSANTS ÉTAPE PAR ÉTAPE - BLACKWARS52
 * 
 * Script pour tester chaque composant individuellement et identifier le problème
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

// Composants à tester dans l'ordre de priorité
const componentsToTest = [
    // Composants de base essentiels
    { name: 'Header', path: './components/Header' },
    { name: 'Footer', path: './components/Footer' },
    
    // Hooks et contextes critiques
    { name: 'useAuth', path: './hooks/useAuth', type: 'hook' },
    { name: 'AppProvider', path: './contexts/AppProvider', type: 'context' },
    
    // Composants de contenu
    { name: 'HeroSection', path: './components/HeroSection' },
    { name: 'ServerStatus', path: './components/ServerStatus' },
    { name: 'NewsSection', path: './components/NewsSection' },
    { name: 'ExclusiveContentSection', path: './components/ExclusiveContentSection' },
    { name: 'ParticleConnector', path: './components/ParticleConnector' },
    
    // Pages importantes
    { name: 'AuthPage', path: './components/AuthPage' },
    { name: 'ClientPanelPage', path: './components/ClientPanelPage' },
    { name: 'AdminPage', path: './components/AdminPage' },
    
    // Autres pages
    { name: 'HowToPlayPage', path: './components/HowToPlayPage' },
    { name: 'ShopPage', path: './components/ShopPage' },
    { name: 'WarcoinPage', path: './components/WarcoinPage' },
    { name: 'NewsPage', path: './components/NewsPage' },
    { name: 'BugTrackerPage', path: './components/BugTrackerPage' },
    { name: 'TermsOfServicePage', path: './components/TermsOfServicePage' },
    { name: 'PrivacyPolicyPage', path: './components/PrivacyPolicyPage' },
    { name: 'LegalNoticePage', path: './components/LegalNoticePage' }
];

function generateProgressiveApp(upToIndex) {
    const components = componentsToTest.slice(0, upToIndex + 1);
    
    // Générer les imports
    const imports = components.map(comp => {
        if (comp.type === 'hook') {
            return `import { ${comp.name} } from "${comp.path}";`;
        } else if (comp.type === 'context') {
            return `import { ${comp.name} } from "${comp.path}";`;
        } else {
            return `import { ${comp.name} } from "${comp.path}";`;
        }
    }).join('\n');
    
    const currentComponent = components[components.length - 1];
    
    // Générer un composant de test simple
    let testContent = '';
    if (currentComponent.type === 'hook') {
        testContent = `
function TestComponent() {
  try {
    const authData = ${currentComponent.name}();
    return (
      <div className="p-4 bg-green-900 rounded">
        <h3 className="text-green-300">✅ ${currentComponent.name} fonctionne !</h3>
        <pre className="text-xs text-green-200 mt-2">
          {JSON.stringify({ isAuthenticated: authData.isAuthenticated, loading: authData.loading }, null, 2)}
        </pre>
      </div>
    );
  } catch (error) {
    return (
      <div className="p-4 bg-red-900 rounded">
        <h3 className="text-red-300">❌ ${currentComponent.name} erreur :</h3>
        <p className="text-red-200 text-sm">{error.message}</p>
      </div>
    );
  }
}`;
    } else if (currentComponent.type === 'context') {
        testContent = `
function TestComponent() {
  return (
    <${currentComponent.name}>
      <div className="p-4 bg-green-900 rounded">
        <h3 className="text-green-300">✅ ${currentComponent.name} fonctionne !</h3>
      </div>
    </${currentComponent.name}>
  );
}`;
    } else {
        testContent = `
function TestComponent() {
  try {
    return (
      <div className="space-y-4">
        <div className="p-4 bg-green-900 rounded">
          <h3 className="text-green-300">✅ ${currentComponent.name} test :</h3>
        </div>
        <${currentComponent.name} />
      </div>
    );
  } catch (error) {
    return (
      <div className="p-4 bg-red-900 rounded">
        <h3 className="text-red-300">❌ ${currentComponent.name} erreur :</h3>
        <p className="text-red-200 text-sm">{error.message}</p>
      </div>
    );
  }
}`;
    }
    
    const appContent = `import React, { useState } from "react";
${imports}

${testContent}

function App() {
  return (
    <div className="min-h-screen bg-blackwars-dark text-white p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold glow-gold mb-4">🔧 Test Progressif</h1>
          <p className="text-blackwars-ice-blue">Test ${upToIndex + 1}/${componentsToTest.length}: ${currentComponent.name}</p>
        </header>
        
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Composants testés:</h2>
          <div className="grid gap-2">
            ${components.map((comp, i) => `
            <div className="p-2 bg-blackwars-card-dark rounded flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>${comp.name}</span>
              ${i === components.length - 1 ? '<span className="text-yellow-500 ml-auto">← Test actuel</span>' : ''}
            </div>`).join('')}
          </div>
        </div>
        
        <div className="border-t border-blackwars-border-dark pt-8">
          <h2 className="text-2xl font-bold mb-4">Résultat du test:</h2>
          <TestComponent />
        </div>
        
        <div className="mt-8 text-center text-gray-400">
          <p>Si cette page s'affiche, tous les composants ci-dessus fonctionnent</p>
          <p>Prochaine étape: Tester le composant suivant</p>
        </div>
      </div>
    </div>
  );
}

export default App;`;
    
    return appContent;
}

function createAllTestFiles() {
    log('\n🔧 CRÉATION DES FICHIERS DE TEST PROGRESSIF', 'bright');
    log('='.repeat(60), 'cyan');
    
    // Créer le dossier de test
    const testDir = 'test-apps';
    if (!fs.existsSync(testDir)) {
        fs.mkdirSync(testDir);
    }
    
    // Générer un fichier de test pour chaque étape
    for (let i = 0; i < componentsToTest.length; i++) {
        const appContent = generateProgressiveApp(i);
        const fileName = `App-test-step-${String(i + 1).padStart(2, '0')}-${componentsToTest[i].name}.tsx`;
        const filePath = path.join(testDir, fileName);
        
        fs.writeFileSync(filePath, appContent);
        info(`✓ Créé: ${fileName}`);
    }
    
    success(`${componentsToTest.length} fichiers de test créés dans ${testDir}/`);
    
    log('\n📋 INSTRUCTIONS D\'UTILISATION:', 'cyan');
    log('1. Sauvegardez App.tsx: mv App.tsx App-original.tsx', 'yellow');
    log('2. Testez chaque étape:', 'yellow');
    log('   cp test-apps/App-test-step-01-Header.tsx App.tsx', 'cyan');
    log('   # Vérifiez si ça marche, puis:', 'cyan');
    log('   cp test-apps/App-test-step-02-Footer.tsx App.tsx', 'cyan');
    log('   # Continuez jusqu\'à trouver le composant problématique', 'cyan');
    log('3. Restaurez: mv App-original.tsx App.tsx', 'yellow');
    
    // Créer un script automatique
    createTestScript();
}

function createTestScript() {
    const testScript = `#!/bin/bash

# Script de test automatique des composants Blackwars52

echo "🔧 Test automatique des composants Blackwars52"
echo "=============================================="

# Sauvegarder l'App original
if [ -f "App.tsx" ]; then
    cp App.tsx App-original-backup.tsx
    echo "✓ App.tsx sauvegardé"
fi

echo ""
echo "🧪 Tests des composants (appuyez sur Entrée pour continuer entre chaque test):"

${componentsToTest.map((comp, i) => `
echo ""
echo "📋 Test ${i + 1}/${componentsToTest.length}: ${comp.name}"
cp test-apps/App-test-step-${String(i + 1).padStart(2, '0')}-${comp.name}.tsx App.tsx
echo "✓ Fichier de test copié"
echo "➡️  Vérifiez https://blackwars52.fr dans votre navigateur"
echo "   Si ça marche: le composant ${comp.name} est OK"
echo "   Si ça ne marche pas: le problème vient de ${comp.name}"
read -p "   Appuyez sur Entrée pour tester le composant suivant..."
`).join('')}

echo ""
echo "🎯 Test terminé ! Restauration de l'App original..."
if [ -f "App-original-backup.tsx" ]; then
    cp App-original-backup.tsx App.tsx
    echo "✓ App.tsx restauré"
fi

echo ""
echo "📊 Analyse des résultats:"
echo "   • Si tous les tests ont fonctionné: le problème vient de l'interaction entre composants"
echo "   • Si un test a échoué: le problème vient du composant testé à cette étape"
echo "   • Consultez les logs de la console navigateur (F12) pour plus de détails"
`;

    fs.writeFileSync('test-components.sh', testScript);
    
    // Rendre exécutable sur Unix
    if (process.platform !== 'win32') {
        try {
            require('child_process').execSync('chmod +x test-components.sh', { timeout: 5000 });
        } catch (error) {
            // Ignore si chmod échoue
        }
    }
    
    success('Script test-components.sh créé');
    info('Exécutez: ./test-components.sh pour test automatique');
}

if (require.main === module) {
    createAllTestFiles();
}

module.exports = { createAllTestFiles, generateProgressiveApp };