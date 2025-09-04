# 📋 GUIDELINES DÉVELOPPEMENT - BLACKWARS52

## 🎮 **DESIGN SYSTEM WRATH OF THE LICH KING**

### **🎨 Palette de Couleurs**
```css
/* Couleurs principales */
--blackwars-gold: #D4AF37        /* Or mystique - accents premium */
--blackwars-ice-blue: #4CC9F0     /* Bleu glacial - éléments interactifs */
--blackwars-dark: #0B0B0F         /* Noir profond - arrière-plans */

/* Couleurs cartes et éléments */
--blackwars-card-dark: #171B25    /* Cartes sombres */
--blackwars-border-dark: #2A3441  /* Bordures subtiles */
--blackwars-accent-dark: #1E2936  /* Accents sombres */

/* Effets lumineux */
--blackwars-ice-glow: #87CEEB     /* Lueur glacée */
--blackwars-frost: #E6F3FF        /* Effet frost */
```

### **🎯 Usage des Couleurs**
- **Or (#D4AF37) :** Titres importants, boutons primaires, accents premium
- **Bleu glacial (#4CC9F0) :** Liens, boutons secondaires, éléments interactifs
- **Noir profond (#0B0B0F) :** Arrière-plans principaux
- **Cartes sombres (#171B25) :** Conteneurs de contenu avec effet glassmorphism

## 📝 **TYPOGRAPHIE**

### **Polices**
```css
/* Titre épique (seulement pour "Wrath of the Lich King") */
font-family: 'Cinzel', serif;

/* Tout le reste (corps, titres normaux, boutons) */
font-family: 'Montserrat', sans-serif;
```

### **Hiérarchie**
- **H1 :** Titres de pages principales (Montserrat, pas de taille Tailwind)
- **H2 :** Sections importantes (Montserrat)
- **H3 :** Sous-sections (Montserrat)
- **Body :** Contenu principal (Montserrat, taille base par défaut)
- **Épique :** "Wrath of the Lich King" uniquement (Cinzel)

## 🎨 **EFFETS VISUELS**

### **Glassmorphism**
```css
.glass-card {
  background: rgba(23, 27, 37, 0.8);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

### **Effets Glow**
```css
/* Glow doré pour les éléments premium */
.glow-gold {
  text-shadow: 
    0 0 5px rgba(212, 175, 55, 0.3),
    0 0 10px rgba(212, 175, 55, 0.2);
}

/* Glow glacé pour les effets WotLK */
.glow-ice {
  text-shadow: 
    0 0 5px rgba(76, 201, 240, 0.4),
    0 0 10px rgba(135, 206, 235, 0.3);
}
```

## ⚛️ **COMPOSANTS REACT**

### **Structure des Composants**
```typescript
// Composant type
interface ComponentProps {
  onAction?: () => void;
  className?: string;
}

export function Component({ onAction, className }: ComponentProps) {
  return (
    <div className={`glass-card ${className}`}>
      {/* Contenu */}
    </div>
  );
}
```

### **Hooks Personnalisés**
- **useAuth** : Authentification globale
- **useApi** : Appels API centralisés

### **Navigation**
- Navigation par état (`currentPage`)
- Pas de router externe, système interne

## 🎯 **GUIDELINES SPÉCIFIQUES**

### **Classes Tailwind Interdites**
**❌ NE JAMAIS UTILISER :**
- `text-*` pour les tailles (text-xl, text-2xl, etc.)
- `font-*` pour les poids (font-bold, font-medium, etc.)
- `leading-*` pour les hauteurs de ligne

**✅ À LA PLACE :** Laisser les styles par défaut du globals.css

### **Responsive Design**
- **Mobile-first** approche
- **Grille 12 colonnes** Tailwind
- **Breakpoints :** sm, md, lg, xl, 2xl

### **Animations**
```css
/* Animations disponibles */
.animate-glow      /* Pulsation lumineuse */
.animate-float     /* Flottement vertical */
.animate-drift     /* Dérive subtile */
```

## 🛡️ **SÉCURITÉ**

### **Authentification**
- JWT tokens avec Laravel Sanctum
- OAuth Google/Discord optionnel
- Middleware de permissions

### **Validation**
- Côté client : React Hook Form
- Côté serveur : Laravel Validation

### **XSS/CSRF Protection**
- Toujours échapper les données utilisateur
- Utiliser les composants sécurisés

## 🔧 **BONNES PRATIQUES**

### **Composants**
- Un composant par fichier
- Props TypeScript typées
- Gestion d'erreurs appropriée

### **États**
- Context API pour l'état global
- useState pour l'état local
- Éviter les états redondants

### **Performance**
- Lazy loading des images
- Composants purs quand possible
- Éviter les re-renders inutiles

### **Code**
- Noms de variables en français ou anglais (cohérent)
- Commentaires pour la logique complexe
- Fonctions pures quand possible

## 📱 **MOBILE OPTIMIZATION**

### **Touch Targets**
- Minimum 44px pour les boutons tactiles
- Espacement approprié entre éléments
- Swipe gestures pour les carousels

### **Typography Mobile**
- Tailles légèrement plus grandes sur mobile
- Contraste élevé
- Ligne de hauteur confortable

## 🎮 **GAMING UX**

### **Feedback Visuel**
- Hover states avec glow
- States de chargement avec animations
- Success/error avec couleurs appropriées

### **Navigation Gaming**
- Breadcrumbs épiques
- Transitions fluides
- Boutons avec style WoW

### **Contenus**
- Actualités avec preview
- Statut serveur en temps réel
- Progression visuelle (niveaux, warcoins)

## 🚀 **PERFORMANCE**

### **Images**
- Utiliser ImageWithFallback pour les nouvelles images
- Formats modernes (WebP quand possible)
- Lazy loading par défaut

### **Bundling**
- Code splitting par routes
- Tree shaking activé
- Compression en production

### **Caching**
- Cache API côté serveur
- LocalStorage pour préférences
- Service Worker pour offline

---

**🎮 Ces guidelines assurent une expérience World of Warcraft immersive et professionnelle ! ⚔️👑**