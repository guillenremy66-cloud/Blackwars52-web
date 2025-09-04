# 🎮 Blackwars52 - Installation et Versioning Sans Git

## 📁 Structure de Dossiers Recommandée

```
Web-blacwars52/
├── versions/                    # Toutes vos versions
│   ├── V1/                     # Version 1
│   ├── V2/                     # Version 2  
│   ├── V3/                     # Version 3 (actuelle)
│   │   ├── App.tsx
│   │   ├── components/
│   │   ├── package.json
│   │   └── ...
│   ├── V4/                     # Version 4 (future)
│   └── V5/                     # Version 5 (future)
├── current/                    # Dossier de travail actuel
│   ├── App.tsx
│   ├── components/
│   ├── config/
│   │   ├── customizations.json  # VOS personnalisations
│   │   └── version.json        # Version actuelle
│   ├── backups/                # Sauvegardes automatiques
│   └── ...
└── production/                 # Version déployée (optionnel)
```

---

## 🚀 Installation Première Fois

### 1. Créer la Structure
```bash
mkdir -p Web-blacwars52/versions/V3
mkdir -p Web-blacwars52/current
```

### 2. Copier Cette Version (V3)
```bash
# Copier tous les fichiers de cette version dans versions/V3/
cp -r [chemin-source-V3]/* Web-blacwars52/versions/V3/

# Copier dans le dossier de travail
cp -r Web-blacwars52/versions/V3/* Web-blacwars52/current/
```

### 3. Installation et Configuration
```bash
cd Web-blacwars52/current/
npm install
npm run setup:initial
```

Le script `setup:initial` vous demandera :
- Nom du serveur
- Taux XP/Gold
- URLs API
- Fonctionnalités à activer
- Configuration OAuth

### 4. Test Local
```bash
npm run dev
# Application disponible sur http://localhost:3000
```

---

## 🔄 Mise à Jour Future (V3 → V4)

### Quand vous recevez une nouvelle version :

### 1. Sauvegarder Automatiquement
```bash
cd Web-blacwars52/current/
npm run backup:config
```

### 2. Copier la Nouvelle Version
```bash
# Copier la nouvelle version dans versions/
cp -r [chemin-nouvelle-version]/* Web-blacwars52/versions/V4/
```

### 3. Installation Automatique
```bash
cd Web-blacwars52/current/
npm run version:install
```

Le script vous proposera :
```
📦 Version actuelle: V3

📋 Versions disponibles:
1. V4 - 15/01/2024
   Nouvelle version avec fonctionnalités X
2. V3 (ACTUELLE) - 01/01/2024
   Version complète Blackwars52

Choisissez une version (numéro): 1
```

### 4. Restauration Automatique
Le script :
- ✅ Sauvegarde vos configurations actuelles
- ✅ Copie la nouvelle version
- ✅ Restaure vos personnalisations
- ✅ Met à jour les dépendances

### 5. Test et Validation
```bash
npm run dev
# Vérifier que tout fonctionne avec vos personnalisations
```

---

## 🛠️ Scripts Disponibles

### Versioning
```bash
npm run version:list        # Lister toutes les versions
npm run version:current     # Afficher la version actuelle
npm run version:install     # Installer une version
npm run version:info        # Créer infos pour version actuelle
```

### Mise à Jour
```bash
npm run update:check        # Vérifier versions plus récentes
npm run update:full         # Mise à jour automatique complète
```

### Sauvegarde/Restauration
```bash
npm run backup:config       # Sauvegarder manuellement
npm run restore:config      # Restaurer une sauvegarde
```

---

## 🎨 Personnalisations Préservées

### Fichiers Sauvegardés Automatiquement
- `config/customizations.json` - Toute votre configuration serveur
- `.env.local` - Variables d'environnement
- `styles/globals.css` - Vos couleurs personnalisées
- `assets/custom/` - Vos images et assets
- `public/images/custom/` - Vos logos et images

### Exemple de Personnalisations Préservées
```json
// config/customizations.json
{
  "branding": {
    "serverName": "MonServeur",
    "tagline": "Mon slogan épique"
  },
  "serverInfo": {
    "rates": {
      "xp": "x15",
      "gold": "x10"
    }
  },
  "colors": {
    "primaryGold": "#FF6B35",    // Votre orange personnalisé
    "secondaryIceBlue": "#00D2FF" // Votre cyan personnalisé
  }
}
```

---

## 📋 Workflow Recommandé

### Développement Quotidien
```bash
cd Web-blacwars52/current/
npm run dev
# Développer dans current/
```

### Quand Nouvelle Version Arrive
```bash
# 1. Sauvegarder
npm run backup:config

# 2. Copier nouvelle version
cp -r [nouvelle-version]/* ../versions/V4/

# 3. Installer nouvelle version  
npm run version:install

# 4. Tester
npm run dev
```

### Si Problème avec Nouvelle Version
```bash
# Retourner à la version précédente
npm run version:install
# Choisir V3 dans la liste

# Ou restaurer sauvegarde
npm run restore:config
```

---

## 🎯 Avantages de Cette Méthode

### ✅ Avantages
- **Pas de Git requis** - Copie simple de dossiers
- **Personnalisations préservées** - Sauvegarde/restauration automatique
- **Versions multiples** - Garder toutes les versions
- **Retour arrière facile** - Changer de version en quelques clics
- **Gestion des configs** - System centralisé

### 🔧 Maintenance Simple
- **Sauvegardes automatiques** avant chaque mise à jour
- **Scripts intelligents** pour détecter les nouvelles versions
- **Restauration guidée** en cas de problème
- **Documentation intégrée** avec chaque version

---

## 📚 Exemples Concrets

### Scénario 1 : Première Installation
```bash
mkdir Web-blacwars52
cd Web-blacwars52
mkdir -p versions/V3 current

# Copier les fichiers V3
cp -r V3-source/* versions/V3/
cp -r versions/V3/* current/

cd current/
npm install
npm run setup:initial  # Configuration interactive
npm run dev            # Test local ✅
```

### Scénario 2 : Mise à Jour V3 → V4 (Dans 3 Semaines)
```bash
cd Web-blacwars52/current/

# Vous recevez une nouvelle version V4
cp -r V4-source/* ../versions/V4/

# Mise à jour automatique avec préservation
npm run version:install  # Choisir V4
npm run dev             # Vos personnalisations intactes ✅
```

### Scénario 3 : Problème avec V4, Retour à V3
```bash
npm run version:install  # Choisir V3
# Ou
npm run restore:config   # Restaurer sauvegarde V3
```

---

**🎉 Avec ce système, vous avez un versioning simple et efficace sans Git ! 🎮⚔️👑**