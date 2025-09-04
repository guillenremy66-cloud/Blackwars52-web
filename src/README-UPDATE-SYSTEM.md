# 🔄 Système de Mise à Jour Automatisée - Blackwars52

## 🎯 Objectif

Ce système permet de **mettre à jour l'application sans perdre vos personnalisations**. Idéal pour :
- ✅ Installer la version actuelle
- ✅ Faire des modifications dans 3 semaines  
- ✅ Réinstaller/mettre à jour sans tout reconfigurer

---

## 🚀 Installation Initiale (Première fois)

### 1. Clone et Setup
```bash
# Cloner le projet
git clone https://github.com/your-username/blackwars52-frontend.git
cd blackwars52-frontend

# Installation interactive
npm install
npm run setup:initial
```

### 2. Configuration Interactive

Le script `setup:initial` vous guide à travers :

```
🚀 Initialisation du projet Blackwars52
═══════════════════════════════════════════════════════════════

🎨 Configuration du branding
────────────────────────────────────────
Nom du serveur (Blackwars52): MonServeur
Slogan/Tagline (L'aventure épique vous attend): Mon slogan épique
Lien Discord (https://discord.gg/blackwars52): https://discord.gg/mon-serveur

⚙️ Configuration du serveur  
────────────────────────────────────────
Version WoW (3.3.5a): 3.3.5a
Niveau maximum (80): 80
Limite de joueurs (5000): 2000
Taux XP (x5): x10
Taux Gold (x3): x5
Taux Drop (x2): x3

🔧 Configuration des fonctionnalités
────────────────────────────────────────
Activer Vote Rewards? (y/n) (y): y
Activer Referral System? (y/n) (y): n
Activer Bug Tracker? (y/n) (y): y
Activer Shop? (y/n) (y): y
Activer Warcoins? (y/n) (y): y

🌐 Configuration de l'environnement
────────────────────────────────────────
URL de l'API backend (http://localhost:8000/api): https://api.monserveur.com/api
URL de base backend (http://localhost:8000): https://api.monserveur.com
Host du serveur WoW (login.blackwars52.com): login.monserveur.com
```

### 3. Résultat

```
🎉 Configuration terminée !
══════════════════════════════════════════════════════
📝 Serveur: MonServeur  
🏷️  Slogan: Mon slogan épique
⚙️  Version WoW: 3.3.5a
📈 Taux XP: x10
👥 Limite joueurs: 2000
🔧 Fonctionnalités: VoteRewards, BugTracker, Shop, Warcoins

📋 Prochaines étapes:
   1. npm run dev           # Lancer le serveur
   2. Configurer OAuth      # Dans .env.local  
   3. Personnaliser styles  # Dans styles/globals.css
```

---

## 🔄 Mise à Jour (Dans 3 semaines)

### Méthode Simple (Recommandée)
```bash
# Une seule commande pour tout faire
npm run update:full
```

### Méthode Étape par Étape
```bash
# 1. Vérifier les mises à jour disponibles
npm run update:check

# 2. Sauvegarder + Préparer
npm run update:prepare

# 3. Appliquer les mises à jour
npm run update:apply

# 4. Redémarrer
npm run dev
```

---

## 📁 Ce qui est Sauvegardé Automatiquement

### Fichiers Critiques
- `.env.local` - Variables d'environnement
- `config/customizations.json` - Configuration serveur
- `lib/env.ts` - Config TypeScript
- `utils/constants.ts` - Constantes personnalisées  
- `styles/globals.css` - Styles modifiés

### Dossiers Personnalisés
- `assets/custom/` - Vos assets
- `public/images/custom/` - Vos images
- `config/custom/` - Configs supplémentaires

### Exemple de Structure
```
backups/
├── backup-2024-01-15T10-30-00-000Z/
│   ├── backup-manifest.json         # Métadonnées
│   ├── .env.local                   # Vos variables
│   ├── config/customizations.json   # Votre config
│   ├── assets/custom/               # Vos assets
│   └── public/images/custom/        # Vos images
└── backup-2024-01-10T14-15-30-000Z/ # Sauvegarde précédente
```

---

## 🎨 Personnalisations Préservées

### Configuration Serveur (`config/customizations.json`)
```json
{
  "customizations": {
    "branding": {
      "serverName": "MonServeur",
      "tagline": "Mon slogan épique"
    },
    "serverInfo": {
      "rates": {
        "xp": "x10",
        "gold": "x5"  
      }
    },
    "features": {
      "enableShop": true,
      "enableVoteRewards": false
    }
  }
}
```

### Variables d'Environnement (`.env.local`)
```bash
REACT_APP_SITE_NAME=MonServeur
REACT_APP_API_URL=https://api.monserveur.com/api
REACT_APP_WOW_SERVER_HOST=login.monserveur.com
REACT_APP_GOOGLE_CLIENT_ID=votre-client-id
```

### Styles Personnalisés (`styles/globals.css`)
```css
:root {
  --blackwars-gold: #FF6B35;      /* Votre orange */
  --blackwars-ice-blue: #00D2FF;  /* Votre cyan */
}
```

---

## 🛠️ Scripts Disponibles

### Configuration
```bash
npm run setup:initial    # Configuration initiale interactive
```

### Sauvegarde/Restauration  
```bash
npm run backup:config    # Sauvegarde manuelle
npm run restore:config   # Restauration interactive
```

### Mise à Jour
```bash
npm run update:check     # Vérifier les mises à jour (simulation)
npm run update:full      # Mise à jour complète automatique
npm run update:prepare   # Préparation (sauvegarde + stash git)
npm run update:apply     # Application des mises à jour
npm run update:post      # Commandes post-mise à jour
```

### Maintenance
```bash
npm run clean:backups    # Nettoyer les anciennes sauvegardes
npm run version:patch    # Version 1.0.0 → 1.0.1
npm run version:minor    # Version 1.0.0 → 1.1.0
```

---

## 🔍 Exemple Concret d'Usage

### Aujourd'hui - Installation
```bash
git clone https://github.com/your-username/blackwars52-frontend.git
cd blackwars52-frontend
npm install
npm run setup:initial

# Configuration interactive :
# - Nom serveur : "EpicWoW"  
# - Taux XP : x15
# - Activer boutique : oui
# - URL API : https://api.epicwow.com/api

npm run dev  # Test local ✅
```

### Dans 3 semaines - Mise à jour
```bash
cd blackwars52-frontend

# Vérifier les nouveautés disponibles
npm run update:check
# Sortie : "🔄 Mise à jour disponible: a1b2c3d → e4f5g6h"

# Mise à jour automatique
npm run update:full
# Sortie :
# "💾 Sauvegarde des configurations..."
# "✅ Sauvegardé: config/customizations.json" 
# "🔄 Application des mises à jour..."
# "✅ Restauré: config/customizations.json"
# "🎉 Mise à jour terminée !"

npm run dev  # Vos personnalisations sont intactes ✅
```

### Résultat
- ✅ **Nouvelles fonctionnalités** appliquées
- ✅ **Vos personnalisations** préservées  
- ✅ **Configuration serveur** intacte
- ✅ **Variables d'environnement** conservées
- ✅ **Styles personnalisés** maintenus

---

## 🚨 Résolution de Problèmes

### Conflits lors de la mise à jour
```bash
# Si des conflits apparaissent
git status  # Voir les fichiers en conflit
# Éditer manuellement les fichiers
git add .
git commit -m "Résolution conflits"
npm run update:post
```

### Restaurer une sauvegarde spécifique
```bash
npm run restore:config
# Choisir dans la liste :
# 1. backup-2024-01-15T10-30-00-000Z (15/01/2024 10:30) - v1.2.0
# 2. backup-2024-01-10T14-15-30-000Z (10/01/2024 14:15) - v1.1.0
```

### Revenir en arrière complètement
```bash
git log --oneline  # Voir l'historique
git reset --hard COMMIT_HASH  # Revenir à un commit
npm run restore:config  # Restaurer la config correspondante
```

---

## 💡 Conseils Avancés

### Avant chaque personnalisation importante
```bash
npm run backup:config  # Sauvegarde manuelle
git add .
git commit -m "Personnalisations serveur X"
```

### Test des mises à jour
```bash
npm run update:check  # Voir ce qui va changer
git log HEAD..origin/main --oneline  # Détails des commits
```

### Nettoyage régulier
```bash
npm run clean:backups  # Supprimer les sauvegardes > 30 jours
```

---

**🎉 Avec ce système, vous pouvez modifier Blackwars52 autant que vous voulez et faire les mises à jour en toute sécurité ! 🎮⚔️👑**