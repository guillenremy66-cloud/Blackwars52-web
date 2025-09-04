# 🛠️ Guide Installation Backend Laravel - Blackwars52

## 📖 Guide Complet Backend

Ce guide vous explique comment installer et configurer le backend Laravel complet pour Blackwars52.

---

## 🎯 Avant de Commencer

### Prérequis
- **Frontend Blackwars52** déjà installé et fonctionnel
- **Connaissances de base** en PHP/Laravel (recommandé)
- **Temps d'installation** : 30-60 minutes

### Ce que vous allez obtenir
- **API RESTful complète** pour toutes les fonctionnalités
- **Authentification sécurisée** avec Laravel Sanctum
- **Base de données MySQL** optimisée pour gaming
- **OAuth Google/Discord** pour connexion sociale
- **Panel admin fonctionnel** avec vraies données
- **Système Warcoin** complet avec transactions

---

## 💻 Installation des Dépendances

### Windows

#### Option 1 : XAMPP (Recommandé débutants)
```bash
# 1. Télécharger XAMPP (PHP 8.3+)
# https://www.apachefriends.org/download.html

# 2. Installer XAMPP avec MySQL et Apache

# 3. Télécharger Composer
# https://getcomposer.org/Composer-Setup.exe

# 4. Démarrer XAMPP Control Panel
# Démarrer Apache et MySQL
```

#### Option 2 : Installation Manuelle
```bash
# 1. PHP 8.3+ depuis https://windows.php.net/download/
# 2. Composer depuis https://getcomposer.org/download/
# 3. MySQL depuis https://dev.mysql.com/downloads/mysql/

# Vérifier les installations
php --version
composer --version
mysql --version
```

### Mac

#### Option 1 : Homebrew (Recommandé)
```bash
# Installer Homebrew si nécessaire
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Installer les dépendances
brew install php@8.3
brew install composer
brew install mysql

# Démarrer les services
brew services start mysql
brew services start php@8.3

# Vérifier
php --version
composer --version
mysql --version
```

#### Option 2 : Laravel Valet (Développeurs expérimentés)
```bash
# Installer Laravel Valet pour un environnement de dev optimal
composer global require laravel/valet
valet install
```

### Linux (Ubuntu/Debian)

```bash
# 1. Mettre à jour le système
sudo apt update && sudo apt upgrade -y

# 2. Installer PHP 8.3 et toutes les extensions nécessaires
sudo apt install software-properties-common
sudo add-apt-repository ppa:ondrej/php
sudo apt update

sudo apt install php8.3 php8.3-cli php8.3-fpm php8.3-mysql \
    php8.3-xml php8.3-curl php8.3-zip php8.3-gd php8.3-mbstring \
    php8.3-bcmath php8.3-json php8.3-tokenizer php8.3-ctype \
    php8.3-fileinfo php8.3-dom

# 3. Installer Composer
curl -sS https://getcomposer.org/installer | php
sudo mv composer.phar /usr/local/bin/composer
sudo chmod +x /usr/local/bin/composer

# 4. Installer MySQL
sudo apt install mysql-server

# 5. Sécuriser MySQL
sudo mysql_secure_installation

# 6. Vérifier les installations
php --version
composer --version
mysql --version
```

---

## 🗄️ Configuration Base de Données

### Création de la Base MySQL

#### Via Ligne de Commande
```bash
# Se connecter à MySQL
mysql -u root -p

# Créer la base et l'utilisateur
CREATE DATABASE blackwars52_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'blackwars52_user'@'localhost' IDENTIFIED BY 'VotreMotDePasseSecurise123!';
GRANT ALL PRIVILEGES ON blackwars52_db.* TO 'blackwars52_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

#### Via phpMyAdmin (XAMPP/WAMP)
1. **Ouvrir** phpMyAdmin : http://localhost/phpmyadmin
2. **Cliquer** "Nouvelle base de données"
3. **Nom** : `blackwars52_db`
4. **Interclassement** : `utf8mb4_unicode_ci`
5. **Créer**

#### Via MySQL Workbench
1. **Ouvrir** MySQL Workbench
2. **Se connecter** au serveur local
3. **Créer schema** `blackwars52_db`
4. **Créer utilisateur** avec tous les privilèges

---

## 🏗️ Installation du Projet Laravel

### Étape 1 : Créer le Projet

```bash
# Aller dans votre dossier principal Blackwars52
cd Web-blacwars52

# Créer le dossier backend
mkdir backend
cd backend

# Créer le projet Laravel
composer create-project laravel/laravel . "^10.0"
```

### Étape 2 : Installer les Packages Gaming

```bash
# Packages d'authentification et API
composer require laravel/sanctum
composer require laravel/socialite

# Packages pour fonctionnalités gaming
composer require spatie/laravel-permission  # Gestion des rôles
composer require pusher/pusher-php-server   # WebSocket en temps réel
composer require intervention/image         # Gestion d'images

# Packages de développement
composer require --dev laravel/telescope    # Debug et monitoring
composer require --dev barryvdh/laravel-debugbar  # Debug bar
```

### Étape 3 : Configuration Environnement

```bash
# Copier le fichier d'environnement
cp .env.example .env

# Générer la clé d'application
php artisan key:generate
```

**Modifiez le fichier `.env` :**
```bash
# Application
APP_NAME=Blackwars52
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000
FRONTEND_URL=http://localhost:3000

# Base de données
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=blackwars52_db
DB_USERNAME=blackwars52_user
DB_PASSWORD=VotreMotDePasseSecurise123!

# Session et cache
SESSION_DRIVER=database
CACHE_DRIVER=file
QUEUE_CONNECTION=database

# Mail (configuration basique)
MAIL_MAILER=log
MAIL_FROM_ADDRESS="noreply@blackwars52.com"
MAIL_FROM_NAME="${APP_NAME}"

# Laravel Sanctum
SANCTUM_STATEFUL_DOMAINS=localhost:3000,127.0.0.1:3000

# Uploads
FILESYSTEM_DISK=local
```

---

## 🔧 Configuration Laravel

### Configuration Sanctum

```bash
# Publier la configuration Sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
```

**Modifier `config/sanctum.php` :**
```php
'stateful' => explode(',', env('SANCTUM_STATEFUL_DOMAINS', sprintf(
    '%s%s',
    'localhost,localhost:3000,127.0.0.1,127.0.0.1:8000,::1',
    Sanctum::currentApplicationUrlWithPort()
))),
```

**Modifier `config/cors.php` :**
```php
'paths' => ['api/*', 'sanctum/csrf-cookie', 'auth/*'],
'allowed_origins' => ['http://localhost:3000', 'http://127.0.0.1:3000'],
'allowed_headers' => ['*'],
'exposed_headers' => [],
'max_age' => 0,
'supports_credentials' => true,
```

### Configuration des Services

**Créer `config/services.php` OAuth :**
```php
'google' => [
    'client_id' => env('GOOGLE_CLIENT_ID'),
    'client_secret' => env('GOOGLE_CLIENT_SECRET'),
    'redirect' => env('GOOGLE_REDIRECT_URI'),
],

'discord' => [
    'client_id' => env('DISCORD_CLIENT_ID'),
    'client_secret' => env('DISCORD_CLIENT_SECRET'),
    'redirect' => env('DISCORD_REDIRECT_URI'),
],
```

---

## 🗃️ Création des Tables de Base

### Migrations Blackwars52

```bash
# Créer toutes les migrations gaming
php artisan make:migration create_characters_table
php artisan make:migration create_warcoins_table
php artisan make:migration create_shop_items_table
php artisan make:migration create_shop_orders_table
php artisan make:migration create_news_table
php artisan make:migration create_news_categories_table
php artisan make:migration create_bug_reports_table
php artisan make:migration create_server_stats_table
php artisan make:migration create_votes_table
php artisan make:migration create_referrals_table
```

### Exemples de Migrations

**Characters Table (`database/migrations/xxx_create_characters_table.php`) :**
```php
public function up()
{
    Schema::create('characters', function (Blueprint $table) {
        $table->id();
        $table->foreignId('user_id')->constrained()->onDelete('cascade');
        $table->string('name')->unique();
        $table->string('class'); // Warrior, Paladin, etc.
        $table->string('race');  // Human, Orc, etc.
        $table->integer('level')->default(1);
        $table->bigInteger('experience')->default(0);
        $table->string('guild')->nullable();
        $table->integer('achievement_points')->default(0);
        $table->json('gear')->nullable(); // Équipement
        $table->timestamp('last_login')->nullable();
        $table->boolean('online')->default(false);
        $table->timestamps();
        
        $table->index(['user_id', 'name']);
        $table->index('level');
    });
}
```

**Warcoins Table (`database/migrations/xxx_create_warcoins_table.php`) :**
```php
public function up()
{
    Schema::create('warcoins', function (Blueprint $table) {
        $table->id();
        $table->foreignId('user_id')->constrained()->onDelete('cascade');
        $table->integer('amount')->default(0);
        $table->timestamps();
    });

    Schema::create('warcoin_transactions', function (Blueprint $table) {
        $table->id();
        $table->foreignId('user_id')->constrained()->onDelete('cascade');
        $table->string('type'); // earned, spent, purchased
        $table->integer('amount'); // Positif ou négatif
        $table->string('description');
        $table->json('metadata')->nullable(); // Détails de la transaction
        $table->timestamps();
        
        $table->index(['user_id', 'type']);
        $table->index('created_at');
    });
}
```

**News Table (`database/migrations/xxx_create_news_table.php`) :**
```php
public function up()
{
    Schema::create('news_categories', function (Blueprint $table) {
        $table->id();
        $table->string('name');
        $table->string('slug')->unique();
        $table->string('color')->default('#D4AF37');
        $table->timestamps();
    });

    Schema::create('news', function (Blueprint $table) {
        $table->id();
        $table->foreignId('user_id')->constrained(); // Auteur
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
        
        $table->index(['published', 'published_at']);
        $table->index('category_id');
    });
}
```

### Lancer les Migrations

```bash
# Exécuter toutes les migrations
php artisan migrate

# Vérifier que tout est créé
php artisan migrate:status
```

---

## 🌱 Seeders et Données de Test

### Créer les Seeders

```bash
# Créer les seeders
php artisan make:seeder UserSeeder
php artisan make:seeder NewsSeeder
php artisan make:seeder ShopItemSeeder
php artisan make:seeder ServerStatsSeeder
```

**UserSeeder (`database/seeders/UserSeeder.php`) :**
```php
public function run()
{
    // Créer admin
    $admin = User::create([
        'name' => 'Admin Blackwars52',
        'email' => 'admin@blackwars52.com',
        'password' => Hash::make('AdminPass123!'),
        'email_verified_at' => now(),
    ]);

    // Créer utilisateurs de test
    User::factory(10)->create();
    
    // Créer des warcoins pour l'admin
    Warcoin::create([
        'user_id' => $admin->id,
        'amount' => 1000
    ]);
}
```

**Lancer les Seeders :**
```bash
# Lancer tous les seeders
php artisan db:seed

# Ou seeder spécifique
php artisan db:seed --class=UserSeeder
```

---

## 🌐 Configuration OAuth

### Google OAuth

1. **Google Cloud Console** : https://console.cloud.google.com/
2. **Créer un projet** "Blackwars52"  
3. **APIs & Services > Identifiants**
4. **Créer un ID client OAuth 2.0**

**Configuration :**
- **Type d'application** : Application Web
- **URI de redirection autorisés** :
  ```
  http://localhost:8000/auth/google/callback
  http://127.0.0.1:8000/auth/google/callback
  https://votre-domaine.com/auth/google/callback
  ```

### Discord OAuth

1. **Discord Developer Portal** : https://discord.com/developers/applications
2. **New Application** "Blackwars52"
3. **OAuth2 > Redirects**

**Configuration :**
- **Redirect URIs** :
  ```
  http://localhost:8000/auth/discord/callback
  http://127.0.0.1:8000/auth/discord/callback
  https://votre-domaine.com/auth/discord/callback
  ```

### Variables Environnement OAuth

**Ajouter dans `.env` :**
```bash
# Google OAuth
GOOGLE_CLIENT_ID=votre-google-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=votre-google-client-secret
GOOGLE_REDIRECT_URI=http://localhost:8000/auth/google/callback

# Discord OAuth  
DISCORD_CLIENT_ID=votre-discord-client-id
DISCORD_CLIENT_SECRET=votre-discord-client-secret
DISCORD_REDIRECT_URI=http://localhost:8000/auth/discord/callback
```

---

## 🚀 Création des Routes et Contrôleurs

### API Routes

**Créer `routes/api.php` :**
```php
use App\Http\Controllers\Api\{
    AuthController,
    CharacterController,
    WarcoinController,
    NewsController,
    ShopController,
    BugReportController,
    ServerController
};

// Routes publiques
Route::get('/health', function () {
    return response()->json(['status' => 'ok', 'server' => 'Blackwars52']);
});

Route::get('/server-status', [ServerController::class, 'status']);
Route::get('/news', [NewsController::class, 'index']);
Route::get('/news/{slug}', [NewsController::class, 'show']);
Route::get('/shop/items', [ShopController::class, 'items']);

// Auth routes
Route::post('/auth/login', [AuthController::class, 'login']);
Route::post('/auth/register', [AuthController::class, 'register']);
Route::get('/auth/google', [AuthController::class, 'googleRedirect']);
Route::get('/auth/google/callback', [AuthController::class, 'googleCallback']);
Route::get('/auth/discord', [AuthController::class, 'discordRedirect']);
Route::get('/auth/discord/callback', [AuthController::class, 'discordCallback']);

// Routes protégées
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);
    
    // Characters
    Route::apiResource('characters', CharacterController::class);
    
    // Warcoins
    Route::get('/warcoins/balance', [WarcoinController::class, 'balance']);
    Route::get('/warcoins/transactions', [WarcoinController::class, 'transactions']);
    Route::post('/warcoins/purchase', [WarcoinController::class, 'purchase']);
    
    // Shop
    Route::post('/shop/purchase', [ShopController::class, 'purchase']);
    Route::get('/shop/orders', [ShopController::class, 'orders']);
    
    // Bug Reports
    Route::apiResource('bug-reports', BugReportController::class);
});

// Routes Admin
Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function () {
    Route::apiResource('news', NewsController::class);
    Route::apiResource('shop-items', ShopController::class);
    Route::get('/stats/dashboard', [ServerController::class, 'dashboard']);
    Route::get('/users', [AuthController::class, 'allUsers']);
});
```

### Créer les Contrôleurs

```bash
# Créer tous les contrôleurs API
php artisan make:controller Api/AuthController
php artisan make:controller Api/CharacterController
php artisan make:controller Api/WarcoinController
php artisan make:controller Api/NewsController
php artisan make:controller Api/ShopController
php artisan make:controller Api/BugReportController
php artisan make:controller Api/ServerController
```

### Exemple de Contrôleur

**AuthController (`app/Http/Controllers/Api/AuthController.php`) :**
```php
<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Laravel\Socialite\Facades\Socialite;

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

        // Créer le wallet Warcoins initial
        $user->warcoins()->create(['amount' => 100]); // Bonus d'inscription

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
        return response()->json($request->user()->load('warcoins', 'characters'));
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

            // Redirection vers le frontend avec le token
            return redirect(env('FRONTEND_URL') . '/auth/callback?token=' . $token);
            
        } catch (\Exception $e) {
            return redirect(env('FRONTEND_URL') . '/auth?error=oauth_failed');
        }
    }
}
```

---

## 🔄 Démarrage et Test

### Démarrer le Serveur

```bash
# Dans le dossier backend/
php artisan serve

# Le serveur démarre sur http://localhost:8000
```

### Tests de Base

```bash
# Tester l'API de santé
curl http://localhost:8000/api/health

# Tester avec des données
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123","password_confirmation":"password123"}'
```

### Optimisations de Production

```bash
# Cache des configurations
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Optimisations Composer
composer dump-autoload --optimize

# Storage link pour les uploads
php artisan storage:link
```

---

## 🔧 Connexion Frontend-Backend

### Configuration Frontend

**Modifier `Web-blacwars52/current/.env.local` :**
```bash
# API Backend
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_BASE_URL=http://localhost:8000

# OAuth (si configuré)
REACT_APP_GOOGLE_CLIENT_ID=votre-google-client-id
REACT_APP_DISCORD_CLIENT_ID=votre-discord-client-id

# Informations serveur
REACT_APP_SITE_NAME=VotreServeur
REACT_APP_WOW_SERVER_HOST=login.votre-serveur.com
REACT_APP_WOW_SERVER_VERSION=3.3.5a
```

### Test Complet

```bash
# 1. Backend actif
# http://localhost:8000

# 2. Frontend actif  
# http://localhost:3000

# 3. Test API depuis le frontend
# Les appels API doivent maintenant fonctionner
```

---

## 🎉 Installation Terminée !

**Votre stack Blackwars52 est maintenant complet :**

- ✅ **Frontend React** (port 3000)
- ✅ **Backend Laravel** (port 8000) 
- ✅ **Base MySQL** configurée
- ✅ **API RESTful** fonctionnelle
- ✅ **Authentification** Sanctum
- ✅ **OAuth** Google/Discord
- ✅ **Système Warcoin** opérationnel

**🎮 Votre serveur WoW a maintenant un backend professionnel ! ⚔️👑**