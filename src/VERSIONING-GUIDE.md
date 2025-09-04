# 🔄 Guide de Versioning et Mise à Jour - Blackwars52

## 📋 Vue d'ensemble

Ce guide explique comment gérer les mises à jour de l'application Blackwars52 sans perdre vos personnalisations et configurations. Le système de versioning permet de :

- ✅ **Sauvegarder automatiquement** vos personnalisations
- ✅ **Appliquer les mises à jour** sans conflits
- ✅ **Préserver vos configurations** entre les versions
- ✅ **Revenir en arrière** si nécessaire

---

## 🚀 Installation Initiale

### 1. Première Installation

```bash
# Cloner le projet
git clone https://github.com/your-username/blackwars52-frontend.git
cd blackwars52-frontend

# Installer les dépendances
npm install

# Copier et configurer les variables d'environnement
cp .env.example .env.local

# Initialiser la configuration personnalisée
npm run setup:initial
```

### 2. Configuration Personnalisée

Modifiez le fichier `config/customizations.json` avec vos paramètres :

```json
{
  "customizations": {
    "branding": {
      "serverName": "VotreServeur",
      "tagline": "Votre slogan personnalisé",
      "discordInvite": "https://discord.gg/votre-serveur"
    },
    "colors": {
      "primaryGold": "#D4AF37",
      "secondaryIceBlue": "#4CC9F0"
    },
    "serverInfo": {
      "version": "3.3.5a",
      "maxLevel": 80,
      "rates": {
        "xp": "x10",
        "gold": "x5"
      }
    }
  }
}
```

---

## 🔄 Système de Mise à Jour

### Scripts NPM Disponibles

```bash
# Sauvegarde manuelle des configurations
npm run backup:config

# Restauration manuelle des configurations
npm run restore:config

# Préparation mise à jour (sauvegarde + stash Git)
npm run update:prepare

# Application de la mise à jour
npm run update:apply

# Mise à jour complète automatique
npm run update:full

# Gestion des versions
npm run version:patch  # 1.0.0 → 1.0.1
npm run version:minor  # 1.0.0 → 1.1.0
npm run version:major  # 1.0.0 → 2.0.0
```

### Flux de Mise à Jour Automatique

```bash
# Option 1: Mise à jour complète en une commande
npm run update:full

# Option 2: Mise à jour étape par étape
npm run update:prepare  # Sauvegarde + préparation
git pull origin main    # Récupération des mises à jour
npm run update:apply    # Application + restauration
```

---

## 📁 Fichiers Sauvegardés Automatiquement

### Fichiers de Configuration
- `.env.local` - Variables d'environnement locales
- `.env.production` - Variables d'environnement production
- `config/customizations.json` - Configuration personnalisée
- `lib/env.ts` - Configuration environnement TypeScript
- `utils/constants.ts` - Constantes personnalisées
- `styles/globals.css` - Styles personnalisés

### Dossiers Personnalisés
- `assets/custom/` - Assets personnalisés
- `public/images/custom/` - Images personnalisées
- `config/custom/` - Configurations supplémentaires

### Exemple de Sauvegarde

```bash
npm run backup:config
```

**Sortie:**
```
🔄 Début de la sauvegarde des configurations...

📁 Sauvegarde des fichiers de configuration:
✅ Sauvegardé: .env.local
✅ Sauvegardé: config/customizations.json
✅ Sauvegardé: lib/env.ts
⚠️  Fichier non trouvé: .env.production

📁 Sauvegarde des dossiers personnalisés:
✅ Dossier sauvegardé: assets/custom
⚠️  Dossier non trouvé: public/images/custom

✅ Sauvegarde terminée dans: ./backups/backup-2024-01-15T10-30-00-000Z
📋 Fichiers sauvegardés: 3
📋 Dossiers sauvegardés: 1
```

---

## 🎯 Scénarios d'Usage

### Scénario 1: Mise à Jour Simple (Recommandé)

```bash
# 1. Mise à jour automatique
npm run update:full

# 2. Redémarrer le serveur
npm run dev

# 3. Vérifier que tout fonctionne
```

### Scénario 2: Mise à Jour avec Personnalisations Importantes

```bash
# 1. Sauvegarde manuelle supplémentaire
npm run backup:config

# 2. Vérifier l'état Git
git status

# 3. Commit des changements si nécessaire
git add .
git commit -m "Personnalisations avant mise à jour"

# 4. Mise à jour
npm run update:full

# 5. Vérification et tests
npm run dev
```

### Scénario 3: Mise à Jour avec Conflits

```bash
# 1. Tentative de mise à jour
npm run update:full

# Si conflits détectés:
# 2. Résolution manuelle des conflits
# 3. Finalisation
git add .
git commit -m "Résolution conflits mise à jour"
npm install
npm run dev
```

---

## 🗂️ Structure des Sauvegardes

```
backups/
├── backup-2024-01-15T10-30-00-000Z/
│   ├── backup-manifest.json         # Métadonnées de sauvegarde
│   ├── .env.local                   # Variables d'environnement
│   ├── config/
│   │   └── customizations.json      # Configuration personnalisée
│   ├── lib/
│   │   └── env.ts                   # Config TypeScript
│   ├── assets/custom/               # Assets personnalisés
│   └── public/images/custom/        # Images personnalisées
└── backup-2024-01-10T14-15-30-000Z/
    └── ...
```

### Manifeste de Sauvegarde (backup-manifest.json)

```json
{
  "timestamp": "2024-01-15T10:30:00.000Z",
  "version": "1.2.0",
  "files": [
    ".env.local",
    "config/customizations.json",
    "lib/env.ts"
  ],
  "directories": [
    "assets/custom",
    "public/images/custom"
  ],
  "customizations": {
    "branding": {
      "serverName": "MonServeur",
      "tagline": "Mon slogan"
    }
  }
}
```

---

## 🔧 Personnalisation Avancée

### Variables d'Environnement Persistantes

Créez un fichier `.env.local` pour vos configurations :

```bash
# API Backend
REACT_APP_API_URL=https://api.monserveur.com/api
REACT_APP_BASE_URL=https://api.monserveur.com

# Branding
REACT_APP_SITE_NAME=MonServeur
REACT_APP_SITE_DESCRIPTION=Description personnalisée

# Intégrations
REACT_APP_GOOGLE_CLIENT_ID=votre-google-client-id
REACT_APP_DISCORD_CLIENT_ID=votre-discord-client-id

# Serveur de jeu
REACT_APP_WOW_SERVER_HOST=login.monserveur.com
REACT_APP_WOW_SERVER_VERSION=3.3.5a
```

### Styles Personnalisés

Modifiez `styles/globals.css` pour vos couleurs :

```css
:root {
  /* Vos couleurs personnalisées */
  --blackwars-gold: #FF6B35;           /* Orange au lieu d'or */
  --blackwars-ice-blue: #00D2FF;       /* Cyan au lieu du bleu */
  --blackwars-dark: #1A1A2E;           /* Violet foncé */
}
```

### Configuration Serveur Personnalisée

Modifiez `config/customizations.json` :

```json
{
  "customizations": {
    "serverInfo": {
      "version": "3.3.5a",
      "maxLevel": 85,
      "rates": {
        "xp": "x15",
        "gold": "x10",
        "drop": "x3"
      },
      "playerCap": 2000
    },
    "features": {
      "enableVoteRewards": true,
      "enableReferralSystem": false,
      "enableShop": true,
      "maintenanceMode": false
    }
  }
}
```

---

## 🚨 Résolution de Problèmes

### Problème : Conflits lors de la mise à jour

**Solution :**
```bash
# 1. Vérifier les fichiers en conflit
git status

# 2. Éditer manuellement les fichiers
# 3. Marquer comme résolu
git add fichier-resolu.tsx

# 4. Finaliser la mise à jour
git commit -m "Résolution conflits"
npm run update:apply
```

### Problème : Sauvegarde corrompue

**Solution :**
```bash
# 1. Lister les sauvegardes disponibles
npm run restore:config

# 2. Sélectionner une sauvegarde précédente
# 3. Ou restauration manuelle :
cp backups/backup-2024-01-10T14-15-30-000Z/.env.local .env.local
cp backups/backup-2024-01-10T14-15-30-000Z/config/customizations.json config/
```

### Problème : Perte de personnalisations

**Solution :**
```bash
# 1. Vérifier les sauvegardes
ls -la backups/

# 2. Restaurer la dernière sauvegarde
npm run restore:config

# 3. Ou revenir à un commit précédent
git log --oneline
git checkout COMMIT_HASH -- config/customizations.json
```

---

## 📅 Bonnes Pratiques

### Avant Chaque Mise à Jour

1. **Testez en local** avec `npm run dev`
2. **Committez vos changements** avec Git
3. **Sauvegardez manuellement** avec `npm run backup:config`
4. **Documentez vos personnalisations** importantes

### Après Chaque Mise à Jour

1. **Vérifiez les fonctionnalités** critiques
2. **Testez vos personnalisations** spécifiques
3. **Validez les intégrations** externes (API, OAuth)
4. **Documentez les nouveautés** utilisées

### Maintenance Régulière

```bash
# Tous les mois : nettoyage des sauvegardes
find backups/ -name "backup-*" -mtime +30 -exec rm -rf {} \;

# Tous les trimestres : mise à jour des dépendances
npm update
npm audit fix

# Annuellement : migration majeure si disponible
npm run version:major
```

---

## 🎉 Exemple Complet d'Usage

### Installation et Première Personnalisation

```bash
# 1. Installation
git clone https://github.com/your-username/blackwars52-frontend.git
cd blackwars52-frontend
npm install

# 2. Configuration initiale  
cp .env.example .env.local
# Éditer .env.local avec vos valeurs

# 3. Personnalisation
cp config/customizations.json config/customizations.json.backup
# Éditer config/customizations.json

# 4. Test local
npm run dev
```

### Mise à Jour après 3 Semaines

```bash
# 1. Sauvegarde actuelle
npm run backup:config

# 2. Vérification des mises à jour disponibles
git fetch origin
git log HEAD..origin/main --oneline

# 3. Mise à jour complète
npm run update:full

# 4. Test et validation
npm run dev
# Tester toutes les fonctionnalités personnalisées

# 5. Commit si modifications nécessaires
git add .
git commit -m "Post-update customizations"
```

---

**🎮 Avec ce système, vos mises à jour Blackwars52 seront fluides et sans perte de personnalisations ! ⚔️👑**