# 🚀 Première Installation - Blackwars52 V3

## 📖 Guide Complet Étape par Étape

Ce guide vous explique **exactement** comment installer Blackwars52 V3 pour la première fois, depuis le début.

---

## 📋 Avant de Commencer

### Ce que vous avez reçu
- **Un dossier** contenant tous les fichiers de Blackwars52 V3
- **Une application React complète** prête à fonctionner
- **Un système de versioning** pour les futures mises à jour

### Ce dont vous avez besoin

#### Frontend (Obligatoire)
- **Un ordinateur** avec Windows, Mac ou Linux
- **Node.js 18+** installé ([Télécharger ici](https://nodejs.org/))
- **Un éditeur de texte** (VSCode recommandé)
- **Un terminal/invite de commandes**

#### Backend (Optionnel - pour fonctionnalités complètes)
- **PHP 8.3+** ([Télécharger ici](https://www.php.net/downloads))
- **Composer** ([Télécharger ici](https://getcomposer.org/download/))
- **MySQL 8.0+** ([Télécharger ici](https://dev.mysql.com/downloads/))
- **Laravel 10+** (installé via Composer)

> 💡 **Vous pouvez commencer par le frontend seul !** Le backend est optionnel pour tester l'interface.

---

## 🗂️ Étape 1 : Préparer la Structure de Dossiers

### 1.1 Créer le Dossier Principal
```bash
# Créer le dossier principal de votre projet
mkdir Web-blacwars52
cd Web-blacwars52
```

### 1.2 Créer les Sous-Dossiers
```bash
# Créer la structure de versioning
mkdir versions
mkdir versions/V3
mkdir current
```

**Résultat attendu :**
```
Web-blacwars52/
├── versions/
│   └── V3/          # Pour stocker la version V3
└── current/         # Votre dossier de travail
```

---

## 📂 Étape 2 : Copier les Fichiers

### 2.1 Copier la Version V3
```bash
# Copier TOUS les fichiers reçus dans versions/V3/
# (Remplacez [dossier-source] par le chemin vers vos fichiers)
cp -r [dossier-source]/* versions/V3/

# Ou sur Windows (cmd) :
# xcopy /E /I [dossier-source] versions\V3\
```

### 2.2 Copier dans le Dossier de Travail
```bash
# Copier de versions/V3/ vers current/
cp -r versions/V3/* current/

# Ou sur Windows :
# xcopy /E /I versions\V3 current\
```

**Vérification :** Votre dossier `current/` doit maintenant contenir :
- `App.tsx`
- `package.json`
- `components/`
- `styles/`
- `README.md`
- Et tous les autres fichiers...

---

## 💻 Étape 3 : Installation des Dépendances

### 3.1 Aller dans le Dossier de Travail
```bash
cd current
```

### 3.2 Vérifier Node.js
```bash
# Vérifier que Node.js est installé
node --version
# Doit afficher v18.x.x ou plus récent

npm --version
# Doit afficher la version de npm
```

### 3.3 Installer les Dépendances
```bash
# Installer toutes les dépendances NPM
npm install
```

**⏳ Cette étape peut prendre 2-3 minutes.**

**Vérification :** Un dossier `node_modules/` doit être créé avec tous les packages.

---

## ⚙️ Étape 4 : Configuration Initiale

### 4.1 Lancer la Configuration Interactive
```bash
npm run setup:initial
```

**Le script vous demandera :**

#### 🏷️ Informations du Serveur
```
📝 Nom de votre serveur WoW ? (ex: EpicWoW)
> MonServeur

🏷️ Slogan/tagline ? (ex: L'aventure épique vous attend)
> L'aventure commence ici

📞 Lien Discord ? (ex: https://discord.gg/mon-serveur)
> https://discord.gg/monserveur
```

#### ⚙️ Paramètres de Jeu
```
🎮 Version WoW ? (ex: 3.3.5a)
> 3.3.5a

📊 Niveau maximum ? (ex: 80)
> 80

👥 Limite de joueurs ? (ex: 2000)
> 1500

📈 Taux XP ? (ex: x10)
> x15

💰 Taux Gold ? (ex: x5)
> x8

🎁 Taux Drop ? (ex: x3)
> x5
```

#### 🌐 Configuration API
```
🔗 URL de votre API backend ? (ex: http://localhost:8000/api)
> http://localhost:8000/api

🌍 URL de base backend ? (ex: http://localhost:8000)  
> http://localhost:8000
```

#### 🔧 Fonctionnalités
```
✅ Activer la boutique ? (y/n)
> y

✅ Activer le système de votes ? (y/n)
> y

✅ Activer le bug tracker ? (y/n)
> y

✅ Activer le parrainage ? (y/n)
> y
```

### 4.2 Que Fait le Script ?
Le script :
- ✅ Crée le fichier `.env.local` avec vos paramètres
- ✅ Met à jour `config/customizations.json` avec votre configuration
- ✅ Configure les couleurs et le branding
- ✅ Active/désactive les fonctionnalités selon vos choix

---

## 🚀 Étape 5 : Premier Lancement

### 5.1 Démarrer l'Application
```bash
npm run dev
```

**Vous devriez voir :**
```
✅ Local:   http://localhost:3000/
✅ Network: http://192.168.x.x:3000/
```

### 5.2 Ouvrir dans le Navigateur
1. **Ouvrir** votre navigateur
2. **Aller** à `http://localhost:3000`
3. **Admirer** votre site Blackwars52 ! 🎉

---

## 🎨 Étape 6 : Personnalisation (Optionnel)

### 6.1 Changer les Couleurs
Modifiez `styles/globals.css` :
```css
:root {
  /* Vos couleurs personnalisées */
  --blackwars-gold: #FF6B35;        /* Orange au lieu d'or */
  --blackwars-ice-blue: #00D2FF;    /* Cyan au lieu du bleu */
}
```

### 6.2 Ajouter Votre Logo
1. **Placer** votre logo dans `public/images/custom/logo.png`
2. **Redémarrer** l'application : `Ctrl+C` puis `npm run dev`

### 6.3 Modifier les Paramètres
Éditez `config/customizations.json` :
```json
{
  "branding": {
    "serverName": "VotreNomServeur",
    "tagline": "Votre slogan ici"
  },
  "serverInfo": {
    "rates": {
      "xp": "x20",
      "gold": "x15"
    }
  }
}
```

---

## 🧪 Étape 7 : Test Complet

### 7.1 Tester la Navigation
- ✅ **Page d'accueil** s'affiche correctement
- ✅ **Menu** fonctionne (Jouer, Boutique, etc.)
- ✅ **Design épique** Wrath of the Lich King
- ✅ **Responsive** sur mobile/desktop

### 7.2 Tester les Fonctionnalités
- ✅ **Authentification** (formulaires connexion/inscription)
- ✅ **Panel Admin** accessible
- ✅ **Panel Client** accessible
- ✅ **Boutique** avec système Warcoin
- ✅ **Actualités** avec filtres
- ✅ **Bug Tracker** fonctionnel

### 7.3 Vérifier les Personnalisations
- ✅ **Nom du serveur** affiché partout
- ✅ **Taux de jeu** corrects
- ✅ **Couleurs** selon vos préférences
- ✅ **Lien Discord** fonctionnel

---

## 🎯 Étape 8 : Que Faire Ensuite ?

### 8.1 Backend Complet (Optionnel)
Si vous voulez toutes les fonctionnalités :
- **Suivez** la section "Installation Backend" ci-dessous
- **Ou consultez** `SETUP-GUIDE.md` pour plus de détails

### 8.2 Déploiement (Plus Tard)
Quand vous serez prêt :
- **Build** : `npm run build`
- **Upload** sur votre serveur web
- **Configurez** Nginx/Apache

### 8.3 Futures Mises à Jour
Quand vous recevrez V4, V5, etc. :
```bash
# Copier nouvelle version
cp -r [nouvelle-version]/* ../versions/V4/

# Installer automatiquement avec préservation
npm run version:install
```

---

## 🆘 Problèmes Fréquents

### ❌ "npm: command not found"
**Solution :** Installez Node.js depuis https://nodejs.org/

### ❌ "Port 3000 already in use"
**Solution :** 
```bash
# Tuer le processus utilisant le port 3000
npx kill-port 3000

# Ou utiliser un autre port
npm run dev -- --port 3001
```

### ❌ "Cannot find module"
**Solution :** 
```bash
# Supprimer et réinstaller les dépendances
rm -rf node_modules package-lock.json
npm install
```

### ❌ Page blanche dans le navigateur
**Solution :** 
1. **Vérifiez** la console (F12) pour les erreurs
2. **Redémarrez** le serveur : `Ctrl+C` puis `npm run dev`
3. **Videz** le cache navigateur : `Ctrl+F5`

---

## 📞 Support

### 📁 Logs et Debug
- **Console navigateur** : F12 → Console
- **Terminal** : Messages d'erreur NPM/Vite
- **Fichiers de config** : `.env.local`, `config/customizations.json`

### 🔄 Restaurer en Cas de Problème
```bash
# Sauvegarder vos configs
npm run backup:config

# Restaurer depuis versions/V3 (configuration propre)
cp -r ../versions/V3/* .
npm install
npm run setup:initial
```

---

## 🎉 Félicitations !

**Vous avez maintenant :**
- ✅ **Blackwars52 V3** installé et fonctionnel
- ✅ **Personnalisations** appliquées
- ✅ **Structure** prête pour futures mises à jour
- ✅ **Site épique** Wrath of the Lich King

**🎮 Votre serveur World of Warcraft a maintenant un site web digne de l'Icecrown Citadel ! ⚔️👑**

---

## 🛠️ Installation Backend Complète (Optionnel)

**⚠️ Cette section est OPTIONNELLE. Votre site fonctionne déjà sans backend !**

Si vous voulez toutes les fonctionnalités (authentification réelle, base de données, etc.), suivez ces étapes :

### Prérequis Backend

#### Windows
```bash
# 1. Télécharger et installer PHP 8.3+
# https://windows.php.net/download/

# 2. Télécharger et installer Composer
# https://getcomposer.org/Composer-Setup.exe

# 3. Télécharger et installer MySQL
# https://dev.mysql.com/downloads/mysql/

# 4. Vérifier les installations
php --version
composer --version
mysql --version
```

#### Mac (avec Homebrew)
```bash
# 1. Installer Homebrew si pas déjà fait
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# 2. Installer PHP, Composer et MySQL
brew install php@8.3
brew install composer
brew install mysql

# 3. Démarrer MySQL
brew services start mysql

# 4. Vérifier les installations
php --version
composer --version
mysql --version
```

#### Linux (Ubuntu/Debian)
```bash
# 1. Mettre à jour les packages
sudo apt update

# 2. Installer PHP 8.3 et extensions
sudo apt install php8.3 php8.3-cli php8.3-fpm php8.3-mysql php8.3-xml php8.3-curl php8.3-zip php8.3-gd php8.3-mbstring

# 3. Installer Composer
curl -sS https://getcomposer.org/installer | php
sudo mv composer.phar /usr/local/bin/composer

# 4. Installer MySQL
sudo apt install mysql-server

# 5. Vérifier les installations
php --version
composer --version
mysql --version
```

### Étape B1 : Créer le Projet Laravel

#### B1.1 Créer le Dossier Backend
```bash
# Aller dans votre dossier principal
cd Web-blacwars52

# Créer le dossier backend
mkdir backend
cd backend
```

#### B1.2 Installer Laravel
```bash
# Créer un nouveau projet Laravel
composer create-project laravel/laravel . "^10.0"

# Installer les dépendances Blackwars52
composer require laravel/sanctum laravel/socialite
```

**⏳ Cette étape peut prendre 5-10 minutes selon votre connexion.**

### Étape B2 : Configuration Base de Données

#### B2.1 Créer la Base MySQL
```bash
# Se connecter à MySQL
mysql -u root -p

# Dans le shell MySQL :
CREATE DATABASE blackwars52_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'blackwars52_user'@'localhost' IDENTIFIED BY 'MotDePasseSecurise123!';
GRANT ALL PRIVILEGES ON blackwars52_db.* TO 'blackwars52_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

#### B2.2 Configurer Laravel (.env)
```bash
# Copier le fichier d'environnement
cp .env.example .env

# Générer la clé d'application
php artisan key:generate
```

**Modifiez le fichier `.env` :**
```bash
# Informations de l'application
APP_NAME=Blackwars52
APP_URL=http://localhost:8000
FRONTEND_URL=http://localhost:3000

# Base de données
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=blackwars52_db
DB_USERNAME=blackwars52_user
DB_PASSWORD=MotDePasseSecurise123!

# Session et CORS
SESSION_DRIVER=database
SANCTUM_STATEFUL_DOMAINS=localhost:3000,127.0.0.1:3000

# Mail (optionnel pour l'instant)
MAIL_MAILER=log
```

### Étape B3 : Installation et Configuration

#### B3.1 Installer Sanctum (Authentification)
```bash
# Publier la configuration Sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"

# Lancer les migrations
php artisan migrate
```

#### B3.2 Créer les Tables Blackwars52
```bash
# Créer les migrations pour les tables gaming
php artisan make:migration create_characters_table
php artisan make:migration create_warcoins_table
php artisan make:migration create_shop_items_table
php artisan make:migration create_news_table
php artisan make:migration create_bug_reports_table
```

**Exemple de migration characters (fichier database/migrations/xxx_create_characters_table.php) :**
```php
public function up()
{
    Schema::create('characters', function (Blueprint $table) {
        $table->id();
        $table->foreignId('user_id')->constrained()->onDelete('cascade');
        $table->string('name')->unique();
        $table->string('class');
        $table->string('race');
        $table->integer('level')->default(1);
        $table->integer('experience')->default(0);
        $table->string('guild')->nullable();
        $table->timestamp('last_login')->nullable();
        $table->timestamps();
    });
}
```

#### B3.3 Lancer les Migrations
```bash
# Exécuter toutes les migrations
php artisan migrate

# Créer des données de test (optionnel)
php artisan make:seeder DatabaseSeeder
php artisan db:seed
```

### Étape B4 : Configuration OAuth (Optionnel)

#### B4.1 Google OAuth
1. **Aller sur** [Google Cloud Console](https://console.cloud.google.com/)
2. **Créer un projet** "Blackwars52"
3. **APIs & Services > Credentials**
4. **Créer OAuth 2.0 Client ID**
5. **URLs autorisées :**
   ```
   http://localhost:8000/auth/google/callback
   http://localhost:3000
   ```

**Ajouter dans `.env` :**
```bash
GOOGLE_CLIENT_ID=votre-google-client-id
GOOGLE_CLIENT_SECRET=votre-google-client-secret
GOOGLE_REDIRECT_URI=http://localhost:8000/auth/google/callback
```

#### B4.2 Discord OAuth
1. **Aller sur** [Discord Developer Portal](https://discord.com/developers/applications)
2. **New Application** "Blackwars52"
3. **OAuth2 > Redirects :**
   ```
   http://localhost:8000/auth/discord/callback
   ```

**Ajouter dans `.env` :**
```bash
DISCORD_CLIENT_ID=votre-discord-client-id
DISCORD_CLIENT_SECRET=votre-discord-client-secret
DISCORD_REDIRECT_URI=http://localhost:8000/auth/discord/callback
```

### Étape B5 : Démarrer le Backend

#### B5.1 Lancer le Serveur Laravel
```bash
# Dans le dossier backend/
php artisan serve

# Le serveur démarre sur http://localhost:8000
```

#### B5.2 Tester l'API
```bash
# Tester l'endpoint de base
curl http://localhost:8000/api/health

# Ou ouvrir dans le navigateur :
# http://localhost:8000/api/health
```

### Étape B6 : Connecter Frontend et Backend

#### B6.1 Mettre à Jour le Frontend
Dans votre dossier `Web-blacwars52/current/`, modifiez `.env.local` :
```bash
# URLs du backend
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_BASE_URL=http://localhost:8000

# Informations OAuth (si configuré)
REACT_APP_GOOGLE_CLIENT_ID=votre-google-client-id
REACT_APP_DISCORD_CLIENT_ID=votre-discord-client-id
```

#### B6.2 Redémarrer le Frontend
```bash
# Dans le dossier current/
npm run dev
```

### Étape B7 : Vérification Complète

#### B7.1 Architecture Finale
```
Web-blacwars52/
├── versions/V3/        # Code source
├── current/            # Frontend React (port 3000)
├── backend/            # Backend Laravel (port 8000)
└── backups/            # Sauvegardes
```

#### B7.2 Vérifications
- ✅ **Frontend** : http://localhost:3000
- ✅ **Backend API** : http://localhost:8000/api/health
- ✅ **Database** : Connexion MySQL fonctionnelle
- ✅ **OAuth** : Google/Discord configurés (optionnel)

### Problèmes Backend Fréquents

#### ❌ "Class 'PDO' not found"
**Solution :** Installer l'extension PHP MySQL
```bash
# Ubuntu/Debian
sudo apt install php8.3-mysql

# Windows : Décommenter dans php.ini
extension=pdo_mysql
```

#### ❌ "Permission denied" Laravel
**Solution :** Permissions des dossiers
```bash
# Linux/Mac
chmod -R 775 storage bootstrap/cache
chown -R www-data:www-data storage bootstrap/cache

# Windows : Donner permissions complètes aux dossiers storage/ et bootstrap/cache/
```

#### ❌ "SQLSTATE[HY000] [2002] Connection refused"
**Solution :** Démarrer MySQL
```bash
# Linux
sudo systemctl start mysql

# Mac
brew services start mysql

# Windows : Démarrer depuis Services ou XAMPP
```

---

## 🎉 Installation Complète Terminée !

**Vous avez maintenant :**
- ✅ **Frontend React** opérationnel (port 3000)
- ✅ **Backend Laravel** opérationnel (port 8000)
- ✅ **Base de données MySQL** configurée
- ✅ **Authentification** avec Sanctum
- ✅ **OAuth Google/Discord** (optionnel)
- ✅ **API complète** pour toutes les fonctionnalités

**🎮 Votre serveur Blackwars52 est maintenant complètement fonctionnel ! ⚔️👑**

---

**📖 Prochaines lectures :**
- `README.md` - Vue d'ensemble et fonctionnalités
- `SETUP-GUIDE.md` - Configuration backend avancée
- `README-NO-GIT.md` - Système de versioning détaillé
- `Guidelines.md` - Guidelines de développement