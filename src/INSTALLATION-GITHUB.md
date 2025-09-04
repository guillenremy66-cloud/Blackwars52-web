# 🌐 Installation depuis GitHub - Blackwars52

## 📥 **INSTALLATION COMPLÈTE DEPUIS GITHUB**

### **Repository Officiel**
🌐 **https://github.com/guillenremy66-cloud/Blackwars52-web**

---

## ⚡ **INSTALLATION RAPIDE (3 commandes)**

```bash
# 1. Cloner le projet
git clone https://github.com/guillenremy66-cloud/Blackwars52-web.git
cd Blackwars52-web

# 2. Installation automatique
npm install
npm run install:auto

# 3. Démarrage
npm run start:all
```

**🌐 Accès :** http://localhost:3000
**👑 Admin :** admin@blackwars52.com / AdminPass123!

---

## 🔄 **MISE À JOUR DEPUIS GITHUB**

### **Commande de Mise à Jour**
```bash
npm run update
```

**Cette commande fait automatiquement :**
- ✅ Sauvegarde vos configurations personnalisées
- ✅ Télécharge les dernières mises à jour
- ✅ Restaure vos fichiers personnalisés
- ✅ Met à jour les dépendances
- ✅ Redémarre l'application

### **Mise à Jour Manuelle**
```bash
# Sauvegarder config
cp .env .env.backup
cp blackwars52.conf blackwars52.conf.backup

# Mise à jour
git pull origin main
npm install

# Restaurer config
cp .env.backup .env
cp blackwars52.conf.backup blackwars52.conf

# Redémarrer
npm run start:all
```

---

## 📋 **STRUCTURE DU PROJET GITHUB**

```
Blackwars52-web/
├── 📄 README.md                      # Guide principal
├── 📄 QUICK-START.md                 # Démarrage rapide
├── 📄 INSTALLATION-CMS-ULTIMATE.md   # Installation complète
├── 📄 INSTALLATION-SIMPLE.md         # Installation basique
├── 📄 Guidelines.md                  # Guidelines développement
├── 
├── ⚛️ App.tsx                        # Application React
├── 📦 components/                    # Composants React
├── 🔗 services/                      # Services API
├── 🎯 hooks/                         # Hooks personnalisés
├── 🎨 styles/                        # Styles Tailwind
├── 
├── 🔧 scripts/                       # Scripts automatisés
│   ├── cms-installer-ultimate.js    # Installateur CMS pro
│   ├── ultra-installer-fixed.js     # Installateur legacy
│   ├── post-install-check.js        # Vérification installation
│   ├── start-servers.js             # Démarrage auto
│   └── simple-update.js             # Mise à jour GitHub
└── 
└── 📦 package.json                   # Dépendances et scripts
```

---

## 🛠️ **CONFIGURATION PERSONNALISÉE**

### **Fichier de Configuration Principal**
- **`blackwars52.conf`** - Toute la configuration de votre serveur
- **Copiez `blackwars52-example.conf`** et personnalisez selon vos besoins

### **Variables Principales**
```bash
# Serveur
SERVER_NAME=VotreServeur
WOW_VERSION=3.3.5a
MAX_LEVEL=80

# Base de données  
DB_NAME=votre_db
DB_USER=votre_user
DB_PASSWORD=VotreMotDePasse

# OAuth (optionnel)
GOOGLE_CLIENT_ID=votre-google-id
DISCORD_CLIENT_ID=votre-discord-id
```

---

## 🎮 **FONCTIONNALITÉS DISPONIBLES**

### **✅ Inclus par Défaut**
- Interface web complète React + TypeScript
- Design Wrath of the Lich King immersif
- Système d'authentification sécurisé
- Panel client avec gestion personnages
- Système de Warcoins (économie virtuelle)
- Bug tracker intégré
- Pages légales complètes

### **⚙️ Configurable**
- Panel administrateur complet
- API backend Laravel (optionnel)
- Base de données MySQL
- OAuth Google/Discord
- SSL/HTTPS automatique
- Sauvegardes automatisées

---

## 📊 **COMMANDES DISPONIBLES**

```bash
# Installation
npm install                    # Dépendances
npm run install:auto          # Configuration automatique complète
npm run install:legacy        # Installation basique

# Développement
npm run dev                   # Frontend seul
npm run start:all            # Frontend + Backend automatique

# Production
npm run build                # Build optimisé
npm run preview              # Prévisualisation production

# Maintenance
npm run update               # Mise à jour depuis GitHub
npm run check:install        # Vérification installation
npm run cleanup              # Nettoyage fichiers temporaires
```

---

## 🔐 **SÉCURITÉ**

### **Changements Obligatoires en Production**
```bash
# Dans blackwars52.conf
ADMIN_PASSWORD=VotreMotDePasseSecurise!
DB_PASSWORD=MotDePasseBDDSecurise!
JWT_SECRET=CleJWTUltraSecurise64Caracteres!

# Variables d'environnement
APP_ENV=production
DEBUG_MODE=false
```

### **SSL/HTTPS**
```bash
# Configuration SSL automatique
SSL_ENABLED=true
SSL_CERT_PATH=/path/to/certificate.crt
SSL_KEY_PATH=/path/to/private.key
```

---

## 🆘 **SUPPORT ET DÉPANNAGE**

### **Logs d'Installation**
- `logs/installation.log` - Log détaillé d'installation
- `INSTALLATION-REPORT.md` - Rapport de succès
- `INSTALLATION-ERROR.md` - Rapport d'erreurs

### **Vérification Système**
```bash
npm run check:install        # Diagnostic complet
```

### **Réinstallation Propre**
```bash
rm -rf node_modules backend
npm install
npm run install:auto
```

---

## 🎉 **AVANTAGES GITHUB**

### **✅ Mises à Jour Facilitées**
- Une commande pour mettre à jour
- Vos personnalisations préservées
- Historique des versions
- Rollback possible

### **✅ Collaboration**
- Fork pour personnalisations avancées
- Issues pour signaler bugs
- Pull requests pour contributions
- Documentation communautaire

### **✅ Déploiement**
- CI/CD avec GitHub Actions
- Déploiement automatisé
- Tests automatisés
- Intégration continue

---

**🎮 Votre serveur World of Warcraft avec GitHub, c'est la garantie d'un projet toujours à jour ! ⚔️👑**