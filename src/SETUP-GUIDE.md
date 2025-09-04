# 🚀 Guide d'Installation Complet - Blackwars52

## 📋 Prérequis

### Frontend
- **Node.js** 18+ ([Download](https://nodejs.org/))
- **Git** ([Download](https://git-scm.com/))

### Backend
- **PHP** 8.3+ avec extensions (mysqli, pdo, mbstring, xml, ctype, json, tokenizer, openssl)
- **Composer** ([Download](https://getcomposer.org/))
- **MySQL** 8.0+ ([Download](https://dev.mysql.com/downloads/))
- **Nginx** ou Apache

---

## 🎮 Installation Frontend

### 1. Clone et Installation
```bash
git clone https://github.com/your-username/blackwars52-frontend.git
cd blackwars52-frontend
npm install
```

### 2. Configuration Interactive
```bash
npm run setup:initial
```

**Le script vous demandera :**
- 📝 Nom du serveur (ex: "EpicWoW")
- 🏷️ Slogan/tagline (ex: "L'aventure épique vous attend")
- 🔗 Lien Discord (ex: "https://discord.gg/mon-serveur")
- ⚙️ Version WoW (ex: "3.3.5a")
- 📊 Niveau maximum (ex: 80)
- 👥 Limite joueurs (ex: 2000)
- 📈 Taux XP/Gold/Drop (ex: x10, x5, x3)
- 🌐 URLs API backend
- 🔧 Fonctionnalités à activer

### 3. Test Local
```bash
npm run dev
# Ouvrir http://localhost:3000
```

---

## 🛠️ Installation Backend Laravel

### 1. Clone et Setup
```bash
git clone https://github.com/your-username/blackwars52-backend.git
cd blackwars52-backend
composer install
cp .env.example .env
php artisan key:generate
```

### 2. Installation Packages
```bash
composer require laravel/sanctum laravel/socialite
composer require socialiteproviders/discord socialiteproviders/google
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
```

### 3. Configuration .env
```bash
# Application
APP_NAME=Blackwars52
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000

# Frontend
FRONTEND_URL=http://localhost:3000

# Database (à configurer après création DB)
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=blackwars52_db
DB_USERNAME=blackwars52_user
DB_PASSWORD=votre_mot_de_passe

# Sanctum
SANCTUM_STATEFUL_DOMAINS=localhost:3000,127.0.0.1:3000
```

---

## 🗄️ Configuration MySQL

### 1. Installation MySQL
```bash
# Ubuntu/Debian
sudo apt update && sudo apt install mysql-server

# Windows : Télécharger MySQL Installer
# macOS : brew install mysql
```

### 2. Sécurisation
```bash
sudo mysql_secure_installation
# Suivre les instructions (mot de passe root, etc.)
```

### 3. Création Base de Données
```sql
# Se connecter à MySQL
mysql -u root -p

# Créer la base et l'utilisateur
CREATE DATABASE blackwars52_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'blackwars52_user'@'localhost' IDENTIFIED BY 'votre_mot_de_passe_securise';
GRANT ALL PRIVILEGES ON blackwars52_db.* TO 'blackwars52_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### 4. Migrations et Données
```bash
# Dans le dossier backend
php artisan migrate
php artisan db:seed  # Optionnel : données de test
php artisan storage:link
```

### 5. Test Backend
```bash
php artisan serve
# API disponible sur http://localhost:8000
```

---

## 🔐 Configuration OAuth

### Google OAuth

#### 1. Google Cloud Console
1. Aller sur [Google Cloud Console](https://console.cloud.google.com)
2. **Créer un projet** ou sélectionner existant
3. **APIs & Services > Library**
4. Activer **Google+ API** et **Google Identity API**

#### 2. Credentials OAuth 2.0
1. **APIs & Services > Credentials**
2. **Create Credentials > OAuth 2.0 Client ID**
3. **Application type** : Web application
4. **Name** : Blackwars52
5. **Authorized JavaScript origins** :
   ```
   http://localhost:3000
   http://localhost:8000
   https://votre-domaine.com
   ```
6. **Authorized redirect URIs** :
   ```
   http://localhost:8000/auth/google/callback
   https://api.votre-domaine.com/auth/google/callback
   ```

#### 3. Récupérer les IDs
- **Client ID** : `1234567890-abcdef...apps.googleusercontent.com`
- **Client Secret** : `GOCSPX-abcdefgh...`

### Discord OAuth

#### 1. Discord Developer Portal
1. Aller sur [Discord Developer Portal](https://discord.com/developers/applications)
2. **New Application**
3. **Name** : Blackwars52
4. **Description** : Site web serveur privé WoW

#### 2. OAuth2 Configuration
1. **OAuth2 > General**
2. **Redirects** :
   ```
   http://localhost:8000/auth/discord/callback
   https://api.votre-domaine.com/auth/discord/callback
   ```

#### 3. Récupérer les IDs
- **Client ID** : `1234567890123456789`
- **Client Secret** : `abcdefghijklmnopqr...`

### Configuration Variables

#### Frontend (.env.local)
```bash
REACT_APP_GOOGLE_CLIENT_ID=1234567890-abcdef...apps.googleusercontent.com
REACT_APP_DISCORD_CLIENT_ID=1234567890123456789
```

#### Backend (.env)
```bash
# Google OAuth
GOOGLE_CLIENT_ID=1234567890-abcdef...apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-abcdefgh...
GOOGLE_REDIRECT_URI=http://localhost:8000/auth/google/callback

# Discord OAuth
DISCORD_CLIENT_ID=1234567890123456789
DISCORD_CLIENT_SECRET=abcdefghijklmnopqr...
DISCORD_REDIRECT_URI=http://localhost:8000/auth/discord/callback
```

---

## 🧪 Tests et Validation

### 1. Test Frontend
```bash
cd blackwars52-frontend
npm run dev
```
**Vérifier :**
- ✅ Page d'accueil s'affiche
- ✅ Navigation fonctionne
- ✅ Design Wrath of the Lich King appliqué
- ✅ Responsive mobile/desktop

### 2. Test Backend
```bash
cd blackwars52-backend
php artisan serve
```
**Tester avec cURL :**
```bash
# Test statut serveur
curl http://localhost:8000/api/server/status

# Test actualités
curl http://localhost:8000/api/news
```

### 3. Test OAuth
1. **Frontend** : Cliquer "Se connecter"
2. **Choisir** Google ou Discord
3. **Vérifier** redirection et authentification
4. **Confirmer** token JWT reçu

### 4. Test Base de Données
```sql
-- Vérifier tables créées
mysql -u blackwars52_user -p blackwars52_db
SHOW TABLES;

-- Vérifier données de test
SELECT * FROM users LIMIT 5;
SELECT * FROM shop_items LIMIT 5;
```

---

## 🎨 Personnalisation Post-Installation

### 1. Branding
Modifier `config/customizations.json` :
```json
{
  "customizations": {
    "branding": {
      "serverName": "VotreServeur",
      "tagline": "Votre slogan épique",
      "discordInvite": "https://discord.gg/votre-serveur"
    }
  }
}
```

### 2. Couleurs Personnalisées
Modifier `styles/globals.css` :
```css
:root {
  --blackwars-gold: #FF6B35;        /* Orange au lieu d'or */
  --blackwars-ice-blue: #00D2FF;    /* Cyan au lieu du bleu */
}
```

### 3. Images Personnalisées
```bash
# Ajouter vos images dans
public/images/custom/
# Ex: logo.png, hero-background.jpg, etc.
```

### 4. Configuration Serveur
Modifier les taux, niveaux max, etc. dans `customizations.json` :
```json
{
  "serverInfo": {
    "maxLevel": 85,
    "rates": {
      "xp": "x15",
      "gold": "x10"
    }
  }
}
```

---

## 🚀 Déploiement Production

### 1. Préparation
```bash
# Frontend
npm run build

# Backend
composer install --optimize-autoloader --no-dev
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### 2. Serveur Web (Nginx)
```nginx
# /etc/nginx/sites-available/blackwars52
server {
    listen 80;
    server_name votre-domaine.com;
    root /var/www/blackwars52-frontend/dist;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    location /api {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### 3. SSL avec Let's Encrypt
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d votre-domaine.com
```

### 4. Variables Production
Mettre à jour les URLs dans `.env` et `.env.local` :
```bash
# Backend
APP_URL=https://api.votre-domaine.com
FRONTEND_URL=https://votre-domaine.com

# Frontend  
REACT_APP_API_URL=https://api.votre-domaine.com/api
```

---

## 🔄 Maintenance et Mises à Jour

### Sauvegardes Automatiques
```bash
# Les configs sont sauvegardées automatiquement
npm run backup:config
```

### Mises à Jour Futures
```bash
# Une seule commande pour tout
npm run update:full
```

### Monitoring
- **Logs Laravel** : `storage/logs/laravel.log`
- **Logs Nginx** : `/var/log/nginx/error.log`
- **Statut MySQL** : `systemctl status mysql`

---

## 🆘 Dépannage

### Problèmes Courants

#### Frontend ne démarre pas
```bash
# Vérifier Node.js version
node --version  # Doit être 18+

# Réinstaller dépendances
rm -rf node_modules package-lock.json
npm install
```

#### Backend Laravel erreurs
```bash
# Vérifier PHP extensions
php -m | grep -E "(mysqli|pdo|mbstring)"

# Régénérer autoload
composer dump-autoload

# Clear cache
php artisan cache:clear
php artisan config:clear
```

#### Erreurs OAuth
1. **Vérifier URLs** dans Google/Discord consoles
2. **Variables d'environnement** correctes
3. **HTTPS obligatoire** en production
4. **Domaines autorisés** dans Sanctum

#### Base de données inaccessible
```bash
# Vérifier service MySQL
sudo systemctl status mysql

# Tester connexion
mysql -u blackwars52_user -p blackwars52_db

# Vérifier permissions
SHOW GRANTS FOR 'blackwars52_user'@'localhost';
```

### Support
- 📁 **Logs** détaillés dans chaque service
- 🔧 **Configuration** centralisée et documentée
- 💾 **Sauvegardes** automatiques des personnalisations
- 🔄 **Restauration** simple en cas de problème

---

**🎉 Installation terminée ! Votre serveur Blackwars52 est prêt pour l'aventure ! ⚔️👑**