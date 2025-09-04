#!/usr/bin/env node

/**
 * 🛠️ BLACKWARS52 - CRÉATEUR DE BACKEND AUTOMATIQUE
 * 
 * Ce script crée automatiquement un backend Laravel complet
 * configuré selon le fichier blackwars52.conf
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Couleurs pour les messages console
const colors = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    magenta: '\x1b[35m',
    cyan: '\x1b[36m'
};

const log = (message, color = 'reset') => {
    console.log(`${colors[color]}${message}${colors.reset}`);
};

const logStep = (step, message) => {
    log(`\n🔧 [${step}] ${message}`, 'cyan');
};

const logSuccess = (message) => {
    log(`✅ ${message}`, 'green');
};

const logError = (message) => {
    log(`❌ ${message}`, 'red');
};

const logWarning = (message) => {
    log(`⚠️  ${message}`, 'yellow');
};

/**
 * Vérifier que Composer est installé
 */
function checkComposer() {
    try {
        execSync('composer --version', { stdio: 'ignore' });
        return true;
    } catch (error) {
        return false;
    }
}

/**
 * Vérifier que PHP est installé
 */
function checkPHP() {
    try {
        const phpVersion = execSync('php --version', { encoding: 'utf8' });
        const version = phpVersion.match(/PHP (\d+\.\d+)/);
        if (version && parseFloat(version[1]) >= 8.1) {
            return true;
        }
        return false;
    } catch (error) {
        return false;
    }
}

/**
 * Lire le fichier de configuration
 */
function readConfig() {
    const configPath = path.join(process.cwd(), 'blackwars52.conf');
    
    if (!fs.existsSync(configPath)) {
        logError('Fichier blackwars52.conf non trouvé !');
        process.exit(1);
    }

    const configContent = fs.readFileSync(configPath, 'utf8');
    const config = {};

    configContent.split('\n').forEach(line => {
        line = line.trim();
        if (line && !line.startsWith('#') && line.includes('=')) {
            const [key, ...valueParts] = line.split('=');
            const value = valueParts.join('=').trim();
            config[key.trim()] = value;
        }
    });

    return config;
}

/**
 * Créer le projet Laravel
 */
function createLaravelProject() {
    logStep('Laravel', 'Création du projet Laravel...');

    if (fs.existsSync('backend')) {
        logWarning('Dossier backend existe déjà - suppression...');
        fs.rmSync('backend', { recursive: true, force: true });
    }

    try {
        execSync('composer create-project laravel/laravel backend "^10.0"', { 
            stdio: 'inherit',
            cwd: process.cwd()
        });
        logSuccess('Projet Laravel créé');
    } catch (error) {
        logError('Erreur lors de la création du projet Laravel');
        throw error;
    }
}

/**
 * Installer les packages gaming
 */
function installGamingPackages() {
    logStep('Packages', 'Installation des packages gaming...');

    const backendPath = path.join(process.cwd(), 'backend');

    try {
        // Packages d'authentification et API
        execSync('composer require laravel/sanctum laravel/socialite', { 
            stdio: 'inherit', 
            cwd: backendPath 
        });

        // Packages gaming optionnels
        execSync('composer require spatie/laravel-permission intervention/image', { 
            stdio: 'inherit', 
            cwd: backendPath 
        });

        // Packages de développement
        execSync('composer require --dev laravel/telescope barryvdh/laravel-debugbar', { 
            stdio: 'inherit', 
            cwd: backendPath 
        });

        logSuccess('Packages installés');
    } catch (error) {
        logError('Erreur lors de l\'installation des packages');
        throw error;
    }
}

/**
 * Créer les migrations gaming
 */
function createGamingMigrations() {
    logStep('Migrations', 'Création des migrations gaming...');

    const backendPath = path.join(process.cwd(), 'backend');

    const migrations = [
        'create_characters_table',
        'create_warcoins_table', 
        'create_warcoin_transactions_table',
        'create_shop_items_table',
        'create_shop_orders_table',
        'create_news_categories_table',
        'create_news_table',
        'create_bug_reports_table',
        'create_server_stats_table',
        'create_votes_table',
        'create_referrals_table'
    ];

    try {
        migrations.forEach(migration => {
            execSync(`php artisan make:migration ${migration}`, { 
                stdio: 'ignore', 
                cwd: backendPath 
            });
        });
        logSuccess(`${migrations.length} migrations créées`);
    } catch (error) {
        logError('Erreur lors de la création des migrations');
        throw error;
    }
}

/**
 * Créer les contrôleurs API
 */
function createAPIControllers() {
    logStep('Controllers', 'Création des contrôleurs API...');

    const backendPath = path.join(process.cwd(), 'backend');

    const controllers = [
        'Api/AuthController',
        'Api/CharacterController',
        'Api/WarcoinController',
        'Api/NewsController',
        'Api/ShopController',
        'Api/BugReportController',
        'Api/ServerController',
        'Api/VoteController',
        'Api/ReferralController'
    ];

    try {
        controllers.forEach(controller => {
            execSync(`php artisan make:controller ${controller}`, { 
                stdio: 'ignore', 
                cwd: backendPath 
            });
        });
        logSuccess(`${controllers.length} contrôleurs créés`);
    } catch (error) {
        logError('Erreur lors de la création des contrôleurs');
        throw error;
    }
}

/**
 * Créer les modèles
 */
function createModels() {
    logStep('Models', 'Création des modèles...');

    const backendPath = path.join(process.cwd(), 'backend');

    const models = [
        'Character',
        'Warcoin',
        'WarcoinTransaction',
        'ShopItem',
        'ShopOrder',
        'NewsCategory',
        'News',
        'BugReport',
        'ServerStat',
        'Vote',
        'Referral'
    ];

    try {
        models.forEach(model => {
            execSync(`php artisan make:model ${model}`, { 
                stdio: 'ignore', 
                cwd: backendPath 
            });
        });
        logSuccess(`${models.length} modèles créés`);
    } catch (error) {
        logError('Erreur lors de la création des modèles');
        throw error;
    }
}

/**
 * Configurer Sanctum
 */
function configureSanctum() {
    logStep('Sanctum', 'Configuration de Laravel Sanctum...');

    const backendPath = path.join(process.cwd(), 'backend');

    try {
        execSync('php artisan vendor:publish --provider="Laravel\\Sanctum\\SanctumServiceProvider"', { 
            stdio: 'ignore', 
            cwd: backendPath 
        });
        logSuccess('Sanctum configuré');
    } catch (error) {
        logError('Erreur lors de la configuration de Sanctum');
        throw error;
    }
}

/**
 * Créer les routes API de base
 */
function createAPIRoutes() {
    logStep('Routes', 'Création des routes API...');

    const backendPath = path.join(process.cwd(), 'backend');
    const routesPath = path.join(backendPath, 'routes', 'api.php');

    const apiRoutes = `<?php

use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\Route;
use App\\Http\\Controllers\\Api\\{
    AuthController,
    CharacterController,
    WarcoinController,
    NewsController,
    ShopController,
    BugReportController,
    ServerController,
    VoteController,
    ReferralController
};

/*
|--------------------------------------------------------------------------
| API Routes - Blackwars52
|--------------------------------------------------------------------------
| Routes générées automatiquement pour Blackwars52
*/

// Routes publiques
Route::get('/health', function () {
    return response()->json([
        'status' => 'ok', 
        'server' => 'Blackwars52',
        'timestamp' => now()
    ]);
});

Route::get('/server-status', [ServerController::class, 'status']);
Route::get('/news', [NewsController::class, 'index']);
Route::get('/news/{slug}', [NewsController::class, 'show']);
Route::get('/shop/items', [ShopController::class, 'items']);

// Auth routes
Route::prefix('auth')->group(function () {
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/register', [AuthController::class, 'register']);
    
    // OAuth
    Route::get('/google', [AuthController::class, 'googleRedirect']);
    Route::get('/google/callback', [AuthController::class, 'googleCallback']);
    Route::get('/discord', [AuthController::class, 'discordRedirect']);
    Route::get('/discord/callback', [AuthController::class, 'discordCallback']);
});

// Routes protégées
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);
    
    // Characters
    Route::apiResource('characters', CharacterController::class);
    
    // Warcoins
    Route::prefix('warcoins')->group(function () {
        Route::get('/balance', [WarcoinController::class, 'balance']);
        Route::get('/transactions', [WarcoinController::class, 'transactions']);
        Route::post('/purchase', [WarcoinController::class, 'purchase']);
    });
    
    // Shop
    Route::prefix('shop')->group(function () {
        Route::post('/purchase', [ShopController::class, 'purchase']);
        Route::get('/orders', [ShopController::class, 'orders']);
    });
    
    // Bug Reports
    Route::apiResource('bug-reports', BugReportController::class);
    
    // Votes
    Route::prefix('votes')->group(function () {
        Route::get('/', [VoteController::class, 'index']);
        Route::post('/vote', [VoteController::class, 'vote']);
    });
    
    // Referrals
    Route::prefix('referrals')->group(function () {
        Route::get('/', [ReferralController::class, 'index']);
        Route::post('/', [ReferralController::class, 'create']);
    });
});

// Routes Admin
Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function () {
    Route::apiResource('news', NewsController::class)->except(['index', 'show']);
    Route::apiResource('shop-items', ShopController::class)->except(['items']);
    Route::get('/stats/dashboard', [ServerController::class, 'dashboard']);
    Route::get('/users', [AuthController::class, 'allUsers']);
    Route::get('/bug-reports', [BugReportController::class, 'adminIndex']);
});
`;

    fs.writeFileSync(routesPath, apiRoutes);
    logSuccess('Routes API créées');
}

/**
 * Créer un exemple de contrôleur Auth
 */
function createAuthController() {
    logStep('Auth', 'Création du contrôleur d\'authentification...');

    const backendPath = path.join(process.cwd(), 'backend');
    const controllerPath = path.join(backendPath, 'app', 'Http', 'Controllers', 'Api', 'AuthController.php');

    const authController = `<?php

namespace App\\Http\\Controllers\\Api;

use App\\Http\\Controllers\\Controller;
use App\\Models\\User;
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\Hash;
use Illuminate\\Support\\Facades\\Auth;
use Laravel\\Socialite\\Facades\\Socialite;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        if (Auth::attempt($request->only('email', 'password'))) {
            $user = Auth::user();
            $token = $user->createToken('blackwars52')->plainTextToken;

            return response()->json([
                'user' => $user,
                'token' => $token,
            ]);
        }

        return response()->json([
            'message' => 'Identifiants invalides'
        ], 401);
    }

    public function register(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        $token = $user->createToken('blackwars52')->plainTextToken;

        return response()->json([
            'user' => $user,
            'token' => $token,
        ], 201);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        
        return response()->json(['message' => 'Déconnecté avec succès']);
    }

    public function user(Request $request)
    {
        return response()->json($request->user());
    }

    // OAuth Google
    public function googleRedirect()
    {
        return Socialite::driver('google')->redirect();
    }

    public function googleCallback()
    {
        try {
            $googleUser = Socialite::driver('google')->user();
            
            $user = User::firstOrCreate(
                ['email' => $googleUser->getEmail()],
                [
                    'name' => $googleUser->getName(),
                    'google_id' => $googleUser->getId(),
                    'email_verified_at' => now(),
                ]
            );

            $token = $user->createToken('blackwars52')->plainTextToken;

            return redirect(env('FRONTEND_URL') . '/auth/callback?token=' . $token);
            
        } catch (\\Exception $e) {
            return redirect(env('FRONTEND_URL') . '/auth?error=oauth_failed');
        }
    }

    // OAuth Discord
    public function discordRedirect()
    {
        return Socialite::driver('discord')->redirect();
    }

    public function discordCallback()
    {
        try {
            $discordUser = Socialite::driver('discord')->user();
            
            $user = User::firstOrCreate(
                ['email' => $discordUser->getEmail()],
                [
                    'name' => $discordUser->getName(),
                    'discord_id' => $discordUser->getId(),
                    'email_verified_at' => now(),
                ]
            );

            $token = $user->createToken('blackwars52')->plainTextToken;

            return redirect(env('FRONTEND_URL') . '/auth/callback?token=' . $token);
            
        } catch (\\Exception $e) {
            return redirect(env('FRONTEND_URL') . '/auth?error=oauth_failed');
        }
    }

    public function allUsers(Request $request)
    {
        $users = User::paginate(20);
        return response()->json($users);
    }
}
`;

    // Créer le dossier s'il n'existe pas
    const apiDir = path.join(backendPath, 'app', 'Http', 'Controllers', 'Api');
    if (!fs.existsSync(apiDir)) {
        fs.mkdirSync(apiDir, { recursive: true });
    }

    fs.writeFileSync(controllerPath, authController);
    logSuccess('Contrôleur Auth créé avec OAuth');
}

/**
 * Fonction principale
 */
function main() {
    log('\n' + '='.repeat(60), 'cyan');
    log('🛠️ BLACKWARS52 - CRÉATEUR DE BACKEND', 'bright');
    log('='.repeat(60), 'cyan');

    try {
        // Vérifications préalables
        logStep('Check', 'Vérification des prérequis...');
        
        if (!checkPHP()) {
            logError('PHP 8.1+ requis mais non trouvé');
            logError('Installez PHP depuis https://www.php.net/downloads/');
            process.exit(1);
        }
        logSuccess('PHP détecté');

        if (!checkComposer()) {
            logError('Composer requis mais non trouvé');
            logError('Installez Composer depuis https://getcomposer.org/');
            process.exit(1);
        }
        logSuccess('Composer détecté');

        // Lire la configuration
        const config = readConfig();
        log(`\\n📋 Serveur : ${config.SERVER_NAME || 'Blackwars52'}`, 'yellow');

        // Créer le backend
        createLaravelProject();
        installGamingPackages();
        createGamingMigrations();
        createAPIControllers();
        createModels();
        configureSanctum();
        createAPIRoutes();
        createAuthController();

        // Générer la clé Laravel
        logStep('Key', 'Génération de la clé Laravel...');
        const backendPath = path.join(process.cwd(), 'backend');
        try {
            execSync('php artisan key:generate', { stdio: 'ignore', cwd: backendPath });
            logSuccess('Clé Laravel générée');
        } catch (error) {
            logWarning('Erreur génération clé - sera fait manuellement');
        }

        // Message de succès final
        log('\\n' + '='.repeat(60), 'green');
        log('🎉 BACKEND LARAVEL CRÉÉ !', 'bright');
        log('='.repeat(60), 'green');

        log('\\n📁 Structure créée :', 'green');
        log('   ✅ backend/ - Projet Laravel complet', 'green');
        log('   ✅ API Routes configurées', 'green');
        log('   ✅ OAuth Google/Discord prêt', 'green');
        log('   ✅ Migrations gaming créées', 'green');
        log('   ✅ Contrôleurs API créés', 'green');

        log('\\n🚀 Prochaines étapes :', 'yellow');
        log('   1️⃣  npm run install:auto (pour configurer)', 'yellow');
        log('   2️⃣  cd backend && php artisan migrate', 'yellow');
        log('   3️⃣  php artisan serve', 'yellow');

    } catch (error) {
        logError('Erreur pendant la création du backend :');
        logError(error.message);
        process.exit(1);
    }
}

// Lancer le créateur
if (require.main === module) {
    main();
}

module.exports = { main };