# 🎮 Blackwars52 - Guidelines de Développement

## 🎨 Design System Blackwars52

### Palette de Couleurs
- **Or Blackwars** : `var(--blackwars-gold)` (#D4AF37) - Boutons primaires, accents premium
- **Bleu Glacial** : `var(--blackwars-ice-blue)` (#4CC9F0) - Éléments interactifs, secondaires
- **Noir Dominant** : `var(--blackwars-dark)` (#0B0B0F) - Arrière-plan principal
- **Carte Sombre** : `var(--blackwars-card-dark)` (#171B25) - Cartes et panels
- **Bordure Sombre** : `var(--blackwars-border-dark)` (#2A3441) - Bordures

### Typographie
- **Montserrat** : Utilisé pour tout le texte UI, paragraphes, boutons
- **Cinzel** : UNIQUEMENT pour "Wrath of the Lich King" (classe `.font-cinzel`)
- **Taille de base** : 14px (définie dans `--font-size`)

### Effets Visuels
- **Glow Gold** : `.glow-gold` pour textes premium
- **Glow Ice** : `.glow-ice` pour éléments interactifs
- **Glassmorphism** : `.glass-card` pour cartes avec effet de verre
- **Animations** : `.animate-float`, `.animate-drift`, `.animate-glow`

## 🏗️ Architecture & Structure

### Composants
- **Créer des composants modulaires** dans `/components/`
- **Sous-dossiers spécialisés** : `admin/`, `client/`, `ui/`
- **Import Shadcn** : `import { ComponentName } from "./components/ui/component-name"`
- **Un composant = un fichier** avec nom explicite

### Services & API
- **Services centralisés** dans `/services/` (authService, newsService, etc.)
- **Hooks personnalisés** dans `/hooks/` (useApi, useAuth)
- **Configuration API** dans `/lib/api.ts`
- **Types TypeScript** définis dans chaque service

### State Management
- **Context React** pour état global (`AppProvider`)
- **Hooks locaux** pour état composant
- **Services** pour logique métier
- **Pas de Redux** - architecture React native

## 🎯 Règles de Développement

### Général
- **Flexbox/Grid par défaut**, éviter `position: absolute`
- **Mobile-first** : responsive design obligatoire
- **TypeScript strict** : tous les types définis
- **Pas de `any`** sauf cas exceptionnels documentés

### React
- **Functional components** uniquement
- **Hooks** pour la logique
- **Props typées** avec interfaces TypeScript
- **Key props** obligatoires pour les listes
- **Lazy loading** pour optimisation

### CSS & Styling
- **Tailwind CSS v4** exclusivement
- **Classes personnalisées** dans `globals.css` si nécessaire
- **Pas de styles inline** sauf cas spécifiques
- **Variables CSS** pour couleurs Blackwars
- **Effets visuels** via classes utilitaires

### API & Backend
- **Axios** pour les appels HTTP
- **Intercepteurs** pour authentification
- **Error handling** systématique
- **Loading states** pour UX
- **Pagination** pour listes importantes

## 🎮 Spécificités Gaming

### Thème WotLK
- **Atmosphère sombre** avec éclairages dorés/glacials
- **Références Arthas/Icecrown** dans le design
- **Effets épiques** mais subtils (pas de surcharge)
- **Gaming UX** : feedback visuel, animations fluides

### Fonctionnalités Serveur
- **Warcoins** : monnaie virtuelle omniprésente
- **Statut serveur** : monitoring temps réel
- **Personnages WoW** : intégration des classes/races
- **Vote rewards** : système de récompenses
- **Bug tracker** : adaptation gaming (classes, sorts, etc.)

### Performance Gaming
- **Optimisations** pour utilisateurs gaming (SSD, config haute)
- **Animations fluides** : 60fps minimum
- **Temps de chargement** < 3s
- **Responsive** adapté aux grandes résolutions

## 📱 Responsive Design

### Breakpoints
- **Mobile** : < 768px
- **Tablet** : 768px - 1024px  
- **Desktop** : > 1024px
- **Large** : > 1440px (gaming setups)

### Approche
- **Mobile-first** : design mobile puis adaptation
- **Grille 12 colonnes** Tailwind
- **Navigation adaptative** : burger menu mobile
- **Cards responsives** : stack mobile, grid desktop

## 🔧 Configuration & Personnalisation

### Fichiers Modifiables
- `config/customizations.json` - Configuration serveur
- `config/version.json` - Informations de version
- `.env.local` - Variables d'environnement
- `styles/globals.css` - Styles personnalisés
- `utils/constants.ts` - Constantes métier

### Fichiers Protégés
- `/components/figma/` - Ne pas modifier
- `/components/ui/` - Composants Shadcn uniquement
- `/scripts/` - Scripts de versioning et mise à jour

### Personnalisation
- **Couleurs** : Variables CSS dans `:root`
- **Branding** : Configuration JSON centralisée
- **Contenu** : Textes via constantes
- **Fonctionnalités** : Feature flags dans config

## 🔄 Système de Versioning (Sans Git)

### Structure Recommandée
```
Web-blacwars52/
├── versions/
│   ├── V3/          # Version actuelle
│   ├── V4/          # Nouvelle version
│   └── V5/          # Version future
├── current/         # Dossier de travail
└── backups/         # Sauvegardes automatiques
```

### Scripts de Versioning
- `npm run version:list` - Lister versions disponibles
- `npm run version:install` - Installer nouvelle version
- `npm run version:current` - Version actuelle
- `npm run backup:config` - Sauvegarder personnalisations
- `npm run restore:config` - Restaurer personnalisations

### Bonnes Pratiques Versioning
- **Toujours sauvegarder** avant mise à jour
- **Tester localement** après installation
- **Conserver plusieurs versions** pour retour arrière
- **Documenter changements** dans version.json

## 🚨 Erreurs à Éviter

### CSS/Styling
- ❌ `font-size`, `font-weight`, `line-height` avec Tailwind (définis dans globals.css)
- ❌ Couleurs hardcodées (utiliser variables CSS)
- ❌ Styles inline complexes
- ❌ Position absolute sans justification

### React/TypeScript
- ❌ Props sans types
- ❌ State mutations directes
- ❌ Composants > 200 lignes
- ❌ Logique business dans composants UI

### API/Performance
- ❌ Appels API dans render
- ❌ Pas de loading states
- ❌ Images sans optimisation
- ❌ Pas de error boundaries

## ✅ Bonnes Pratiques

### Code Quality
- **ESLint/Prettier** configurés
- **Noms explicites** pour fonctions/variables
- **Commentaires** pour logique complexe
- **Refactoring** continu

### UX Gaming
- **Feedback visuel** instantané
- **Animations** cohérentes avec le thème
- **Accessibilité** navigation clavier
- **Performance** optimisée

### Architecture
- **Séparation concerns** : UI / Logique / Data
- **Composants réutilisables**
- **Services découplés**
- **Configuration centralisée**

---

**🎯 Ces guidelines garantissent un code cohérent et maintenable pour l'évolution future de Blackwars52 ! ⚔️**