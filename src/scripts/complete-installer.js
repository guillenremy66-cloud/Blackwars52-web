#!/usr/bin/env node

/**
 * 🚀 BLACKWARS52 - INSTALLATEUR COMPLET ET AUTOMATIQUE
 * 
 * Ce script fait TOUT automatiquement :
 * - Installe Laravel
 * - Crée tous les fichiers backend avec code complet
 * - Configure la base de données
 * - Connecte frontend et backend
 * - Rend tout fonctionnel en 1 commande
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
 * Lire et parser le fichier de configuration
 */
function readConfig() {
    const configPath = path.join(process.cwd(), 'blackwars52.conf');
    
    if (!fs.existsSync(configPath)) {
        logError('Fichier blackwars52.conf non trouvé !');
        logError('Veuillez copier et configurer le fichier blackwars52.conf');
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
 * Vérifier les prérequis système
 */
function checkRequirements() {
    logStep('Prérequis', 'Vérification des outils requis...');

    // Vérifier Node.js
    try {
        const nodeVersion = execSync('node --version', { encoding: 'utf8' });
        logSuccess(`Node.js détecté : ${nodeVersion.trim()}`);
    } catch (error) {
        logError('Node.js requis mais non trouvé');
        logError('Installez Node.js 18+ depuis https://nodejs.org/');
        process.exit(1);
    }

    // Vérifier PHP
    try {
        const phpVersion = execSync('php --version', { encoding: 'utf8' });
        const version = phpVersion.match(/PHP (\d+\.\d+)/);
        if (version && parseFloat(version[1]) >= 8.1) {
            logSuccess(`PHP détecté : ${version[0]}`);
        } else {
            logError('PHP 8.1+ requis');
            logError('Installez PHP depuis https://www.php.net/downloads/');
            process.exit(1);
        }
    } catch (error) {
        logError('PHP requis mais non trouvé');
        logError('Installez PHP 8.1+ depuis https://www.php.net/downloads/');
        process.exit(1);
    }

    // Vérifier Composer
    try {
        const composerVersion = execSync('composer --version', { encoding: 'utf8' });
        logSuccess(`Composer détecté : ${composerVersion.split('\n')[0]}`);
    } catch (error) {
        logError('Composer requis mais non trouvé');
        logError('Installez Composer depuis https://getcomposer.org/');
        process.exit(1);
    }

    logSuccess('Tous les prérequis sont installés !');
}

/**
 * Installer les dépendances Node.js
 */
function installNodeDependencies() {
    logStep('Frontend', 'Installation des dépendances Node.js...');
    
    try {
        execSync('npm install', { stdio: 'inherit', cwd: process.cwd() });
        logSuccess('Dépendances Node.js installées');
    } catch (error) {
        logError('Erreur installation dépendances Node.js');
        throw error;
    }
}

/**
 * Créer le projet Laravel complet
 */
function createLaravelProject() {
    logStep('Laravel', 'Création du projet Laravel complet...');

    const backendPath = path.join(process.cwd(), 'backend');

    if (fs.existsSync(backendPath)) {
        logWarning('Dossier backend existe - suppression...');
        fs.rmSync(backendPath, { recursive: true, force: true });
    }

    try {
        // Créer Laravel
        execSync('composer create-project laravel/laravel backend "^10.0"', { 
            stdio: 'inherit',
            cwd: process.cwd()
        });

        // Installer packages gaming
        execSync('composer require laravel/sanctum laravel/socialite spatie/laravel-permission intervention/image', { 
            stdio: 'inherit', 
            cwd: backendPath 
        });

        // Configurer Laravel
        execSync('php artisan key:generate', { stdio: 'ignore', cwd: backendPath });
        execSync('php artisan vendor:publish --provider="Laravel\\Sanctum\\SanctumServiceProvider"', { 
            stdio: 'ignore', 
            cwd: backendPath 
        });

        logSuccess('Projet Laravel créé et configuré');
        return backendPath;
    } catch (error) {
        logError('Erreur création projet Laravel');
        throw error;
    }
}

/**
 * Créer tous les modèles avec relations complètes
 */
function createCompleteModels(backendPath) {
    logStep('Models', 'Création des modèles avec relations...');

    // User étendu
    const userModel = `<?php

namespace App\\Models;

use Illuminate\\Contracts\\Auth\\MustVerifyEmail;
use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;
use Illuminate\\Foundation\\Auth\\User as Authenticatable;
use Illuminate\\Notifications\\Notifiable;
use Laravel\\Sanctum\\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name', 'email', 'password', 'google_id', 'discord_id', 'avatar',
        'is_admin', 'is_active', 'last_login_at', 'referral_code', 'referred_by',
    ];

    protected $hidden = ['password', 'remember_token'];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'last_login_at' => 'datetime',
        'is_admin' => 'boolean',
        'is_active' => 'boolean',
    ];

    // Relations
    public function characters() { return $this->hasMany(Character::class); }
    public function warcoins() { return $this->hasOne(Warcoin::class); }
    public function warcoinTransactions() { return $this->hasMany(WarcoinTransaction::class); }
    public function shopOrders() { return $this->hasMany(ShopOrder::class); }
    public function bugReports() { return $this->hasMany(BugReport::class); }
    public function votes() { return $this->hasMany(Vote::class); }
    public function referrals() { return $this->hasMany(Referral::class, 'referrer_id'); }
    public function referredBy() { return $this->belongsTo(User::class, 'referred_by'); }

    // Helper methods
    public function getWarcoinBalance() { return $this->warcoins->amount ?? 0; }
    
    public function addWarcoins($amount, $description = null) {
        $warcoin = $this->warcoins()->firstOrCreate(['amount' => 0]);
        $warcoin->increment('amount', $amount);
        $this->warcoinTransactions()->create([
            'type' => 'earned', 'amount' => $amount,
            'description' => $description ?? "Warcoins ajoutés",
        ]);
        return $warcoin;
    }

    public function spendWarcoins($amount, $description = null) {
        $warcoin = $this->warcoins;
        if (!$warcoin || $warcoin->amount < $amount) return false;
        $warcoin->decrement('amount', $amount);
        $this->warcoinTransactions()->create([
            'type' => 'spent', 'amount' => -$amount,
            'description' => $description ?? "Warcoins dépensés",
        ]);
        return true;
    }
}
`;

    // Tous les autres modèles
    const models = {
        'User.php': userModel,
        'Character.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;

class Character extends Model {
    protected $fillable = ['user_id', 'name', 'class', 'race', 'level', 'experience', 'guild', 'achievement_points', 'gear', 'last_login', 'online', 'total_time_played'];
    protected $casts = ['gear' => 'array', 'last_login' => 'datetime', 'online' => 'boolean'];
    public function user() { return $this->belongsTo(User::class); }
}`,
        'Warcoin.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;

class Warcoin extends Model {
    protected $fillable = ['user_id', 'amount'];
    public function user() { return $this->belongsTo(User::class); }
}`,
        'WarcoinTransaction.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;

class WarcoinTransaction extends Model {
    protected $fillable = ['user_id', 'type', 'amount', 'description', 'metadata'];
    protected $casts = ['metadata' => 'array'];
    public function user() { return $this->belongsTo(User::class); }
}`,
        'News.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;

class News extends Model {
    protected $fillable = ['user_id', 'category_id', 'title', 'slug', 'excerpt', 'content', 'featured_image', 'published', 'published_at', 'views'];
    protected $casts = ['published' => 'boolean', 'published_at' => 'datetime'];
    public function author() { return $this->belongsTo(User::class, 'user_id'); }
    public function category() { return $this->belongsTo(NewsCategory::class); }
}`,
        'NewsCategory.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;

class NewsCategory extends Model {
    protected $fillable = ['name', 'slug', 'color'];
    public function news() { return $this->hasMany(News::class, 'category_id'); }
}`,
        'ShopItem.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;

class ShopItem extends Model {
    protected $fillable = ['name', 'description', 'price', 'category', 'item_id', 'image', 'available', 'featured'];
    protected $casts = ['available' => 'boolean', 'featured' => 'boolean'];
}`,
        'ShopOrder.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;

class ShopOrder extends Model {
    protected $fillable = ['user_id', 'shop_item_id', 'character_name', 'quantity', 'total_price', 'status', 'delivered_at'];
    protected $casts = ['delivered_at' => 'datetime'];
    public function user() { return $this->belongsTo(User::class); }
    public function shopItem() { return $this->belongsTo(ShopItem::class); }
}`,
        'BugReport.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;

class BugReport extends Model {
    protected $fillable = ['user_id', 'title', 'description', 'priority', 'category', 'status', 'admin_response', 'resolved_at'];
    protected $casts = ['resolved_at' => 'datetime'];
    public function user() { return $this->belongsTo(User::class); }
}`,
        'Vote.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;

class Vote extends Model {
    protected $fillable = ['user_id', 'site_name', 'reward_claimed', 'next_vote_at'];
    protected $casts = ['reward_claimed' => 'boolean', 'next_vote_at' => 'datetime'];
    public function user() { return $this->belongsTo(User::class); }
}`,
        'Referral.php': `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;

class Referral extends Model {
    protected $fillable = ['referrer_id', 'referred_id', 'reward_claimed'];
    protected $casts = ['reward_claimed' => 'boolean'];
    public function referrer() { return $this->belongsTo(User::class, 'referrer_id'); }
    public function referred() { return $this->belongsTo(User::class, 'referred_id'); }
}`
    };

    // Écrire tous les modèles
    Object.entries(models).forEach(([filename, content]) => {
        fs.writeFileSync(path.join(backendPath, 'app/Models', filename), content);
    });

    logSuccess(`${Object.keys(models).length} modèles créés avec relations`);
}

/**
 * Créer toutes les migrations avec structure complète
 */
function createCompleteMigrations(backendPath) {
    logStep('Migrations', 'Création des migrations complètes...');

    const migrationsPath = path.join(backendPath, 'database/migrations');
    const timestamp = Date.now();

    const migrations = {
        'extend_users_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration {
    public function up() {
        Schema::table('users', function (Blueprint $table) {
            $table->string('google_id')->nullable()->after('email');
            $table->string('discord_id')->nullable()->after('google_id');
            $table->string('avatar')->nullable()->after('discord_id');
            $table->boolean('is_admin')->default(false)->after('avatar');
            $table->boolean('is_active')->default(true)->after('is_admin');
            $table->timestamp('last_login_at')->nullable()->after('is_active');
            $table->string('referral_code', 10)->unique()->nullable()->after('last_login_at');
            $table->unsignedBigInteger('referred_by')->nullable()->after('referral_code');
            $table->foreign('referred_by')->references('id')->on('users')->onDelete('set null');
            $table->index(['google_id', 'discord_id']);
        });
    }
    public function down() {
        Schema::table('users', function (Blueprint $table) {
            $table->dropForeign(['referred_by']);
            $table->dropColumn(['google_id', 'discord_id', 'avatar', 'is_admin', 'is_active', 'last_login_at', 'referral_code', 'referred_by']);
        });
    }
};`,

        'create_characters_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration {
    public function up() {
        Schema::create('characters', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('name')->unique();
            $table->string('class');
            $table->string('race');
            $table->integer('level')->default(1);
            $table->bigInteger('experience')->default(0);
            $table->string('guild')->nullable();
            $table->integer('achievement_points')->default(0);
            $table->json('gear')->nullable();
            $table->timestamp('last_login')->nullable();
            $table->boolean('online')->default(false);
            $table->integer('total_time_played')->default(0);
            $table->timestamps();
            $table->index(['user_id', 'name']); $table->index('level'); $table->index('online');
        });
    }
    public function down() { Schema::dropIfExists('characters'); }
};`,

        'create_warcoins_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration {
    public function up() {
        Schema::create('warcoins', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->integer('amount')->default(0);
            $table->timestamps();
            $table->unique('user_id');
        });
    }
    public function down() { Schema::dropIfExists('warcoins'); }
};`,

        'create_warcoin_transactions_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration {
    public function up() {
        Schema::create('warcoin_transactions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->enum('type', ['earned', 'spent', 'purchased', 'refunded']);
            $table->integer('amount');
            $table->string('description');
            $table->json('metadata')->nullable();
            $table->timestamps();
            $table->index(['user_id', 'type']); $table->index('created_at');
        });
    }
    public function down() { Schema::dropIfExists('warcoin_transactions'); }
};`,

        'create_news_categories_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration {
    public function up() {
        Schema::create('news_categories', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('color')->default('#D4AF37');
            $table->timestamps();
        });
    }
    public function down() { Schema::dropIfExists('news_categories'); }
};`,

        'create_news_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration {
    public function up() {
        Schema::create('news', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained();
            $table->foreignId('category_id')->constrained('news_categories');
            $table->string('title');
            $table->string('slug')->unique();
            $table->text('excerpt');
            $table->longText('content');
            $table->string('featured_image')->nullable();
            $table->boolean('published')->default(false);
            $table->timestamp('published_at')->nullable();
            $table->integer('views')->default(0);
            $table->timestamps();
            $table->index(['published', 'published_at']); $table->index('category_id'); $table->index('views');
        });
    }
    public function down() { Schema::dropIfExists('news'); }
};`,

        'create_shop_items_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration {
    public function up() {
        Schema::create('shop_items', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('description');
            $table->integer('price');
            $table->string('category');
            $table->integer('item_id')->nullable();
            $table->string('image')->nullable();
            $table->boolean('available')->default(true);
            $table->boolean('featured')->default(false);
            $table->timestamps();
            $table->index(['category', 'available']); $table->index('featured');
        });
    }
    public function down() { Schema::dropIfExists('shop_items'); }
};`,

        'create_shop_orders_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration {
    public function up() {
        Schema::create('shop_orders', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('shop_item_id')->constrained()->onDelete('cascade');
            $table->string('character_name');
            $table->integer('quantity')->default(1);
            $table->integer('total_price');
            $table->enum('status', ['pending', 'delivered', 'failed'])->default('pending');
            $table->timestamp('delivered_at')->nullable();
            $table->timestamps();
            $table->index(['user_id', 'status']); $table->index('character_name');
        });
    }
    public function down() { Schema::dropIfExists('shop_orders'); }
};`,

        'create_bug_reports_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration {
    public function up() {
        Schema::create('bug_reports', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('title');
            $table->longText('description');
            $table->enum('priority', ['low', 'medium', 'high', 'critical'])->default('medium');
            $table->enum('category', ['gameplay', 'quest', 'item', 'spell', 'npc', 'other'])->default('other');
            $table->enum('status', ['open', 'in_progress', 'resolved', 'closed'])->default('open');
            $table->longText('admin_response')->nullable();
            $table->timestamp('resolved_at')->nullable();
            $table->timestamps();
            $table->index(['status', 'priority']); $table->index(['user_id', 'status']);
        });
    }
    public function down() { Schema::dropIfExists('bug_reports'); }
};`,

        'create_votes_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration {
    public function up() {
        Schema::create('votes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('site_name');
            $table->boolean('reward_claimed')->default(false);
            $table->timestamp('next_vote_at');
            $table->timestamps();
            $table->unique(['user_id', 'site_name']); $table->index('next_vote_at');
        });
    }
    public function down() { Schema::dropIfExists('votes'); }
};`,

        'create_referrals_table.php': `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration {
    public function up() {
        Schema::create('referrals', function (Blueprint $table) {
            $table->id();
            $table->foreignId('referrer_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('referred_id')->constrained('users')->onDelete('cascade');
            $table->boolean('reward_claimed')->default(false);
            $table->timestamps();
            $table->unique(['referrer_id', 'referred_id']);
        });
    }
    public function down() { Schema::dropIfExists('referrals'); }
};`
    };

    // Écrire toutes les migrations avec timestamps corrects
    Object.entries(migrations).forEach(([filename, content], index) => {
        const migrationTimestamp = new Date(timestamp + (index * 1000)).toISOString()
            .replace(/[-:T]/g, '').substring(0, 14);
        const fullFilename = `${migrationTimestamp}_${filename}`;
        fs.writeFileSync(path.join(migrationsPath, fullFilename), content);
    });

    logSuccess(`${Object.keys(migrations).length} migrations créées`);
}

// Continue dans le prochain fichier car le script devient trop long...
module.exports = {
    readConfig,
    checkRequirements,
    installNodeDependencies,
    createLaravelProject,
    createCompleteModels,
    createCompleteMigrations
};