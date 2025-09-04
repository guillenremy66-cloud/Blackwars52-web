# 🚀 Installation Blackwars52 - Ultra Simplifiée

🌐 **Repository :** https://github.com/guillenremy66-cloud/Blackwars52-web

## 📖 Installation en 3 Étapes

**Vous récupérez le code, vous configurez 1 fichier, et c'est parti ! 🎮**

---

## 📦 Étape 1 : Préparer les Fichiers

### 1.1 Récupérer le Projet
```bash
# Cloner le projet Blackwars52
git clone https://github.com/guillenremy66-cloud/Blackwars52-web.git
cd Blackwars52-web
```

### 1.2 Installer Node.js (si pas déjà fait)
- **Télécharger** Node.js 18+ : https://nodejs.org/
- **Installer** avec les options par défaut

### 1.3 Installer les Dépendances
```bash
# Dans le dossier Blackwars52-web/
npm install
```

---

## ⚙️ Étape 2 : Configuration Unique

### 2.1 Ouvrir le Fichier de Configuration
- **Ouvrir** le fichier `blackwars52.conf` dans un éditeur de texte
- **Ce fichier contient TOUTE la configuration** de votre serveur

### 2.2 Configurer Vos Informations

**🏷️ INFORMATIONS SERVEUR :**
```bash
SERVER_NAME=MonSuperServeur
SERVER_TAGLINE=Le meilleur serveur WoW de France !
WOW_VERSION=3.3.5a
MAX_LEVEL=80
MAX_PLAYERS=2000
```

**💰 TAUX DE JEU :**
```bash
XP_RATE=15          # x15 XP
GOLD_RATE=10        # x10 Gold  
DROP_RATE=5         # x5 Drop
REPUTATION_RATE=8   # x8 Réputation
```

**🌐 SERVEUR WOW :**
```bash
WOW_SERVER_HOST=login.monserveur.com
AUTH_SERVER_PORT=3724
WORLD_SERVER_PORT=8085
CLIENT_DOWNLOAD_URL=https://monserveur.com/client/
```

**🗄️ BASE DE DONNÉES :**
```bash
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=monserveur_db
DB_USER=monserveur_user
DB_PASSWORD=MotDePasseSecurise123!
```

**🔐 OAUTH (Optionnel) :**
```bash
# Google OAuth
GOOGLE_ENABLED=true
GOOGLE_CLIENT_ID=votre-google-client-id
GOOGLE_CLIENT_SECRET=votre-google-client-secret

# Discord OAuth
DISCORD_ENABLED=true
DISCORD_CLIENT_ID=votre-discord-client-id
DISCORD_CLIENT_SECRET=votre-discord-client-secret
DISCORD_SERVER_URL=https://discord.gg/monserveur
```

**💎 Et bien plus de paramètres dans le fichier !**

### 2.3 Sauvegarder le Fichier
- **Sauvegarder** `blackwars52.conf` avec vos modifications

---

## 🚀 Étape 3 : Installation Automatique

### 3.1 Lancer l'Installation
```bash
# TOUT se configure automatiquement !
npm run install:auto
```

**🎉 Ce script fait TOUT automatiquement :**
- ✅ Lit votre fichier `blackwars52.conf`
- ✅ Configure le frontend React
- ✅ Génère les fichiers de configuration
- ✅ Applique vos couleurs personnalisées
- ✅ Crée les scripts de base de données
- ✅ Configure OAuth si activé
- ✅ Génère votre guide d'installation personnalisé

### 3.2 Lancer le Site
```bash
# Démarrer votre site
npm run dev
```

**🌐 Votre site est maintenant accessible sur :**
- **http://localhost:3000** 

---

## 🛠️ Backend Complet (Optionnel)

### Si vous voulez un backend Laravel complet :

```bash
# 1. Créer le backend automatiquement
npm run backend:create

# 2. Configurer avec vos paramètres
npm run install:auto

# 3. Configurer MySQL (voir database/setup.sql généré)
mysql -u root -p
source database/setup.sql
exit

# 4. Démarrer le backend
cd backend
php artisan migrate
php artisan serve
```

**🌐 Votre API sera accessible sur :**
- **http://localhost:8000**

---

## 🎯 C'est Tout !

**Votre serveur Blackwars52 est prêt :**

- ✅ **Site web** sur http://localhost:3000
- ✅ **Configuration** personnalisée selon vos paramètres
- ✅ **Base de données** configurée
- ✅ **API backend** (si créée)
- ✅ **OAuth** Google/Discord (si configuré)

---

## 🔧 Modifier la Configuration Plus Tard

### Pour changer n'importe quel paramètre :

```bash
# 1. Modifier blackwars52.conf
# 2. Relancer la configuration
npm run config:update

# 3. Redémarrer le site
npm run dev
```

**Tout se reconfigure automatiquement ! 🎮⚔️👑**

---

## 📋 Récapitulatif des Commandes

```bash
# Installation initiale
npm install                 # Installer les dépendances
npm run install:auto        # Configuration automatique

# Lancement
npm run dev                 # Démarrer le site

# Backend (optionnel)
npm run backend:create      # Créer backend Laravel
npm run install:auto        # Reconfigurer avec backend

# Mise à jour config
# (modifier blackwars52.conf puis :)
npm run config:update       # Appliquer les changements
```

---

**🎉 Installation la plus simple possible !**
**1 fichier à configurer → 1 commande → Site prêt ! 🚀**