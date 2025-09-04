# 📚 Documentation Blackwars52

## 📖 Guides Principaux

### 🚀 [Installation Ultra-Simple](/INSTALLATION-SIMPLE.md) ⭐ **NOUVEAU !**
- **COMMENCEZ ICI** - Le plus simple possible !
- 1 fichier de configuration unique (blackwars52.conf)
- Installation automatique en 1 commande

### 📖 [Première Installation Complète](/PREMIERE-INSTALLATION.md)
- Guide détaillé étape par étape depuis zéro
- Frontend + Backend complet inclus
- Pour ceux qui veulent comprendre en détail

### 🛠️ [Installation Backend Spécialisée](/BACKEND-INSTALL-GUIDE.md)
- Guide détaillé pour backend Laravel uniquement
- Installation PHP, Composer, MySQL step-by-step
- Configuration OAuth, API, base de données

### ⚡ [Installation Rapide](/README.md)
- Guide express pour utilisateurs expérimentés
- Vue d'ensemble des fonctionnalités
- Scripts de versioning

### ⚙️ [Configuration Avancée](/SETUP-GUIDE.md)
- Configuration production et déploiement
- Nginx, SSL, optimisations
- Troubleshooting approfondi

### 📁 [Versioning Sans Git](/README-NO-GIT.md)
- Système de versioning manuel détaillé
- Workflow de mise à jour
- Gestion des personnalisations

### 🎯 [Guidelines de Développement](/Guidelines.md)
- Design system Blackwars52
- Architecture & bonnes pratiques
- Règles de développement

---

## ⚡ Installation Express

**🚀 Installation ultra-simple ? → [`INSTALLATION-SIMPLE.md`](/INSTALLATION-SIMPLE.md)**

### Nouveau Système (Recommandé)
```bash
# 1. Installer + configurer blackwars52.conf
npm install
npm run install:auto

# 2. Lancer
npm run dev
```

### Ancien Système (Versioning)
```bash
# 1. Créer structure + copier version
mkdir -p Web-blacwars52/versions/V3 Web-blacwars52/current
cp -r [cette-version]/* Web-blacwars52/versions/V3/
cp -r Web-blacwars52/versions/V3/* Web-blacwars52/current/

# 2. Installation et configuration
cd Web-blacwars52/current/
npm install
npm run setup:initial

# 3. Lancement
npm run dev
```

---

## 📁 Structure Projet

```
├── README.md              # 🚀 Guide installation rapide
├── SETUP-GUIDE.md         # 🛠️ Installation complète  
├── Guidelines.md          # 🎯 Guidelines développement
├── components/            # Composants React (25+ composants)
│   ├── admin/            # 6 modules administrateur
│   ├── client/           # 8 sections client
│   └── ui/               # Composants Shadcn
├── services/              # Services API (auth, news, shop, etc.)
├── hooks/                 # Hooks personnalisés (useApi, useAuth)
├── contexts/              # Providers React
├── lib/                   # Configuration (API, env)
├── styles/                # CSS Tailwind + customs
├── config/                # Configuration personnalisée
├── scripts/               # Scripts de mise à jour
└── utils/                 # Utilitaires
```

## 🎮 Fonctionnalités Complètes

### Frontend React
- 🏠 Page d'accueil avec hero section Arthas/Icecrown
- 🔐 Authentification (inscription/connexion + OAuth Google/Discord)
- ⚙️ Panel Admin (6 modules : serveur, news, shop, warcoins, bugs, stats)
- 👤 Panel Client (8 sections : dashboard, profil, personnages, boutique, votes, parrainage, support, paramètres)
- 🛒 Boutique avec système Warcoin complet
- 📰 Actualités avec filtrage par catégories
- 🐛 Bug Tracker avec gestion des priorités
- 📱 Design responsive (mobile, tablette, desktop)

### Backend Laravel
- 🔑 API RESTful complète (50+ endpoints)
- 🛡️ Laravel Sanctum pour l'authentification
- 🔗 OAuth Google/Discord via Socialite
- 🗄️ Base de données MySQL optimisée (8 tables)
- 📊 Statistiques et analytics
- 💰 Système Warcoin avec transactions

---

## 🔄 Mises à Jour

```bash
# Vérifier versions disponibles
npm run version:list

# Installer nouvelle version
npm run version:install

# Ou mise à jour automatique
npm run update:full
```

**Vos personnalisations sont automatiquement préservées !**

---

**🎮 Pour plus d'informations, consultez les guides spécialisés ci-dessus ! ⚔️**