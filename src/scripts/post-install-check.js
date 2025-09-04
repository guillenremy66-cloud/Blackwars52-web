#!/usr/bin/env node

/**
 * 🔍 BLACKWARS52 - VÉRIFICATION POST-INSTALLATION
 * 
 * Script de vérification complète après installation
 * Vérifie que tout fonctionne correctement
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const http = require('http');

const colors = {
    reset: '\x1b[0m', green: '\x1b[32m', red: '\x1b[31m', 
    yellow: '\x1b[33m', cyan: '\x1b[36m', bright: '\x1b[1m'
};

const log = (msg, color = 'reset') => console.log(`${colors[color]}${msg}${colors.reset}`);
const success = (msg) => log(`✅ ${msg}`, 'green');
const error = (msg) => log(`❌ ${msg}`, 'red');
const warn = (msg) => log(`⚠️  ${msg}`, 'yellow');
const info = (msg) => log(`ℹ️  ${msg}`, 'cyan');

async function checkInstallation() {
    log('\n🔍 VÉRIFICATION POST-INSTALLATION BLACKWARS52', 'bright');
    log('='.repeat(60), 'cyan');
    
    const checks = [
        checkFileStructure(),
        checkConfiguration(),
        checkDatabase(),
        checkBackend(),
        checkFrontend(),
        checkPermissions(),
        checkSecurity(),
        checkServices()
    ];
    
    let allPassed = true;
    
    for (const check of checks) {
        const result = await check;
        if (!result.success) {
            allPassed = false;
        }
    }
    
    log('\n' + '='.repeat(60), 'cyan');
    if (allPassed) {
        success('🎉 TOUTES LES VÉRIFICATIONS SONT PASSÉES !');
        success('Votre installation Blackwars52 est prête !');
        
        log('\n🚀 COMMANDES DE DÉMARRAGE:', 'cyan');
        log('Frontend: npm run dev', 'cyan');
        log('Backend:  cd backend && php artisan serve --port=8000', 'cyan');
        log('URLs:     http://localhost:3000 et http://localhost:8000/api', 'cyan');
        log('Admin:    admin@blackwars52.com / AdminPass123!', 'yellow');
    } else {
        error('⚠️  CERTAINES VÉRIFICATIONS ONT ÉCHOUÉ');
        error('Consultez les messages ci-dessus pour résoudre les problèmes');
    }
    log('='.repeat(60), 'cyan');
}

// Vérification structure fichiers
async function checkFileStructure() {
    info('Vérification structure des fichiers...');
    
    const requiredFiles = [
        'package.json',
        'App.tsx',
        'blackwars52.conf',
        '.env.local',
        'backend/.env',
        'backend/app/Models/User.php',
        'config/customizations.json'
    ];
    
    const requiredDirs = [
        'components',
        'backend',
        'logs',
        'config'
    ];
    
    let allPresent = true;
    
    // Vérifier fichiers
    for (const file of requiredFiles) {
        if (!fs.existsSync(file)) {
            error(`Fichier manquant: ${file}`);
            allPresent = false;
        }
    }
    
    // Vérifier dossiers
    for (const dir of requiredDirs) {
        if (!fs.existsSync(dir)) {
            error(`Dossier manquant: ${dir}`);
            allPresent = false;
        }
    }
    
    if (allPresent) {
        success('Structure des fichiers OK');
    }
    
    return { success: allPresent, name: 'Structure fichiers' };
}

// Vérification configuration
async function checkConfiguration() {
    info('Vérification configuration...');
    
    try {
        // Vérifier blackwars52.conf
        if (!fs.existsSync('blackwars52.conf')) {
            error('Fichier blackwars52.conf manquant');
            return { success: false, name: 'Configuration' };
        }
        
        // Vérifier .env.local
        if (!fs.existsSync('.env.local')) {
            error('Fichier .env.local manquant');
            return { success: false, name: 'Configuration' };
        }
        
        // Vérifier backend/.env
        if (!fs.existsSync('backend/.env')) {
            error('Fichier backend/.env manquant');
            return { success: false, name: 'Configuration' };
        }
        
        // Vérifier config/customizations.json
        if (!fs.existsSync('config/customizations.json')) {
            warn('Fichier config/customizations.json manquant');
        } else {
            const config = JSON.parse(fs.readFileSync('config/customizations.json', 'utf8'));
            if (config.server && config.server.name) {
                success(`Configuration OK - Serveur: ${config.server.name}`);
            }
        }
        
        return { success: true, name: 'Configuration' };
    } catch (configError) {
        error(`Erreur configuration: ${configError.message}`);
        return { success: false, name: 'Configuration' };
    }
}

// Vérification base de données
async function checkDatabase() {
    info('Vérification base de données...');
    
    try {
        // Lire la configuration de la base de données
        const envContent = fs.readFileSync('backend/.env', 'utf8');
        const dbName = envContent.match(/DB_DATABASE=(.+)/)?.[1];
        const dbUser = envContent.match(/DB_USERNAME=(.+)/)?.[1];
        const dbPassword = envContent.match(/DB_PASSWORD=(.+)/)?.[1];
        
        if (!dbName || !dbUser) {
            error('Configuration base de données incomplète');
            return { success: false, name: 'Base de données' };
        }
        
        // Test connexion
        execSync(`mysql -u ${dbUser} -p${dbPassword} -e "USE ${dbName}; SHOW TABLES;"`, {
            stdio: 'ignore',
            timeout: 10000
        });
        
        // Vérifier les tables importantes
        const tables = execSync(`mysql -u ${dbUser} -p${dbPassword} -e "USE ${dbName}; SHOW TABLES;"`, {
            encoding: 'utf8',
            timeout: 10000
        });
        
        const requiredTables = ['users', 'characters', 'warcoins'];
        let tablesOk = true;
        
        for (const table of requiredTables) {
            if (!tables.includes(table)) {
                error(`Table manquante: ${table}`);
                tablesOk = false;
            }
        }
        
        if (tablesOk) {
            success(`Base de données OK - ${dbName}`);
            return { success: true, name: 'Base de données' };
        } else {
            return { success: false, name: 'Base de données' };
        }
        
    } catch (dbError) {
        error('Connexion base de données échouée');
        error('Vérifiez que MySQL est démarré et les credentials sont corrects');
        return { success: false, name: 'Base de données' };
    }
}

// Vérification backend Laravel
async function checkBackend() {
    info('Vérification backend Laravel...');
    
    try {
        const backendPath = path.join(process.cwd(), 'backend');
        
        // Vérifier Laravel est installé
        if (!fs.existsSync(path.join(backendPath, 'artisan'))) {
            error('Laravel non installé dans /backend');
            return { success: false, name: 'Backend Laravel' };
        }
        
        // Vérifier vendor/ existe
        if (!fs.existsSync(path.join(backendPath, 'vendor'))) {
            error('Dépendances Composer manquantes (vendor/)');
            error('Exécutez: cd backend && composer install');
            return { success: false, name: 'Backend Laravel' };
        }
        
        // Test commande artisan
        execSync('php artisan --version', {
            stdio: 'ignore',
            cwd: backendPath,
            timeout: 10000
        });
        
        // Vérifier fichiers importants
        const importantFiles = [
            'app/Models/User.php',
            'app/Http/Controllers/Api/AuthController.php',
            'routes/api.php'
        ];
        
        for (const file of importantFiles) {
            if (!fs.existsSync(path.join(backendPath, file))) {
                error(`Fichier backend manquant: ${file}`);
                return { success: false, name: 'Backend Laravel' };
            }
        }
        
        success('Backend Laravel OK');
        return { success: true, name: 'Backend Laravel' };
        
    } catch (backendError) {
        error(`Erreur backend: ${backendError.message}`);
        return { success: false, name: 'Backend Laravel' };
    }
}

// Vérification frontend
async function checkFrontend() {
    info('Vérification frontend React...');
    
    try {
        // Vérifier package.json
        if (!fs.existsSync('package.json')) {
            error('package.json manquant');
            return { success: false, name: 'Frontend React' };
        }
        
        // Vérifier node_modules
        if (!fs.existsSync('node_modules')) {
            error('Dépendances npm manquantes (node_modules/)');
            error('Exécutez: npm install');
            return { success: false, name: 'Frontend React' };
        }
        
        // Vérifier fichiers React importants
        const reactFiles = [
            'App.tsx',
            'components/Header.tsx',
            'components/AuthPage.tsx'
        ];
        
        for (const file of reactFiles) {
            if (!fs.existsSync(file)) {
                error(`Fichier React manquant: ${file}`);
                return { success: false, name: 'Frontend React' };
            }
        }
        
        // Vérifier scripts npm
        const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
        if (!packageJson.scripts || !packageJson.scripts.dev) {
            error('Script npm "dev" manquant');
            return { success: false, name: 'Frontend React' };
        }
        
        success('Frontend React OK');
        return { success: true, name: 'Frontend React' };
        
    } catch (frontendError) {
        error(`Erreur frontend: ${frontendError.message}`);
        return { success: false, name: 'Frontend React' };
    }
}

// Vérification permissions
async function checkPermissions() {
    info('Vérification permissions...');
    
    try {
        const testDirs = ['logs', 'config'];
        
        for (const dir of testDirs) {
            if (fs.existsSync(dir)) {
                // Test écriture
                const testFile = path.join(dir, '.test-permission');
                fs.writeFileSync(testFile, 'test');
                fs.unlinkSync(testFile);
            }
        }
        
        // Test backend/storage
        const storagePath = 'backend/storage';
        if (fs.existsSync(storagePath)) {
            const testFile = path.join(storagePath, '.test-permission');
            fs.writeFileSync(testFile, 'test');
            fs.unlinkSync(testFile);
        }
        
        success('Permissions OK');
        return { success: true, name: 'Permissions' };
        
    } catch (permError) {
        error('Permissions insuffisantes');
        error('Exécutez: chmod -R 755 logs config backend/storage');
        return { success: false, name: 'Permissions' };
    }
}

// Vérification sécurité
async function checkSecurity() {
    info('Vérification sécurité...');
    
    const securityIssues = [];
    
    // Vérifier fichiers sensibles
    const sensitiveFiles = ['.env.local', 'backend/.env', 'blackwars52.conf'];
    
    for (const file of sensitiveFiles) {
        if (fs.existsSync(file)) {
            const stats = fs.statSync(file);
            // Sur Unix, vérifier que le fichier n'est pas lisible par les autres
            if (process.platform !== 'win32' && (stats.mode & 0o044)) {
                securityIssues.push(`${file} est lisible par les autres utilisateurs`);
            }
        }
    }
    
    // Vérifier mot de passe admin par défaut
    if (fs.existsSync('backend/.env')) {
        const envContent = fs.readFileSync('backend/.env', 'utf8');
        // Cette vérification est basique - dans un vrai cas, on vérifierait la base
        warn('CHANGEZ le mot de passe admin par défaut (AdminPass123!)');
    }
    
    if (securityIssues.length > 0) {
        securityIssues.forEach(issue => warn(issue));
        return { success: false, name: 'Sécurité' };
    }
    
    success('Configuration sécurité OK');
    return { success: true, name: 'Sécurité' };
}

// Vérification services
async function checkServices() {
    info('Vérification services système...');
    
    const services = { node: false, php: false, mysql: false };
    let allOk = true;
    
    // Node.js
    try {
        const nodeVersion = execSync('node --version', { encoding: 'utf8', timeout: 5000 });
        const version = parseFloat(nodeVersion.trim().replace('v', ''));
        if (version >= 18) {
            services.node = true;
            success(`Node.js ${nodeVersion.trim()} OK`);
        } else {
            error(`Node.js version trop ancienne: ${nodeVersion.trim()}`);
            allOk = false;
        }
    } catch {
        error('Node.js non disponible');
        allOk = false;
    }
    
    // PHP
    try {
        const phpVersion = execSync('php --version', { encoding: 'utf8', timeout: 5000 });
        const version = phpVersion.match(/PHP (\d+\.\d+)/)?.[1];
        if (version && parseFloat(version) >= 8.1) {
            services.php = true;
            success(`PHP ${version} OK`);
        } else {
            error(`PHP version insuffisante: ${version}`);
            allOk = false;
        }
    } catch {
        error('PHP non disponible');
        allOk = false;
    }
    
    // MySQL
    try {
        execSync('mysql --version', { timeout: 5000, stdio: 'ignore' });
        services.mysql = true;
        success('MySQL OK');
    } catch {
        error('MySQL non disponible');
        allOk = false;
    }
    
    return { success: allOk, name: 'Services système' };
}

// Exécution
if (require.main === module) {
    checkInstallation().catch(console.error);
}

module.exports = { checkInstallation };