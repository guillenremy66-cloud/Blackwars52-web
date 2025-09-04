# 🚨 GUIDE DE RÉSOLUTION - PAGE BLANCHE REACT

## ⚡ **SOLUTIONS RAPIDES**

### **1️⃣ Test Immédiat**
```bash
# Vérifier si React fonctionne
cp App-test-minimal.tsx App.tsx
# Rechargez https://blackwars52.fr
# Si ça marche = problème dans les composants
# Si ça ne marche pas = problème React/Vite
```

### **2️⃣ Diagnostic Automatique**
```bash
npm run diagnose:react
```

### **3️⃣ Test Progressif des Composants**
```bash
npm run test:components
./test-components.sh
```

---

## 🔍 **DIAGNOSTIC ÉTAPE PAR ÉTAPE**

### **Étape 1: Vérification Console**
1. Ouvrez F12 dans le navigateur
2. Allez dans l'onglet "Console"
3. Rechargez la page
4. **Cherchez les erreurs rouges** ❌

**Erreurs communes:**
- `Cannot resolve module` → Problème d'import
- `Unexpected token` → Erreur de syntaxe
- `undefined is not a function` → Export/import incorrect

### **Étape 2: Vérification Vite**
```bash
# Vérifier que Vite tourne
ps aux | grep vite

# Redémarrer Vite avec logs détaillés
cd /var/www/blackwars52/Web-Blackwars52/current
npm run dev -- --debug

# Nettoyer le cache
rm -rf node_modules/.vite
npm run dev
```

### **Étape 3: Test Minimal**
```bash
# Copier le test minimal
cp App-test-minimal.tsx App.tsx

# Si ça marche → problème dans les composants
# Si ça ne marche pas → problème React/Vite/Config
```

### **Étape 4: Test Progressif**
```bash
# Générer les fichiers de test
npm run test:components

# Tester manuellement
cp test-apps/App-test-step-01-Header.tsx App.tsx
# Vérifier → Si OK, continuer
cp test-apps/App-test-step-02-Footer.tsx App.tsx
# Jusqu'à trouver le composant problématique

# Ou test automatique
./test-components.sh
```

---

## 🛠️ **CORRECTIONS COURANTES**

### **Problème 1: Imports Cassés**
```typescript
// ❌ Import incorrect
import { Component } from "../components/Component"

// ✅ Import correct
import { Component } from "./components/Component"
```

### **Problème 2: Export Manquant**
```typescript
// ❌ Dans le composant
function Header() { return <div>Header</div> }

// ✅ Dans le composant
export function Header() { return <div>Header</div> }
// ou
export default function Header() { return <div>Header</div> }
```

### **Problème 3: Hook hors Contexte**
```typescript
// ❌ useAuth utilisé sans AuthProvider
function Component() {
  const { user } = useAuth(); // Erreur !
}

// ✅ useAuth dans AppProvider
function App() {
  return (
    <AppProvider>
      <Component />
    </AppProvider>
  );
}
```

### **Problème 4: Composant UI Manquant**
```bash
# Vérifier les composants Shadcn
ls components/ui/

# Composants requis:
# - sonner.tsx (pour Toaster)
# - card.tsx, button.tsx, etc.
```

---

## 🚨 **SOLUTIONS D'URGENCE**

### **Solution 1: App.tsx Minimal Fonctionnel**
```typescript
import React from 'react';
import { AppProvider } from './contexts/AppProvider';

function AppContent() {
  return (
    <div className="min-h-screen bg-blackwars-dark text-white p-8">
      <h1 className="text-4xl font-bold glow-gold">🚀 Blackwars52</h1>
      <p className="text-blackwars-ice-blue mt-4">Serveur en cours de restauration...</p>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
```

### **Solution 2: Restauration Complète**
```bash
# Sauvegarde
cp App.tsx App-broken.tsx

# Retour au test minimal
cp App-test-minimal.tsx App.tsx

# Réinstallation propre
rm -rf node_modules
npm install
npm run dev
```

### **Solution 3: Bypass Temporaire**
```bash
# Créer une page d'urgence simple
echo '<!DOCTYPE html>
<html>
<head><title>Blackwars52 - Maintenance</title></head>
<body style="background:#0B0B0F;color:white;text-align:center;padding:50px;">
<h1 style="color:#D4AF37;">🚀 Blackwars52</h1>
<p>Serveur en maintenance - Retour imminent</p>
</body>
</html>' > maintenance.html

# Nginx temporaire vers cette page
# (en attendant la réparation React)
```

---

## 📋 **CHECKLIST DE RÉSOLUTION**

### **Phase 1: Identification**
- [ ] Console navigateur vérifiée (F12)
- [ ] Logs Vite vérifiés (`npm run dev`)
- [ ] Test minimal effectué
- [ ] Diagnostic automatique lancé

### **Phase 2: Test Composants**
- [ ] Fichiers de test générés
- [ ] Test progressif des composants
- [ ] Composant problématique identifié
- [ ] Erreur spécifique trouvée

### **Phase 3: Correction**
- [ ] Import corrigé OU composant réparé
- [ ] Test de fonctionnement
- [ ] Vérification complète du site
- [ ] Restauration backup si échec

### **Phase 4: Validation**
- [ ] Site accessible
- [ ] Navigation fonctionnelle
- [ ] Console sans erreur
- [ ] Performance OK

---

## 🆘 **EN CAS D'ÉCHEC**

Si rien ne fonctionne:

```bash
# 1. Mode maintenance temporaire
cp maintenance.html index.html

# 2. Analyse complète du système
npm run diagnose:react > diagnostic.log

# 3. Contact support avec:
# - diagnostic.log
# - Console F12 (screenshot)
# - Logs Vite
# - Configuration serveur
```

---

## 📞 **SUPPORT TECHNIQUE**

### **Logs à fournir:**
1. `npm run diagnose:react`
2. Console navigateur (F12)
3. `npm run dev` output
4. `/var/log/nginx/blackwars52_error.log`

### **Tests à effectuer:**
1. Test minimal: `cp App-test-minimal.tsx App.tsx`
2. Test progressif: `npm run test:components`
3. Cache clearing: `rm -rf node_modules/.vite`

**🎯 Objectif: Identifier précisément quel composant cause la page blanche**