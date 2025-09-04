# 🎮 Blackwars52 - Guide d'Installation et Configuration

## 📋 Aperçu du Projet

**Blackwars52** est un site web moderne et complet pour un serveur privé World of Warcraft Wrath of the Lich King, développé avec **React 18 + TypeScript + Tailwind CSS v4** (frontend) et **Laravel 10+ + MySQL + Nginx + PHP 8.3** (backend). Le projet offre une expérience immersive avec un design sombre épique inspiré de l'univers d'Arthas et de la Couronne de Glace.

### 🏗️ Architecture Technique Complète
- **Frontend** : React 18 + TypeScript + Tailwind v4 + Motion + Recharts
- **Backend** : Laravel 10+ + PHP 8.3 + Laravel Sanctum + Socialite
- **Base de données** : MySQL 8.0+ avec optimisations gaming
- **Serveur web** : Nginx avec SSL
- **Authentification** : Laravel Sanctum + OAuth (Google/Discord)
- **API** : RESTful Laravel API complètement intégrée
- **Infrastructure** : Services React, Hooks personnalisés, Providers Context

### 🎨 Design System & Palette
- **Noir dominant** : `#0B0B0F` (Arrière-plan principal)
- **Or Blackwars** : `#D4AF37` (Accents premium & boutons primaires)
- **Bleu glacial** : `#4CC9F0` (Éléments interactifs & secondaires)
- **Effets visuels** : Glow subtils, Glassmorphism, Animations CSS
- **Typographie** : Montserrat (corps) + Cinzel (titres épiques)

### 🎯 Fonctionnalités Complètes
- **🏠 Page d'accueil** avec section héro immersive + statut serveur en temps réel
- **🔐 Système d'authentification** complet (connexion/inscription + OAuth Google/Discord)
- **🛒 Boutique** avec intégration Warcoin + paiements + historique
- **⚙️ Panel administrateur** complet (6 modules : serveur, news, shop, warcoins, bugs, stats)
- **👤 Panel client** complet (8 sections : dashboard, profil, personnages, boutique, votes, parrainage, support, paramètres)
- **📰 Système d'actualités** avec filtrage par catégories + éditeur riche
- **🐛 Bug tracker** intégré avec gestion des priorités + assignations
- **📄 Pages légales** complètes (CGU, Confidentialité, Mentions légales)
- **🔗 Infrastructure API** complète avec hooks React + services TypeScript

---

## 📚 Historique des Modifications Principales

### ✨ Phase 1 : Structure de Base
- **Setup initial** : Configuration React + TypeScript + Tailwind v4
- **Design system** : Création des couleurs custom Blackwars52
- **Typographie** : Intégration Montserrat (corps) + Cinzel (titres épiques)
- **Layout responsive** : Grille 12 colonnes avec approche mobile-first

### 🎭 Phase 2 : Composants Visuels
- **HeroSection** : Background Arthas avec effets de parallaxe
- **Header/Footer** : Navigation complète avec effet glassmorphism
- **ServerStatus** : 4 cartes compactes (serveur, joueurs, uptime, latence)
- **NewsSection** : Système d'actualités avec preview et pagination
- **ParticleConnector** : Transitions fluides entre sections

### 🔐 Phase 3 : Authentification
- **AuthPage** : Onglets connexion/inscription avec design harmonisé
- **Intégration sociale** : Boutons Google et Discord stylés
- **Formulaires** : Validation côté client avec React Hook Form
- **UX** : Transitions smooth entre les pages

### 🏪 Phase 4 : Système Commercial
- **ShopPage** : Boutique avec catégories (Montures, Équipements, etc.)
- **WarcoinPage** : Gestion de la monnaie officielle du serveur
- **Packs premium** : Système de packs avec bonus exclusifs
- **Interface d'achat** : Design épique avec effets visuels

### ⚙️ Phase 5 : Panels d'Administration
- **AdminPage** : 6 modules complets
  - Gestion Serveur (status, maintenance, configurations)
  - Gestion Actualités (CRUD complet, catégories, médias)
  - Gestion Boutique (produits, prix, stocks, promotions)
  - Gestion Warcoins (transactions, génération, historique)
  - Bug Tracker Admin (résolution, priorités, assignations)
  - Dashboard Statistiques (graphiques, métriques, analytics)

### 👤 Phase 6 : Panel Client
- **ClientPanelPage** : 8 sections fonctionnelles
  - Dashboard (vue d'ensemble, statistiques personnelles)
  - Profil (informations, avatar, préférences)
  - Personnages (liste, détails, statistiques)
  - Boutique Client (historique achats, wishlist)
  - Votes (sites de vote, récompenses, classements)
  - Parrainage (liens, bonus, statistiques)
  - Support (tickets, FAQ, contact)
  - Paramètres (compte, notifications, sécurité)

### 🎨 Phase 7 : Améliorations Visuelles
- **Effets pulse** : Animation background logo Blackwars52
- **Glassmorphism** : Effets de verre sur les cartes et modales
- **Glow effects** : Lueurs dorées et glacées sur les éléments interactifs
- **Animations CSS** : Float, drift, fade-in pour les éléments

### 📱 Phase 8 : Optimisations
- **Responsive design** : Adaptation mobile/tablette/desktop
- **Performance** : Lazy loading, optimisation images
- **Accessibilité** : Navigation clavier, contrastes
- **SEO ready** : Structure sémantique, meta tags

### 🔗 Phase 9 : Infrastructure API Complète *(NOUVEAU)*
- **Services React** : Tous les services connectés au backend Laravel
  - authService.ts (authentification complète)
  - newsService.ts (CRUD actualités)
  - shopService.ts (boutique + transactions)
  - warcoinService.ts (gestion monnaie)
  - bugService.ts (bug tracker)
  - serverService.ts (statut serveur)
- **Hooks personnalisés** : useApi.ts + useAuth.tsx pour state management
- **Types TypeScript** : Définitions complètes pour toutes les entités
- **Providers Context** : AppProvider pour state global
- **Configuration environnement** : lib/env.ts avec validation

### 🎯 Phase 10 : Intégration Backend Complète *(NOUVEAU)*
- **Contrôleurs Laravel** : API endpoints pour tous les modules
- **Middleware** : Authentification, autorisation, validation
- **Modèles Eloquent** : Relations complètes entre entités
- **Migrations** : Structure base de données optimisée gaming
- **Seeders** : Données de test et utilisateurs admin
- **Routes API** : Organisation RESTful complète

---

## 🚀 Installation et Configuration

### 📦 Prérequis

#### Frontend (React)
```bash
# Node.js version 18+
node --version

# npm ou yarn
npm --version
```

#### Backend (Laravel)
```bash
# PHP 8.3+
php --version

# Composer
composer --version

# MySQL 8.0+
mysql --version

# Nginx
nginx -v
```

### 🔧 Installation Frontend

```bash
# Cloner le projet frontend
git clone [URL_DU_REPO_FRONTEND]
cd blackwars52-frontend

# Installer les dépendances
npm install

# Ou avec yarn
yarn install
```

### 🗃️ Dépendances Frontend Complètes
```json
{
  "react": "^18.0.0",
  "react-dom": "^18.0.0",
  "typescript": "^5.0.0",
  "tailwindcss": "^4.0.0",
  "lucide-react": "latest",
  "recharts": "latest",
  "react-hook-form": "7.55.0",
  "motion": "latest",
  "sonner": "2.0.3",
  "axios": "^1.6.0",
  "@types/react": "^18.0.0",
  "@types/react-dom": "^18.0.0",
  "@types/node": "^20.0.0"
}
```

### 🗃️ Dépendances Backend Laravel Complètes
```bash
# Composer packages essentiels
composer require laravel/sanctum
composer require laravel/socialite
composer require socialiteproviders/discord
composer require socialiteproviders/google

# Packages utilitaires
composer require laravel/telescope  # Debug en développement
composer require spatie/laravel-permission  # Gestion des rôles
composer require intervention/image  # Manipulation d'images
composer require predis/predis  # Redis pour cache
```

### 🔧 Installation Backend Laravel

```bash
# Cloner le projet backend
git clone [URL_DU_REPO_BACKEND]
cd blackwars52-backend

# Installer les dépendances PHP
composer install

# Copier le fichier d'environnement
cp .env.example .env

# Générer la clé d'application
php artisan key:generate

# Installer Laravel Sanctum pour l'authentification API
composer require laravel/sanctum

# Publier la configuration Sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
```

---

## 🗄️ Configuration Base de Données MySQL

### 🐬 Installation et Configuration MySQL

#### 1. Installation MySQL 8.0+
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install mysql-server mysql-client

# CentOS/RHEL
sudo yum install mysql-server mysql

# Démarrer MySQL
sudo systemctl start mysql
sudo systemctl enable mysql

# Sécuriser l'installation
sudo mysql_secure_installation
```

#### 2. Créer la Base de Données
```sql
-- Connexion MySQL
mysql -u root -p

-- Créer la base de données
CREATE DATABASE blackwars52_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Créer un utilisateur dédié
CREATE USER 'blackwars52_user'@'localhost' IDENTIFIED BY 'mot_de_passe_securise';
GRANT ALL PRIVILEGES ON blackwars52_db.* TO 'blackwars52_user'@'localhost';
FLUSH PRIVILEGES;
```

#### 3. Migrations Laravel

```bash
# Dans le dossier backend Laravel
php artisan make:migration create_users_table
php artisan make:migration create_characters_table
php artisan make:migration create_shop_items_table
php artisan make:migration create_orders_table
php artisan make:migration create_news_table
php artisan make:migration create_bug_reports_table
php artisan make:migration create_votes_table
php artisan make:migration create_referrals_table
```

#### 4. Structure des Tables (Migrations Laravel)

##### Migration Users (utilisateurs étendus)
```php
<?php
// database/migrations/xxxx_create_users_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('username')->unique();
            $table->string('email')->unique();
            $table->timestamp('email_verified_at')->nullable();
            $table->string('password');
            $table->string('avatar_url')->nullable();
            $table->integer('warcoins')->default(0);
            $table->enum('role', ['user', 'moderator', 'admin'])->default('user');
            $table->string('google_id')->nullable();
            $table->string('discord_id')->nullable();
            $table->rememberToken();
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('users');
    }
};
```

##### Migration Characters
```php
<?php
// database/migrations/xxxx_create_characters_table.php

return new class extends Migration
{
    public function up()
    {
        Schema::create('characters', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('name', 50);
            $table->string('class', 20);
            $table->integer('level')->default(1);
            $table->string('race', 20);
            $table->string('guild', 100)->nullable();
            $table->string('server', 50)->default('Blackwars52');
            $table->timestamps();
            
            $table->index(['user_id', 'name']);
        });
    }

    public function down()
    {
        Schema::dropIfExists('characters');
    }
};
```

##### Migration Shop Items
```php
<?php
// database/migrations/xxxx_create_shop_items_table.php

return new class extends Migration
{
    public function up()
    {
        Schema::create('shop_items', function (Blueprint $table) {
            $table->id();
            $table->string('name', 100);
            $table->text('description');
            $table->integer('price');
            $table->string('category', 50);
            $table->string('image_url')->nullable();
            $table->boolean('in_stock')->default(true);
            $table->json('metadata')->nullable(); // Données additionnelles
            $table->timestamps();
            
            $table->index(['category', 'in_stock']);
        });
    }

    public function down()
    {
        Schema::dropIfExists('shop_items');
    }
};
```

##### Migration Orders
```php
<?php
// database/migrations/xxxx_create_orders_table.php

return new class extends Migration
{
    public function up()
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('shop_item_id')->constrained()->onDelete('cascade');
            $table->integer('quantity')->default(1);
            $table->integer('total_price');
            $table->enum('status', ['pending', 'completed', 'cancelled', 'refunded'])->default('pending');
            $table->timestamps();
            
            $table->index(['user_id', 'status']);
        });
    }

    public function down()
    {
        Schema::dropIfExists('orders');
    }
};
```

##### Migration News
```php
<?php
// database/migrations/xxxx_create_news_table.php

return new class extends Migration
{
    public function up()
    {
        Schema::create('news', function (Blueprint $table) {
            $table->id();
            $table->string('title', 200);
            $table->text('content');
            $table->text('excerpt')->nullable();
            $table->string('category', 50);
            $table->string('image_url')->nullable();
            $table->foreignId('author_id')->constrained('users')->onDelete('cascade');
            $table->boolean('published')->default(false);
            $table->timestamp('published_at')->nullable();
            $table->timestamps();
            
            $table->index(['published', 'category', 'published_at']);
        });
    }

    public function down()
    {
        Schema::dropIfExists('news');
    }
};
```

##### Migration Bug Reports
```php
<?php
// database/migrations/xxxx_create_bug_reports_table.php

return new class extends Migration
{
    public function up()
    {
        Schema::create('bug_reports', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('title', 200);
            $table->text('description');
            $table->string('category', 50);
            $table->enum('priority', ['low', 'medium', 'high', 'critical'])->default('medium');
            $table->enum('status', ['open', 'in_progress', 'resolved', 'closed'])->default('open');
            $table->foreignId('assigned_to')->nullable()->constrained('users')->onDelete('set null');
            $table->timestamps();
            
            $table->index(['status', 'priority']);
        });
    }

    public function down()
    {
        Schema::dropIfExists('bug_reports');
    }
};
```

##### Migration Votes (NOUVEAU)
```php
<?php
// database/migrations/xxxx_create_votes_table.php

return new class extends Migration
{
    public function up()
    {
        Schema::create('votes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('site_name', 100);
            $table->string('site_url');
            $table->integer('reward_warcoins')->default(10);
            $table->timestamp('voted_at');
            $table->timestamp('next_vote_at');
            $table->timestamps();
            
            $table->index(['user_id', 'site_name']);
            $table->unique(['user_id', 'site_name', 'voted_at']);
        });
    }

    public function down()
    {
        Schema::dropIfExists('votes');
    }
};
```

##### Migration Referrals (NOUVEAU)
```php
<?php
// database/migrations/xxxx_create_referrals_table.php

return new class extends Migration
{
    public function up()
    {
        Schema::create('referrals', function (Blueprint $table) {
            $table->id();
            $table->foreignId('referrer_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('referred_id')->constrained('users')->onDelete('cascade');
            $table->string('referral_code', 20)->unique();
            $table->integer('bonus_warcoins')->default(50);
            $table->boolean('bonus_claimed')->default(false);
            $table->timestamp('claimed_at')->nullable();
            $table->timestamps();
            
            $table->index(['referrer_id', 'bonus_claimed']);
        });
    }

    public function down()
    {
        Schema::dropIfExists('referrals');
    }
};
```

##### Migration Warcoin Transactions (NOUVEAU)
```php
<?php
// database/migrations/xxxx_create_warcoin_transactions_table.php

return new class extends Migration
{
    public function up()
    {
        Schema::create('warcoin_transactions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->integer('amount'); // Positif = gain, Négatif = dépense
            $table->enum('type', ['purchase', 'vote_reward', 'referral_bonus', 'admin_adjustment', 'shop_purchase']);
            $table->text('description');
            $table->json('metadata')->nullable();
            $table->timestamps();
            
            $table->index(['user_id', 'type', 'created_at']);
        });
    }

    public function down()
    {
        Schema::dropIfExists('warcoin_transactions');
    }
};
```

#### 5. Exécuter les Migrations
```bash
# Configurer la base de données dans .env
php artisan migrate

# Publier les configurations Sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"

# Créer des données de test (optionnel)
php artisan make:seeder DatabaseSeeder
php artisan make:seeder UserSeeder
php artisan make:seeder ShopItemSeeder
php artisan make:seeder NewsSeeder
php artisan db:seed

# Créer les liens symboliques pour les fichiers
php artisan storage:link
```

---

## 🔐 Configuration Google OAuth avec Laravel

### 1. Console Google Cloud

#### Étape 1 : Créer un Projet
```bash
# Aller sur https://console.cloud.google.com
# Créer un nouveau projet "Blackwars52"
# Activer l'API Google+ et Google Identity API
```

#### Étape 2 : Configurer OAuth 2.0
```bash
# Aller dans "APIs & Services" > "Credentials"
# Créer un "OAuth 2.0 Client ID"
# Type d'application : Web application
# Nom : "Blackwars52 Web Client"
```

#### Étape 3 : URLs Autorisées
```
# JavaScript origins autorisées
http://localhost:3000
http://localhost:8000
https://api.blackwars52.com
https://blackwars52.com

# URIs de redirection autorisés
http://localhost:8000/auth/google/callback
https://api.blackwars52.com/auth/google/callback
```

#### Étape 4 : Récupérer les Identifiants
```bash
# Noter le Client ID et Client Secret
# Format : 1234567890-abcdef.apps.googleusercontent.com
```

### 2. Configuration Laravel Socialite

#### Installation
```bash
# Installer Laravel Socialite
composer require laravel/socialite

# Publier la configuration (optionnel)
php artisan vendor:publish --provider="Laravel\Socialite\SocialiteServiceProvider"
```

#### Configuration dans config/services.php
```php
<?php
// config/services.php

return [
    // ... autres services

    'google' => [
        'client_id' => env('GOOGLE_CLIENT_ID'),
        'client_secret' => env('GOOGLE_CLIENT_SECRET'),
        'redirect' => env('GOOGLE_REDIRECT_URI', env('APP_URL').'/auth/google/callback'),
    ],
];
```

#### Routes OAuth (routes/web.php)
```php
<?php
// routes/web.php

use App\Http\Controllers\Auth\GoogleController;

Route::prefix('auth')->group(function () {
    Route::get('google', [GoogleController::class, 'redirectToGoogle']);
    Route::get('google/callback', [GoogleController::class, 'handleGoogleCallback']);
});
```

#### Controller Google OAuth
```php
<?php
// app/Http/Controllers/Auth/GoogleController.php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Laravel\Socialite\Facades\Socialite;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;

class GoogleController extends Controller
{
    public function redirectToGoogle()
    {
        return Socialite::driver('google')->redirect();
    }

    public function handleGoogleCallback()
    {
        try {
            $googleUser = Socialite::driver('google')->user();
            
            $user = User::where('google_id', $googleUser->id)
                       ->orWhere('email', $googleUser->email)
                       ->first();

            if ($user) {
                // Mettre à jour les informations Google si nécessaire
                $user->update([
                    'google_id' => $googleUser->id,
                    'avatar_url' => $googleUser->avatar,
                ]);
            } else {
                // Créer un nouveau utilisateur
                $user = User::create([
                    'username' => $this->generateUniqueUsername($googleUser->name),
                    'email' => $googleUser->email,
                    'google_id' => $googleUser->id,
                    'avatar_url' => $googleUser->avatar,
                    'email_verified_at' => now(),
                    'password' => bcrypt(Str::random(16)), // Mot de passe aléatoire
                ]);
            }

            Auth::login($user);

            // Redirection vers le frontend avec token
            $token = $user->createToken('auth_token')->plainTextToken;
            
            return redirect(env('FRONTEND_URL', 'http://localhost:3000') . '/auth/callback?token=' . $token);
            
        } catch (\Exception $e) {
            return redirect(env('FRONTEND_URL', 'http://localhost:3000') . '/auth?error=google_auth_failed');
        }
    }

    private function generateUniqueUsername($name)
    {
        $baseUsername = Str::slug($name, '');
        $username = $baseUsername;
        $counter = 1;

        while (User::where('username', $username)->exists()) {
            $username = $baseUsername . $counter;
            $counter++;
        }

        return $username;
    }
}
```

---

## 🎮 Configuration Discord OAuth avec Laravel

### 1. Discord Developer Portal

#### Étape 1 : Créer une Application
```bash
# Aller sur https://discord.com/developers/applications
# Cliquer "New Application"
# Nom : "Blackwars52"
# Description : "Serveur privé WoW WotLK"
```

#### Étape 2 : Configurer OAuth2
```bash
# Aller dans OAuth2 > General
# Ajouter Redirect URLs :
http://localhost:8000/auth/discord/callback
https://api.blackwars52.com/auth/discord/callback
```

#### Étape 3 : Récupérer les Identifiants
```bash
# Noter Client ID et Client Secret
# Générer un token de bot si nécessaire pour l'intégration serveur Discord
```

### 2. Configuration Laravel Discord

#### Configuration dans config/services.php
```php
<?php
// config/services.php

return [
    // ... autres services

    'discord' => [
        'client_id' => env('DISCORD_CLIENT_ID'),
        'client_secret' => env('DISCORD_CLIENT_SECRET'),
        'redirect' => env('DISCORD_REDIRECT_URI', env('APP_URL').'/auth/discord/callback'),
        'allow_gif_avatars' => (bool)env('DISCORD_AVATAR_GIF', true),
        'avatar_default_extension' => env('DISCORD_EXTENSION_DEFAULT', 'jpg'),
    ],
];
```

#### Extension Socialite pour Discord
```bash
# Installer le provider Discord pour Socialite
composer require socialiteproviders/discord
```

#### Configuration dans config/app.php
```php
<?php
// config/app.php

'providers' => [
    // ... autres providers
    \SocialiteProviders\Manager\ServiceProvider::class,
];
```

#### Listener pour Discord (app/Providers/EventServiceProvider.php)
```php
<?php
// app/Providers/EventServiceProvider.php

protected $listen = [
    \SocialiteProviders\Manager\SocialiteWasCalled::class => [
        'SocialiteProviders\\Discord\\DiscordExtendSocialite@handle',
    ],
];
```

#### Routes Discord OAuth
```php
<?php
// routes/web.php

use App\Http\Controllers\Auth\DiscordController;

Route::prefix('auth')->group(function () {
    Route::get('discord', [DiscordController::class, 'redirectToDiscord']);
    Route::get('discord/callback', [DiscordController::class, 'handleDiscordCallback']);
});
```

#### Controller Discord OAuth
```php
<?php
// app/Http/Controllers/Auth/DiscordController.php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Laravel\Socialite\Facades\Socialite;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;

class DiscordController extends Controller
{
    public function redirectToDiscord()
    {
        return Socialite::driver('discord')->scopes(['identify', 'email', 'guilds'])->redirect();
    }

    public function handleDiscordCallback()
    {
        try {
            $discordUser = Socialite::driver('discord')->user();
            
            $user = User::where('discord_id', $discordUser->id)
                       ->orWhere('email', $discordUser->email)
                       ->first();

            if ($user) {
                // Mettre à jour les informations Discord
                $user->update([
                    'discord_id' => $discordUser->id,
                    'avatar_url' => $discordUser->avatar,
                ]);
            } else {
                // Créer un nouveau utilisateur
                $user = User::create([
                    'username' => $this->generateUniqueUsername($discordUser->nickname ?? $discordUser->name),
                    'email' => $discordUser->email,
                    'discord_id' => $discordUser->id,
                    'avatar_url' => $discordUser->avatar,
                    'email_verified_at' => now(),
                    'password' => bcrypt(Str::random(16)),
                ]);
            }

            Auth::login($user);

            // Créer token Sanctum
            $token = $user->createToken('auth_token')->plainTextToken;
            
            return redirect(env('FRONTEND_URL', 'http://localhost:3000') . '/auth/callback?token=' . $token);
            
        } catch (\Exception $e) {
            return redirect(env('FRONTEND_URL', 'http://localhost:3000') . '/auth?error=discord_auth_failed');
        }
    }

    private function generateUniqueUsername($name)
    {
        $baseUsername = Str::slug($name, '');
        $username = $baseUsername;
        $counter = 1;

        while (User::where('username', $username)->exists()) {
            $username = $baseUsername . $counter;
            $counter++;
        }

        return $username;
    }
}
```

---

## 🔑 Variables d'Environnement

### 1. Configuration Backend Laravel (.env)
```bash
# Dans le dossier backend Laravel
cp .env.example .env
```

```env
# Application Laravel
APP_NAME=Blackwars52
APP_ENV=local
APP_KEY=base64:your-generated-key-here
APP_DEBUG=true
APP_URL=http://localhost:8000

# Frontend URL
FRONTEND_URL=http://localhost:3000

# Database MySQL
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=blackwars52_db
DB_USERNAME=blackwars52_user
DB_PASSWORD=mot_de_passe_securise

# Laravel Sanctum
SANCTUM_STATEFUL_DOMAINS=localhost:3000,127.0.0.1:3000

# Google OAuth
GOOGLE_CLIENT_ID=1234567890-abcdef.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-abcdefghijklmnop
GOOGLE_REDIRECT_URI=http://localhost:8000/auth/google/callback

# Discord OAuth
DISCORD_CLIENT_ID=1234567890123456789
DISCORD_CLIENT_SECRET=abcdefghijklmnopqrstuvwxyz
DISCORD_REDIRECT_URI=http://localhost:8000/auth/discord/callback

# Email Configuration
MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=noreply@blackwars52.com
MAIL_FROM_NAME="${APP_NAME}"

# Cache & Session
CACHE_DRIVER=redis
SESSION_DRIVER=redis
QUEUE_CONNECTION=redis

# Redis
REDIS_HOST=127.0.0.1
REDIS_PASSWORD=null
REDIS_PORT=6379

# Game Server Configuration
WOW_SERVER_HOST=login.blackwars52.com
WOW_SERVER_PORT=3724
WOW_SERVER_VERSION=3.3.5a

# WoW Database Connection (pour synchronisation)
WOW_DB_HOST=127.0.0.1
WOW_DB_PORT=3306
WOW_DB_DATABASE=auth
WOW_DB_USERNAME=trinity
WOW_DB_PASSWORD=trinity_password

# Payment Integration (optionnel)
STRIPE_KEY=pk_test_...
STRIPE_SECRET=sk_test_...
PAYPAL_CLIENT_ID=your-paypal-client-id
PAYPAL_CLIENT_SECRET=your-paypal-secret

# File Storage
FILESYSTEM_DRIVER=public
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_DEFAULT_REGION=us-east-1
AWS_BUCKET=
```

### 2. Configuration Frontend React (.env.local)
```bash
# Dans le dossier frontend React
touch .env.local
```

```env
# API Backend Laravel
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_BASE_URL=http://localhost:8000

# Application Settings
REACT_APP_SITE_NAME=Blackwars52
REACT_APP_SITE_DESCRIPTION=Serveur privé WoW WotLK
REACT_APP_VERSION=1.0.0

# Google OAuth (pour le frontend)
REACT_APP_GOOGLE_CLIENT_ID=1234567890-abcdef.apps.googleusercontent.com

# Discord OAuth (pour le frontend)
REACT_APP_DISCORD_CLIENT_ID=1234567890123456789

# Game Server Info (pour affichage)
REACT_APP_WOW_SERVER_HOST=login.blackwars52.com
REACT_APP_WOW_SERVER_VERSION=3.3.5a

# Environment
NODE_ENV=development
```

### 3. Configuration Production

#### Backend Production (.env)
```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://api.blackwars52.com

FRONTEND_URL=https://blackwars52.com

# Database Production
DB_HOST=your-production-db-host
DB_DATABASE=blackwars52_production
DB_USERNAME=production_user
DB_PASSWORD=super_secure_password

# OAuth Production URLs
GOOGLE_REDIRECT_URI=https://api.blackwars52.com/auth/google/callback
DISCORD_REDIRECT_URI=https://api.blackwars52.com/auth/discord/callback

# HTTPS et sécurité
SESSION_SECURE_COOKIE=true
SANCTUM_STATEFUL_DOMAINS=blackwars52.com,www.blackwars52.com
```

#### Frontend Production (.env.production)
```env
REACT_APP_API_URL=https://api.blackwars52.com/api
REACT_APP_BASE_URL=https://api.blackwars52.com
NODE_ENV=production
```

---

## 🔧 Structure des Services et Hooks React

### 1. Services Frontend (/services)

#### AuthService complet
```typescript
// services/authService.ts
import { api } from '../lib/api'

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  username: string
  email: string
  password: string
  password_confirmation: string
}

export const authService = {
  async login(credentials: LoginCredentials) {
    const response = await api.post('/auth/login', credentials)
    return response.data
  },

  async register(data: RegisterData) {
    const response = await api.post('/auth/register', data)
    return response.data
  },

  async logout() {
    const response = await api.post('/auth/logout')
    localStorage.removeItem('auth_token')
    return response.data
  },

  async me() {
    const response = await api.get('/auth/me')
    return response.data
  },

  async refreshToken() {
    const response = await api.post('/auth/refresh')
    return response.data
  }
}
```

#### NewsService complet
```typescript
// services/newsService.ts
import { api } from '../lib/api'

export interface NewsFilters {
  category?: string
  search?: string
  page?: number
  per_page?: number
}

export const newsService = {
  async getNews(filters: NewsFilters = {}) {
    const response = await api.get('/news', { params: filters })
    return response.data
  },

  async getNewsById(id: number) {
    const response = await api.get(`/news/${id}`)
    return response.data
  },

  async createNews(data: any) {
    const response = await api.post('/news', data)
    return response.data
  },

  async updateNews(id: number, data: any) {
    const response = await api.put(`/news/${id}`, data)
    return response.data
  },

  async deleteNews(id: number) {
    const response = await api.delete(`/news/${id}`)
    return response.data
  },

  async getCategories() {
    const response = await api.get('/news/categories')
    return response.data
  }
}
```

#### ShopService complet
```typescript
// services/shopService.ts
import { api } from '../lib/api'

export const shopService = {
  async getShopItems(category?: string) {
    const response = await api.get('/shop/items', { 
      params: category ? { category } : {} 
    })
    return response.data
  },

  async purchaseItem(itemId: number, quantity: number = 1) {
    const response = await api.post('/shop/purchase', {
      item_id: itemId,
      quantity
    })
    return response.data
  },

  async getPurchaseHistory() {
    const response = await api.get('/shop/orders/me')
    return response.data
  },

  async getCategories() {
    const response = await api.get('/shop/categories')
    return response.data
  }
}
```

#### WarcoinService complet
```typescript
// services/warcoinService.ts
import { api } from '../lib/api'

export const warcoinService = {
  async getBalance() {
    const response = await api.get('/warcoins/balance')
    return response.data
  },

  async getTransactions(page: number = 1) {
    const response = await api.get('/warcoins/transactions', {
      params: { page }
    })
    return response.data
  },

  async purchaseWarcoins(amount: number, paymentMethod: string) {
    const response = await api.post('/warcoins/purchase', {
      amount,
      payment_method: paymentMethod
    })
    return response.data
  }
}
```

#### BugService complet
```typescript
// services/bugService.ts
import { api } from '../lib/api'

export interface BugReportData {
  title: string
  description: string
  category: string
  priority: 'low' | 'medium' | 'high' | 'critical'
}

export const bugService = {
  async getBugReports(filters: any = {}) {
    const response = await api.get('/bugs', { params: filters })
    return response.data
  },

  async createBugReport(data: BugReportData) {
    const response = await api.post('/bugs', data)
    return response.data
  },

  async updateBugStatus(id: number, status: string) {
    const response = await api.patch(`/bugs/${id}/status`, { status })
    return response.data
  },

  async assignBug(id: number, userId: number) {
    const response = await api.patch(`/bugs/${id}/assign`, { 
      assigned_to: userId 
    })
    return response.data
  }
}
```

#### ServerService complet
```typescript
// services/serverService.ts
import { api } from '../lib/api'

export const serverService = {
  async getServerStatus() {
    const response = await api.get('/server/status')
    return response.data
  },

  async getServerStats() {
    const response = await api.get('/server/stats')
    return response.data
  },

  async getOnlinePlayers() {
    const response = await api.get('/server/players')
    return response.data
  }
}
```

### 2. Hooks Personnalisés (/hooks)

#### useAuth Hook complet
```typescript
// hooks/useAuth.tsx
import { createContext, useContext, useEffect, useState } from 'react'
import { authService } from '../services/authService'

interface User {
  id: number
  username: string
  email: string
  role: string
  warcoins: number
  avatar_url?: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (data: any) => Promise<void>
  logout: () => Promise<void>
  isAuthenticated: boolean
  isAdmin: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
```

#### useApi Hook complet
```typescript
// hooks/useApi.ts
import { useState, useEffect } from 'react'
import { api } from '../lib/api'

export function useApi<T>(url: string, options: any = {}) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const response = await api.get(url, options)
        
        if (!cancelled) {
          setData(response.data)
        }
      } catch (err: any) {
        if (!cancelled) {
          setError(err.message || 'Une erreur est survenue')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchData()

    return () => {
      cancelled = true
    }
  }, [url])

  const refetch = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await api.get(url, options)
      setData(response.data)
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue')
    } finally {
      setLoading(false)
    }
  }

  return { data, loading, error, refetch }
}
```

### 3. Configuration Environnement (/lib/env.ts)

```typescript
// lib/env.ts
interface EnvConfig {
  API_URL: string
  BASE_URL: string
  SITE_NAME: string
  SITE_DESCRIPTION: string
  VERSION: string
  GOOGLE_CLIENT_ID?: string
  DISCORD_CLIENT_ID?: string
  WOW_SERVER_HOST: string
  WOW_SERVER_VERSION: string
  NODE_ENV: 'development' | 'production' | 'test'
}

function getEnvVariable(name: string, fallback?: string): string {
  const value = process.env[`REACT_APP_${name}`] || fallback
  if (!value) {
    throw new Error(`Variable d'environnement REACT_APP_${name} manquante`)
  }
  return value
}

export const env: EnvConfig = {
  API_URL: getEnvVariable('API_URL', 'http://localhost:8000/api'),
  BASE_URL: getEnvVariable('BASE_URL', 'http://localhost:8000'),
  SITE_NAME: getEnvVariable('SITE_NAME', 'Blackwars52'),
  SITE_DESCRIPTION: getEnvVariable('SITE_DESCRIPTION', 'Serveur privé WoW WotLK'),
  VERSION: getEnvVariable('VERSION', '1.0.0'),
  GOOGLE_CLIENT_ID: getEnvVariable('GOOGLE_CLIENT_ID', ''),
  DISCORD_CLIENT_ID: getEnvVariable('DISCORD_CLIENT_ID', ''),
  WOW_SERVER_HOST: getEnvVariable('WOW_SERVER_HOST', 'login.blackwars52.com'),
  WOW_SERVER_VERSION: getEnvVariable('WOW_SERVER_VERSION', '3.3.5a'),
  NODE_ENV: (process.env.NODE_ENV as any) || 'development'
}
```

---

## 🚀 Routes API Laravel Backend

### 1. Routes d'Authentification (routes/api.php)

```php
<?php
// routes/api.php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\API\NewsController;
use App\Http\Controllers\API\ShopController;
use App\Http\Controllers\API\WarcoinController;
use App\Http\Controllers\API\BugController;
use App\Http\Controllers\API\ServerController;
use App\Http\Controllers\API\UserController;

// Routes publiques
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);
Route::get('/server/status', [ServerController::class, 'status']);
Route::get('/news', [NewsController::class, 'index']);
Route::get('/news/{id}', [NewsController::class, 'show']);
Route::get('/shop/items', [ShopController::class, 'items']);
Route::get('/shop/categories', [ShopController::class, 'categories']);

// Routes authentifiées
Route::middleware('auth:sanctum')->group(function () {
    // Authentification
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::post('/auth/refresh', [AuthController::class, 'refresh']);
    
    // Profil utilisateur
    Route::get('/user/profile', [UserController::class, 'profile']);
    Route::put('/user/profile', [UserController::class, 'updateProfile']);
    Route::get('/user/characters', [UserController::class, 'characters']);
    
    // Warcoins
    Route::get('/warcoins/balance', [WarcoinController::class, 'balance']);
    Route::get('/warcoins/transactions', [WarcoinController::class, 'transactions']);
    Route::post('/warcoins/purchase', [WarcoinController::class, 'purchase']);
    
    // Boutique
    Route::post('/shop/purchase', [ShopController::class, 'purchase']);
    Route::get('/shop/orders/me', [ShopController::class, 'myOrders']);
    
    // Bug Reports
    Route::get('/bugs', [BugController::class, 'index']);
    Route::post('/bugs', [BugController::class, 'store']);
    Route::get('/bugs/{id}', [BugController::class, 'show']);
    
    // Votes
    Route::get('/votes/sites', [VoteController::class, 'sites']);
    Route::post('/votes/vote', [VoteController::class, 'vote']);
    Route::get('/votes/history', [VoteController::class, 'history']);
    
    // Parrainage
    Route::get('/referrals/my-code', [ReferralController::class, 'myCode']);
    Route::get('/referrals/referred', [ReferralController::class, 'referred']);
    Route::post('/referrals/claim', [ReferralController::class, 'claim']);
});

// Routes administrateur
Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function () {
    // Gestion actualités
    Route::post('/news', [NewsController::class, 'store']);
    Route::put('/news/{id}', [NewsController::class, 'update']);
    Route::delete('/news/{id}', [NewsController::class, 'destroy']);
    
    // Gestion boutique
    Route::post('/shop/items', [ShopController::class, 'store']);
    Route::put('/shop/items/{id}', [ShopController::class, 'update']);
    Route::delete('/shop/items/{id}', [ShopController::class, 'destroy']);
    
    // Gestion bugs
    Route::patch('/bugs/{id}/status', [BugController::class, 'updateStatus']);
    Route::patch('/bugs/{id}/assign', [BugController::class, 'assign']);
    
    // Gestion warcoins
    Route::post('/warcoins/admin/adjust', [WarcoinController::class, 'adminAdjust']);
    Route::get('/warcoins/admin/transactions', [WarcoinController::class, 'allTransactions']);
    
    // Statistiques
    Route::get('/stats/dashboard', [StatsController::class, 'dashboard']);
    Route::get('/stats/users', [StatsController::class, 'users']);
    Route::get('/stats/revenue', [StatsController::class, 'revenue']);
});
```

---

## 🚀 Intégration et Configuration du Code

### 1. Configuration Axios Client (Frontend)

#### Créer `/src/lib/api.ts`
```typescript
import axios from 'axios'

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api'

// Instance Axios configurée
export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true,
})

// Intercepteur pour ajouter le token d'authentification
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Intercepteur pour gérer les erreurs de réponse
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expiré ou invalide
      localStorage.removeItem('auth_token')
      window.location.href = '/auth'
    }
    return Promise.reject(error)
  }
)

// Types TypeScript pour l'API
export interface User {
  id: number
  username: string
  email: string
  avatar_url?: string
  warcoins: number
  role: 'user' | 'moderator' | 'admin'
  created_at: string
  updated_at: string
}

export interface Character {
  id: number
  user_id: number
  name: string
  class: string
  level: number
  race: string
  guild?: string
  server: string
  created_at: string
  updated_at: string
}

export interface ShopItem {
  id: number
  name: string
  description: string
  price: number
  category: string
  image_url?: string
  in_stock: boolean
  metadata?: any
  created_at: string
  updated_at: string
}

export interface NewsArticle {
  id: number
  title: string
  content: string
  excerpt?: string
  category: string
  image_url?: string
  author: User
  published: boolean
  published_at?: string
  created_at: string
  updated_at: string
}
```

### 2. Services API (Frontend)

#### Créer `/src/services/authService.ts`
```typescript
import { api } from '../lib/api'
import type { User } from '../lib/api'

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterCredentials {
  username: string
  email: string
  password: string
  password_confirmation: string
}

export interface AuthResponse {
  user: User
  token: string
}

class AuthService {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const { data } = await api.post('/auth/login', credentials)
    this.setToken(data.token)
    return data
  }

  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    const { data } = await api.post('/auth/register', credentials)
    this.setToken(data.token)
    return data
  }

  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout')
    } finally {
      this.removeToken()
    }
  }

  async getCurrentUser(): Promise<User> {
    const { data } = await api.get('/auth/user')
    return data
  }

  async refreshToken(): Promise<string> {
    const { data } = await api.post('/auth/refresh')
    this.setToken(data.token)
    return data.token
  }

  redirectToGoogle(): void {
    window.location.href = `${process.env.REACT_APP_BASE_URL}/auth/google`
  }

  redirectToDiscord(): void {
    window.location.href = `${process.env.REACT_APP_BASE_URL}/auth/discord`
  }

  private setToken(token: string): void {
    localStorage.setItem('auth_token', token)
  }

  private removeToken(): void {
    localStorage.removeItem('auth_token')
  }

  getToken(): string | null {
    return localStorage.getItem('auth_token')
  }

  isAuthenticated(): boolean {
    return !!this.getToken()
  }
}

export const authService = new AuthService()
```

#### Créer `/src/services/shopService.ts`
```typescript
import { api } from '../lib/api'
import type { ShopItem } from '../lib/api'

class ShopService {
  async getItems(category?: string): Promise<ShopItem[]> {
    const params = category ? { category } : {}
    const { data } = await api.get('/shop/items', { params })
    return data
  }

  async getCategories(): Promise<string[]> {
    const { data } = await api.get('/shop/categories')
    return data
  }

  async purchaseItem(itemId: number, quantity: number = 1): Promise<any> {
    const { data } = await api.post('/shop/purchase', {
      item_id: itemId,
      quantity
    })
    return data
  }

  async getUserOrders(): Promise<any[]> {
    const { data } = await api.get('/shop/orders')
    return data
  }
}

export const shopService = new ShopService()
```

### 3. Hook d'Authentification React

#### Créer `/src/hooks/useAuth.ts`
```typescript
import { useState, useEffect, createContext, useContext } from 'react'
import { authService } from '../services/authService'
import type { User } from '../lib/api'

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (username: string, email: string, password: string, passwordConfirmation: string) => Promise<void>
  logout: () => Promise<void>
  signInWithGoogle: () => void
  signInWithDiscord: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    initializeAuth()
  }, [])

  const initializeAuth = async () => {
    try {
      if (authService.isAuthenticated()) {
        const userData = await authService.getCurrentUser()
        setUser(userData)
      }
    } catch (error) {
      console.error('Erreur lors de l\'initialisation de l\'authentification:', error)
      authService.logout()
    } finally {
      setLoading(false)
    }
  }

  const login = async (email: string, password: string) => {
    const { user: userData } = await authService.login({ email, password })
    setUser(userData)
  }

  const register = async (username: string, email: string, password: string, passwordConfirmation: string) => {
    const { user: userData } = await authService.register({
      username,
      email,
      password,
      password_confirmation: passwordConfirmation
    })
    setUser(userData)
  }

  const logout = async () => {
    await authService.logout()
    setUser(null)
  }

  const signInWithGoogle = () => {
    authService.redirectToGoogle()
  }

  const signInWithDiscord = () => {
    authService.redirectToDiscord()
  }

  const value: AuthContextType = {
    user,
    loading,
    login,
    register,
    logout,
    signInWithGoogle,
    signInWithDiscord,
    isAuthenticated: !!user,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
```

### 4. Page de Callback OAuth

#### Créer `/src/components/AuthCallback.tsx`
```typescript
import { useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

export function AuthCallback() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  useEffect(() => {
    const token = searchParams.get('token')
    const error = searchParams.get('error')

    if (token) {
      localStorage.setItem('auth_token', token)
      toast.success('Connexion réussie!')
      navigate('/')
    } else if (error) {
      toast.error('Erreur lors de la connexion')
      navigate('/auth')
    } else {
      navigate('/auth')
    }
  }, [searchParams, navigate])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blackwars-gold mx-auto"></div>
        <p className="mt-4 text-white">Connexion en cours...</p>
      </div>
    </div>
  )
}
```

### 5. Modification de AuthPage

#### Mettre à jour `/components/AuthPage.tsx`
```typescript
// Ajouter les imports
import { useAuth } from '../hooks/useAuth'
import { toast } from 'sonner'
import { useState } from 'react'

export function AuthPage({ onBackClick, defaultTab }: AuthPageProps) {
  const { login, register, signInWithGoogle, signInWithDiscord } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  
  // Gestionnaire de connexion email/password
  const handleLogin = async (data: any) => {
    setIsLoading(true)
    try {
      await login(data.email, data.password)
      toast.success('Connexion réussie!')
      onBackClick() // Retour à l'accueil
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erreur lors de la connexion')
    } finally {
      setIsLoading(false)
    }
  }

  // Gestionnaire d'inscription
  const handleRegister = async (data: any) => {
    setIsLoading(true)
    try {
      await register(data.username, data.email, data.password, data.passwordConfirmation)
      toast.success('Inscription réussie!')
      onBackClick() // Retour à l'accueil
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erreur lors de l\'inscription')
    } finally {
      setIsLoading(false)
    }
  }

  // Gestionnaires OAuth
  const handleGoogleLogin = () => {
    signInWithGoogle()
  }

  const handleDiscordLogin = () => {
    signInWithDiscord()
  }

  // Connecter les gestionnaires aux formulaires et boutons
  // ... reste du code du composant
}
```

---

## 📱 API Routes et Endpoints Laravel

### 1. Endpoints Principaux

#### Authentification
```php
// routes/api.php
Route::prefix('auth')->group(function () {
    Route::post('login', [AuthController::class, 'login']);
    Route::post('register', [AuthController::class, 'register']);
    Route::post('logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
    Route::get('user', [AuthController::class, 'user'])->middleware('auth:sanctum');
    Route::put('profile', [AuthController::class, 'updateProfile'])->middleware('auth:sanctum');
    Route::post('refresh', [AuthController::class, 'refresh'])->middleware('auth:sanctum');
});

// OAuth routes (dans routes/web.php)
Route::prefix('auth')->group(function () {
    Route::get('google', [GoogleController::class, 'redirectToGoogle']);
    Route::get('google/callback', [GoogleController::class, 'handleGoogleCallback']);
    Route::get('discord', [DiscordController::class, 'redirectToDiscord']);
    Route::get('discord/callback', [DiscordController::class, 'handleDiscordCallback']);
});
```

#### Boutique et Warcoins
```php
// routes/api.php
Route::middleware('auth:sanctum')->group(function () {
    // Boutique
    Route::prefix('shop')->group(function () {
        Route::get('items', [ShopController::class, 'items']);
        Route::get('categories', [ShopController::class, 'categories']);
        Route::post('purchase', [ShopController::class, 'purchase']);
        Route::get('orders', [ShopController::class, 'userOrders']);
    });

    // Warcoins
    Route::prefix('warcoins')->group(function () {
        Route::get('balance', [WarcoinController::class, 'balance']);
        Route::get('transactions', [WarcoinController::class, 'transactions']);
        Route::post('add', [WarcoinController::class, 'add'])->middleware('admin');
    });
});
```

#### Actualités
```php
// routes/api.php
Route::prefix('news')->group(function () {
    Route::get('/', [NewsController::class, 'index']);
    Route::get('{id}', [NewsController::class, 'show']);
    
    Route::middleware(['auth:sanctum', 'admin'])->group(function () {
        Route::post('/', [NewsController::class, 'store']);
        Route::put('{id}', [NewsController::class, 'update']);
        Route::delete('{id}', [NewsController::class, 'destroy']);
    });
});
```

#### Bug Tracker
```php
// routes/api.php
Route::middleware('auth:sanctum')->group(function () {
    Route::prefix('bugs')->group(function () {
        Route::get('/', [BugController::class, 'index']);
        Route::post('/', [BugController::class, 'store']);
        Route::get('categories', [BugController::class, 'categories']);
        
        Route::middleware('admin')->group(function () {
            Route::put('{id}', [BugController::class, 'update']);
            Route::delete('{id}', [BugController::class, 'destroy']);
        });
    });
});
```

### 2. Controllers Laravel

#### AuthController
```php
<?php
// app/Http/Controllers/Api/AuthController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rules\Password;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        if (!Auth::attempt($request->only('email', 'password'))) {
            return response()->json([
                'message' => 'Identifiants incorrects'
            ], 401);
        }

        $user = Auth::user();
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'user' => $user,
            'token' => $token
        ]);
    }

    public function register(Request $request)
    {
        $request->validate([
            'username' => 'required|string|max:50|unique:users',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => ['required', 'confirmed', Password::min(8)],
        ]);

        $user = User::create([
            'username' => $request->username,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'user' => $user,
            'token' => $token
        ], 201);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Déconnexion réussie'
        ]);
    }

    public function user(Request $request)
    {
        return response()->json($request->user());
    }

    public function updateProfile(Request $request)
    {
        $user = $request->user();
        
        $request->validate([
            'username' => 'sometimes|string|max:50|unique:users,username,' . $user->id,
            'email' => 'sometimes|string|email|max:255|unique:users,email,' . $user->id,
            'avatar_url' => 'sometimes|nullable|url',
        ]);

        $user->update($request->only(['username', 'email', 'avatar_url']));

        return response()->json($user);
    }
}
```

#### ShopController
```php
<?php
// app/Http/Controllers/Api/ShopController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ShopItem;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ShopController extends Controller
{
    public function items(Request $request)
    {
        $query = ShopItem::where('in_stock', true);

        if ($request->has('category')) {
            $query->where('category', $request->category);
        }

        return response()->json($query->get());
    }

    public function categories()
    {
        $categories = ShopItem::distinct()->pluck('category');
        return response()->json($categories);
    }

    public function purchase(Request $request)
    {
        $request->validate([
            'item_id' => 'required|exists:shop_items,id',
            'quantity' => 'sometimes|integer|min:1|max:10',
        ]);

        $user = $request->user();
        $item = ShopItem::findOrFail($request->item_id);
        $quantity = $request->quantity ?? 1;
        $totalPrice = $item->price * $quantity;

        if ($user->warcoins < $totalPrice) {
            return response()->json([
                'message' => 'Warcoins insuffisants'
            ], 400);
        }

        DB::transaction(function () use ($user, $item, $quantity, $totalPrice) {
            // Débiter les Warcoins
            $user->decrement('warcoins', $totalPrice);

            // Créer la commande
            Order::create([
                'user_id' => $user->id,
                'shop_item_id' => $item->id,
                'quantity' => $quantity,
                'total_price' => $totalPrice,
                'status' => 'completed',
            ]);
        });

        return response()->json([
            'message' => 'Achat effectué avec succès',
            'remaining_warcoins' => $user->fresh()->warcoins
        ]);
    }

    public function userOrders(Request $request)
    {
        $orders = Order::where('user_id', $request->user()->id)
            ->with('shopItem')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($orders);
    }
}
```

### 3. Middleware de Protection

#### Middleware Admin
```php
<?php
// app/Http/Middleware/AdminMiddleware.php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class AdminMiddleware
{
    public function handle(Request $request, Closure $next)
    {
        if (!$request->user() || $request->user()->role !== 'admin') {
            return response()->json([
                'message' => 'Accès non autorisé'
            ], 403);
        }

        return $next($request);
    }
}
```

#### Enregistrer le Middleware
```php
<?php
// app/Http/Kernel.php

protected $routeMiddleware = [
    // ... autres middleware
    'admin' => \App\Http\Middleware\AdminMiddleware::class,
];
```

### 4. Configuration Sanctum

#### Configuration CORS
```php
<?php
// config/cors.php

return [
    'paths' => ['api/*', 'sanctum/csrf-cookie', 'auth/*'],
    'allowed_methods' => ['*'],
    'allowed_origins' => [
        'http://localhost:3000',
        'https://blackwars52.com',
    ],
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => true,
];
```

#### Configuration Sanctum
```php
<?php
// config/sanctum.php

return [
    'stateful' => explode(',', env('SANCTUM_STATEFUL_DOMAINS', sprintf(
        '%s%s',
        'localhost,localhost:3000,127.0.0.1,127.0.0.1:8000,::1',
        env('APP_URL') ? ','.parse_url(env('APP_URL'), PHP_URL_HOST) : ''
    ))),
    
    'guard' => ['web'],
    'expiration' => null,
    'middleware' => [
        'verify_csrf_token' => App\Http\Middleware\VerifyCsrfToken::class,
        'encrypt_cookies' => App\Http\Middleware\EncryptCookies::class,
    ],
];
```

---

## 🎮 Configuration Serveur de Jeu et Nginx

### 1. Configuration Nginx

#### Site Frontend React
```nginx
# /etc/nginx/sites-available/blackwars52-frontend
server {
    listen 80;
    server_name blackwars52.com www.blackwars52.com;
    root /var/www/blackwars52-frontend/build;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types
        text/plain
        text/css
        text/xml
        text/javascript
        application/javascript
        application/xml+rss
        application/json;

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, no-transform";
    }

    # Handle React Router
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
}
```

#### API Backend Laravel
```nginx
# /etc/nginx/sites-available/blackwars52-api
server {
    listen 80;
    server_name api.blackwars52.com;
    root /var/www/blackwars52-backend/public;
    index index.php;

    # Handle CORS preflight requests
    location / {
        if ($request_method = 'OPTIONS') {
            add_header 'Access-Control-Allow-Origin' 'https://blackwars52.com';
            add_header 'Access-Control-Allow-Methods' 'GET, POST, PUT, DELETE, OPTIONS';
            add_header 'Access-Control-Allow-Headers' 'Authorization, Content-Type, Accept';
            add_header 'Access-Control-Allow-Credentials' 'true';
            add_header 'Content-Length' 0;
            add_header 'Content-Type' 'text/plain';
            return 204;
        }

        try_files $uri $uri/ /index.php?$query_string;
    }

    # PHP processing
    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.3-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
        
        # CORS headers
        add_header 'Access-Control-Allow-Origin' 'https://blackwars52.com' always;
        add_header 'Access-Control-Allow-Credentials' 'true' always;
    }

    # Security
    location ~ /\.ht {
        deny all;
    }

    # Laravel storage
    location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
        expires 1y;
        add_header Cache-Control "public, no-transform";
    }
}
```

### 2. Configuration PHP 8.3

#### php.ini optimisations
```ini
# /etc/php/8.3/fpm/php.ini

# Memory and execution
memory_limit = 256M
max_execution_time = 300
max_input_time = 300

# File uploads
upload_max_filesize = 50M
post_max_size = 50M
max_file_uploads = 20

# Sessions
session.lifetime = 7200
session.gc_maxlifetime = 7200

# OPcache (performance)
opcache.enable = 1
opcache.memory_consumption = 128
opcache.interned_strings_buffer = 8
opcache.max_accelerated_files = 4000
opcache.revalidate_freq = 2
opcache.fast_shutdown = 1

# Extensions nécessaires
extension=mysqli
extension=pdo_mysql
extension=curl
extension=json
extension=mbstring
extension=xml
extension=zip
extension=gd
extension=redis
```

#### Pool PHP-FPM
```ini
# /etc/php/8.3/fpm/pool.d/blackwars52.conf

[blackwars52]
user = www-data
group = www-data

listen = /var/run/php/php8.3-fpm-blackwars52.sock
listen.owner = www-data
listen.group = www-data
listen.mode = 0660

pm = dynamic
pm.max_children = 20
pm.start_servers = 5
pm.min_spare_servers = 5
pm.max_spare_servers = 10
pm.max_requests = 500

# Environment variables
env[APP_ENV] = production
env[APP_KEY] = $APP_KEY
env[DB_HOST] = $DB_HOST
env[DB_DATABASE] = $DB_DATABASE
env[DB_USERNAME] = $DB_USERNAME
env[DB_PASSWORD] = $DB_PASSWORD
```

### 3. Connexion Base de Données WoW

#### Configuration TrinityCore/AzerothCore
```sql
-- Dans la base auth du serveur WoW
-- Ajouter table de liaison avec site web
CREATE TABLE web_accounts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  website_user_id INT NOT NULL,
  game_account_id INT NOT NULL,
  linked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (game_account_id) REFERENCES account(id),
  UNIQUE KEY unique_link (website_user_id, game_account_id)
);

-- Table pour synchroniser les Warcoins
CREATE TABLE warcoins_sync (
  id INT AUTO_INCREMENT PRIMARY KEY,
  account_id INT NOT NULL,
  warcoins_balance INT DEFAULT 0,
  last_sync TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (account_id) REFERENCES account(id),
  UNIQUE KEY unique_account (account_id)
);

-- Table pour les achats boutique en jeu
CREATE TABLE web_purchases (
  id INT AUTO_INCREMENT PRIMARY KEY,
  account_id INT NOT NULL,
  item_type ENUM('mount', 'pet', 'item', 'gold') NOT NULL,
  item_id INT NOT NULL,
  quantity INT DEFAULT 1,
  processed BOOLEAN DEFAULT FALSE,
  purchase_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (account_id) REFERENCES account(id)
);
```

### 4. Service de Synchronisation Laravel

#### Command Laravel pour la Synchronisation
```php
<?php
// app/Console/Commands/SyncWithWoWServer.php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use App\Models\User;
use App\Models\Order;

class SyncWithWoWServer extends Command
{
    protected $signature = 'wow:sync';
    protected $description = 'Synchronise les données entre le site web et le serveur WoW';

    public function handle()
    {
        $this->info('Début de la synchronisation avec le serveur WoW...');

        try {
            // Connexion à la base de données WoW
            $wowDb = DB::connection('wow');

            // Synchroniser les Warcoins
            $this->syncWarcoins($wowDb);

            // Traiter les achats boutique
            $this->processPurchases($wowDb);

            $this->info('Synchronisation terminée avec succès.');

        } catch (\Exception $e) {
            $this->error('Erreur lors de la synchronisation: ' . $e->getMessage());
        }
    }

    private function syncWarcoins($wowDb)
    {
        $this->info('Synchronisation des Warcoins...');

        // Récupérer les comptes liés
        $linkedAccounts = $wowDb->table('web_accounts')
            ->leftJoin('warcoins_sync', 'web_accounts.game_account_id', '=', 'warcoins_sync.account_id')
            ->select('web_accounts.website_user_id', 'web_accounts.game_account_id', 'warcoins_sync.warcoins_balance')
            ->get();

        foreach ($linkedAccounts as $account) {
            $user = User::find($account->website_user_id);
            
            if ($user && $user->warcoins != $account->warcoins_balance) {
                // Mettre à jour les Warcoins dans la base WoW
                $wowDb->table('warcoins_sync')->updateOrInsert(
                    ['account_id' => $account->game_account_id],
                    [
                        'warcoins_balance' => $user->warcoins,
                        'last_sync' => now()
                    ]
                );

                $this->line("Warcoins synchronisés pour l'utilisateur {$user->username}: {$user->warcoins}");
            }
        }
    }

    private function processPurchases($wowDb)
    {
        $this->info('Traitement des achats boutique...');

        // Récupérer les commandes non traitées
        $orders = Order::with(['user', 'shopItem'])
            ->where('status', 'completed')
            ->whereNull('processed_at')
            ->get();

        foreach ($orders as $order) {
            // Trouver le compte de jeu lié
            $gameAccount = $wowDb->table('web_accounts')
                ->where('website_user_id', $order->user_id)
                ->first();

            if ($gameAccount) {
                // Ajouter l'achat à traiter en jeu
                $wowDb->table('web_purchases')->insert([
                    'account_id' => $gameAccount->game_account_id,
                    'item_type' => $this->getItemType($order->shopItem->category),
                    'item_id' => $order->shopItem->metadata['wow_item_id'] ?? 0,
                    'quantity' => $order->quantity,
                    'processed' => false,
                    'purchase_date' => $order->created_at
                ]);

                // Marquer la commande comme traitée
                $order->update(['processed_at' => now()]);

                $this->line("Achat traité: {$order->shopItem->name} pour {$order->user->username}");
            }
        }
    }

    private function getItemType($category)
    {
        $mapping = [
            'montures' => 'mount',
            'familiers' => 'pet',
            'equipements' => 'item',
            'or' => 'gold',
        ];

        return $mapping[$category] ?? 'item';
    }
}
```

#### Configuration Base de Données WoW
```php
<?php
// config/database.php

'connections' => [
    // ... autres connexions

    'wow' => [
        'driver' => 'mysql',
        'host' => env('WOW_DB_HOST', '127.0.0.1'),
        'port' => env('WOW_DB_PORT', '3306'),
        'database' => env('WOW_DB_DATABASE', 'auth'),
        'username' => env('WOW_DB_USERNAME', 'trinity'),
        'password' => env('WOW_DB_PASSWORD', ''),
        'charset' => 'utf8mb4',
        'collation' => 'utf8mb4_unicode_ci',
        'prefix' => '',
        'strict' => false,
    ],
],
```

#### Tâche Cron pour la Synchronisation
```bash
# Ajouter à crontab -e
# Synchronisation toutes les 5 minutes
*/5 * * * * cd /var/www/blackwars52-backend && php artisan wow:sync >> /var/log/wow-sync.log 2>&1

# Nettoyage des logs Laravel quotidien
0 2 * * * cd /var/www/blackwars52-backend && php artisan log:clear
```

---

## 🚀 Déploiement Production

### 1. Préparation du Serveur

#### Installation des Dépendances Système
```bash
# Ubuntu/Debian
sudo apt update && sudo apt upgrade -y

# Installer PHP 8.3
sudo apt install software-properties-common
sudo add-apt-repository ppa:ondrej/php
sudo apt update
sudo apt install php8.3-fpm php8.3-mysql php8.3-curl php8.3-json php8.3-mbstring php8.3-xml php8.3-zip php8.3-gd php8.3-redis

# Installer Nginx
sudo apt install nginx

# Installer MySQL
sudo apt install mysql-server mysql-client

# Installer Redis
sudo apt install redis-server

# Installer Node.js et npm
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install nodejs

# Installer Composer
curl -sS https://getcomposer.org/installer | php
sudo mv composer.phar /usr/local/bin/composer
```

### 2. Déploiement Backend Laravel

#### Structure des Dossiers
```bash
# Créer les dossiers
sudo mkdir -p /var/www/blackwars52-backend
sudo chown -R www-data:www-data /var/www/blackwars52-backend

# Cloner le projet
cd /var/www/blackwars52-backend
git clone [URL_BACKEND_REPO] .

# Installer les dépendances
composer install --no-dev --optimize-autoloader

# Configuration
cp .env.example .env
php artisan key:generate

# Permissions
sudo chown -R www-data:www-data /var/www/blackwars52-backend
sudo chmod -R 755 /var/www/blackwars52-backend
sudo chmod -R 775 /var/www/blackwars52-backend/storage
sudo chmod -R 775 /var/www/blackwars52-backend/bootstrap/cache
```

#### Configuration Laravel Production
```bash
# Optimisations Laravel
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan event:cache

# Migrations
php artisan migrate --force

# Créer lien symbolique pour storage
php artisan storage:link

# Installer Sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
php artisan migrate
```

### 3. Déploiement Frontend React

#### Build et Déploiement
```bash
# Créer le dossier
sudo mkdir -p /var/www/blackwars52-frontend
sudo chown -R www-data:www-data /var/www/blackwars52-frontend

# Cloner le projet
cd /var/www/blackwars52-frontend
git clone [URL_FRONTEND_REPO] .

# Installer les dépendances
npm ci

# Build production
npm run build

# Permissions
sudo chown -R www-data:www-data /var/www/blackwars52-frontend
```

### 4. Configuration SSL avec Let's Encrypt

#### Installation Certbot
```bash
# Installer Certbot
sudo apt install snapd
sudo snap install core; sudo snap refresh core
sudo snap install --classic certbot
sudo ln -s /snap/bin/certbot /usr/bin/certbot

# Générer les certificats
sudo certbot --nginx -d blackwars52.com -d www.blackwars52.com
sudo certbot --nginx -d api.blackwars52.com

# Renouvellement automatique
sudo crontab -e
# Ajouter: 0 12 * * * /usr/bin/certbot renew --quiet
```

#### Configuration Nginx avec SSL
```nginx
# /etc/nginx/sites-available/blackwars52-frontend-ssl
server {
    listen 443 ssl http2;
    server_name blackwars52.com www.blackwars52.com;
    root /var/www/blackwars52-frontend/build;
    index index.html;

    # SSL Configuration
    ssl_certificate /etc/letsencrypt/live/blackwars52.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/blackwars52.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers EECDH+AESGCM:EDH+AESGCM;
    ssl_prefer_server_ciphers on;

    # Security Headers
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Frame-Options DENY always;
    add_header X-Content-Type-Options nosniff always;
    add_header X-XSS-Protection "1; mode=block" always;

    # Compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;

    # Static assets caching
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, no-transform";
    }

    # React Router
    location / {
        try_files $uri $uri/ /index.html;
    }
}

# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name blackwars52.com www.blackwars52.com;
    return 301 https://$server_name$request_uri;
}
```

```nginx
# /etc/nginx/sites-available/blackwars52-api-ssl
server {
    listen 443 ssl http2;
    server_name api.blackwars52.com;
    root /var/www/blackwars52-backend/public;
    index index.php;

    # SSL Configuration
    ssl_certificate /etc/letsencrypt/live/api.blackwars52.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/api.blackwars52.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers EECDH+AESGCM:EDH+AESGCM;
    ssl_prefer_server_ciphers on;

    # Security Headers
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

    # CORS Configuration
    location / {
        if ($request_method = 'OPTIONS') {
            add_header 'Access-Control-Allow-Origin' 'https://blackwars52.com';
            add_header 'Access-Control-Allow-Methods' 'GET, POST, PUT, DELETE, OPTIONS';
            add_header 'Access-Control-Allow-Headers' 'Authorization, Content-Type, Accept, X-Requested-With';
            add_header 'Access-Control-Allow-Credentials' 'true';
            add_header 'Content-Length' 0;
            add_header 'Content-Type' 'text/plain';
            return 204;
        }

        try_files $uri $uri/ /index.php?$query_string;
    }

    # PHP Processing
    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.3-fpm-blackwars52.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
        
        # CORS headers for PHP responses
        add_header 'Access-Control-Allow-Origin' 'https://blackwars52.com' always;
        add_header 'Access-Control-Allow-Credentials' 'true' always;
    }

    # Security
    location ~ /\.ht {
        deny all;
    }

    location ~ /\.(env|git) {
        deny all;
    }
}

# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name api.blackwars52.com;
    return 301 https://$server_name$request_uri;
}
```

### 5. Scripts de Déploiement

#### Script de Déploiement Backend
```bash
#!/bin/bash
# deploy-backend.sh

set -e

echo "🚀 Déploiement Backend Blackwars52..."

# Variables
BACKEND_DIR="/var/www/blackwars52-backend"
BACKUP_DIR="/var/backups/blackwars52-backend"

# Créer sauvegarde
echo "📦 Création de la sauvegarde..."
sudo mkdir -p $BACKUP_DIR
sudo tar -czf $BACKUP_DIR/backup-$(date +%Y%m%d-%H%M%S).tar.gz -C $BACKEND_DIR .

# Mise à jour du code
echo "📥 Mise à jour du code..."
cd $BACKEND_DIR
git pull origin main

# Installation des dépendances
echo "📦 Installation des dépendances..."
composer install --no-dev --optimize-autoloader

# Migrations
echo "🗄️ Exécution des migrations..."
php artisan migrate --force

# Cache et optimisations
echo "⚡ Optimisations..."
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan event:cache

# Permissions
echo "🔐 Ajustement des permissions..."
sudo chown -R www-data:www-data $BACKEND_DIR
sudo chmod -R 755 $BACKEND_DIR
sudo chmod -R 775 $BACKEND_DIR/storage
sudo chmod -R 775 $BACKEND_DIR/bootstrap/cache

# Redémarrage des services
echo "🔄 Redémarrage des services..."
sudo systemctl reload php8.3-fpm
sudo systemctl reload nginx

echo "✅ Déploiement backend terminé!"
```

#### Script de Déploiement Frontend
```bash
#!/bin/bash
# deploy-frontend.sh

set -e

echo "🚀 Déploiement Frontend Blackwars52..."

# Variables
FRONTEND_DIR="/var/www/blackwars52-frontend"
BACKUP_DIR="/var/backups/blackwars52-frontend"

# Créer sauvegarde
echo "📦 Création de la sauvegarde..."
sudo mkdir -p $BACKUP_DIR
sudo tar -czf $BACKUP_DIR/backup-$(date +%Y%m%d-%H%M%S).tar.gz -C $FRONTEND_DIR .

# Mise à jour du code
echo "📥 Mise à jour du code..."
cd $FRONTEND_DIR
git pull origin main

# Installation des dépendances
echo "📦 Installation des dépendances..."
npm ci

# Build
echo "🏗️ Build production..."
npm run build

# Permissions
echo "🔐 Ajustement des permissions..."
sudo chown -R www-data:www-data $FRONTEND_DIR

# Redémarrage Nginx
echo "🔄 Redémarrage Nginx..."
sudo systemctl reload nginx

echo "✅ Déploiement frontend terminé!"
```

### 6. Monitoring et Logs

#### Configuration Logrotate
```bash
# /etc/logrotate.d/blackwars52
/var/www/blackwars52-backend/storage/logs/*.log {
    daily
    missingok
    rotate 52
    compress
    delaycompress
    notifempty
    create 644 www-data www-data
}

/var/log/nginx/blackwars52*.log {
    daily
    missingok
    rotate 52
    compress
    delaycompress
    notifempty
    create 644 www-data www-data
    postrotate
        systemctl reload nginx
    endscript
}
```

#### Script de Monitoring
```bash
#!/bin/bash
# monitor.sh

# Vérifier les services
services=("nginx" "php8.3-fpm" "mysql" "redis-server")

for service in "${services[@]}"; do
    if ! systemctl is-active --quiet $service; then
        echo "⚠️ $service n'est pas actif!"
        systemctl restart $service
    fi
done

# Vérifier l'espace disque
disk_usage=$(df / | awk 'NR==2 {print $5}' | sed 's/%//')
if [ $disk_usage -gt 80 ]; then
    echo "⚠️ Espace disque faible: ${disk_usage}%"
fi

# Vérifier les logs d'erreur
error_count=$(tail -n 100 /var/www/blackwars52-backend/storage/logs/laravel.log | grep -i error | wc -l)
if [ $error_count -gt 10 ]; then
    echo "⚠️ Nombre élevé d'erreurs détecté: $error_count"
fi

echo "✅ Monitoring terminé"
```

### 7. Domaine et DNS

#### Configuration DNS
```
# Zone DNS pour blackwars52.com
@     A     192.168.1.100    ; IP du serveur principal
www   CNAME blackwars52.com.
api   CNAME blackwars52.com.

# Enregistrements MX pour les emails (optionnel)
@     MX 10 mail.blackwars52.com.
mail  A     192.168.1.100

# SPF Record
@     TXT   "v=spf1 include:_spf.google.com ~all"
```

---

## 🔧 Maintenance et Monitoring

### 1. Logs et Monitoring

#### Configuration Sentry (optionnel)
```bash
npm install @sentry/react @sentry/tracing
```

```typescript
// sentry.client.config.ts
import * as Sentry from "@sentry/react"

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
})
```

### 2. Sauvegarde Base de Données

#### Script de Sauvegarde
```bash
#!/bin/bash
# backup-db.sh

# Sauvegarde quotidienne
pg_dump $DATABASE_URL > backup-$(date +%Y%m%d).sql

# Nettoyer les anciennes sauvegardes (> 7 jours)
find ./backups -name "backup-*.sql" -mtime +7 -delete
```

### 3. Health Checks

#### Endpoint de Santé
```typescript
// /pages/api/health.ts
export default async function handler(req, res) {
  try {
    // Vérifier connexion DB
    const { data, error } = await supabase
      .from('profiles')
      .select('count')
      .limit(1)

    if (error) throw error

    res.status(200).json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      database: 'connected',
      version: process.env.npm_package_version
    })
  } catch (error) {
    res.status(500).json({
      status: 'unhealthy',
      error: error.message
    })
  }
}
```

---

## 📞 Support et Contact

### 🐛 Problèmes Courants

#### 1. Erreur de Connexion Base de Données
```bash
# Vérifier les variables d'environnement
echo $DATABASE_URL

# Tester la connexion
psql $DATABASE_URL -c "SELECT 1;"
```

#### 2. OAuth ne Fonctionne Pas
```bash
# Vérifier les URLs de redirection
# S'assurer que les domaines sont autorisés
# Vérifier les clés API dans .env.local
```

#### 3. Erreurs de Build
```bash
# Nettoyer le cache
rm -rf node_modules package-lock.json
npm install

# Vérifier la version Node.js
node --version # Doit être 18+
```

### 📧 Contact Développeur
- **Email** : [votre-email@exemple.com]
- **Discord** : [Votre#Discord#Tag]
- **GitHub** : [github.com/votre-username]

---

## 📄 Licence et Crédits

### 🎮 Ressources Utilisées
- **Fonts** : Google Fonts (Montserrat, Cinzel)
- **Images** : Unsplash API, Blizzard Entertainment
- **Icons** : Lucide React
- **UI Components** : shadcn/ui

### ⚖️ Mentions Légales
Ce projet est destiné à un usage éducatif et de démonstration. World of Warcraft est une marque déposée de Blizzard Entertainment. Ce projet n'est pas affilié à Blizzard Entertainment.

---

*📅 Dernière mise à jour : [Date actuelle]*
*🚀 Version : 1.0.0*
*👨‍💻 Développé avec ❤️ pour la communauté Blackwars52*