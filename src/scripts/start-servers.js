#!/usr/bin/env node

/**
 * 🚀 BLACKWARS52 - DÉMARRAGE AUTOMATIQUE DES SERVEURS
 * 
 * Script pour démarrer automatiquement frontend et backend
 */

const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const colors = {
    reset: '\x1b[0m', green: '\x1b[32m', red: '\x1b[31m', 
    yellow: '\x1b[33m', cyan: '\x1b[36m', bright: '\x1b[1m'
};

const log = (msg, color = 'reset') => console.log(`${colors[color]}${msg}${colors.reset}`);

function startServers() {
    log('\n🚀 DÉMARRAGE SERVEURS BLACKWARS52', 'bright');
    log('='.repeat(50), 'cyan');
    
    // Vérifier que l'installation est complète
    if (!fs.existsSync('backend') || !fs.existsSync('.env.local')) {
        log('❌ Installation incomplète détectée', 'red');
        log('Exécutez: npm run install:auto', 'yellow');
        process.exit(1);
    }
    
    log('🔧 Démarrage du backend Laravel...', 'cyan');
    const backend = spawn('php', ['artisan', 'serve', '--port=8000'], {
        cwd: path.join(process.cwd(), 'backend'),
        stdio: ['inherit', 'pipe', 'pipe']
    });
    
    backend.stdout.on('data', (data) => {
        log(`[Backend] ${data.toString().trim()}`, 'green');
    });
    
    backend.stderr.on('data', (data) => {
        const message = data.toString().trim();
        if (message.includes('Development Server')) {
            log('✅ Backend Laravel démarré sur http://localhost:8000', 'green');
        } else {
            log(`[Backend Error] ${message}`, 'red');
        }
    });
    
    // Attendre un peu avant de démarrer le frontend
    setTimeout(() => {
        log('🌐 Démarrage du frontend React...', 'cyan');
        const frontend = spawn('npm', ['run', 'dev'], {
            stdio: ['inherit', 'pipe', 'pipe']
        });
        
        frontend.stdout.on('data', (data) => {
            const message = data.toString().trim();
            if (message.includes('Local:')) {
                log('✅ Frontend React démarré sur http://localhost:3000', 'green');
                log('\n🎉 SERVEURS DÉMARRÉS AVEC SUCCÈS !', 'bright');
                log('='.repeat(50), 'cyan');
                log('🌐 Site Web: http://localhost:3000', 'cyan');
                log('🔧 API Backend: http://localhost:8000/api', 'cyan');
                log('👑 Admin: admin@blackwars52.com / AdminPass123!', 'yellow');
                log('='.repeat(50), 'cyan');
            } else {
                log(`[Frontend] ${message}`, 'cyan');
            }
        });
        
        frontend.stderr.on('data', (data) => {
            log(`[Frontend] ${data.toString().trim()}`, 'yellow');
        });
        
        // Gestion propre de l'arrêt
        process.on('SIGINT', () => {
            log('\n🛑 Arrêt des serveurs...', 'yellow');
            backend.kill();
            frontend.kill();
            process.exit(0);
        });
        
    }, 2000);
}

if (require.main === module) {
    startServers();
}

module.exports = { startServers };