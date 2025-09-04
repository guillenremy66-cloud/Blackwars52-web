# 🔄 Guide de Mise à Jour - Blackwars52

## ⚡ **COMMANDES DISPONIBLES**

### **Mise à jour automatique (Recommandée)**
```bash
npm run update
```
**Cette commande :**
- ✅ Sauvegarde vos configurations
- ✅ Télécharge les mises à jour
- ✅ Restaure vos fichiers personnalisés  
- ✅ Met à jour les dépendances
- ✅ Vous guide pour redémarrer

### **Mise à jour manuelle**
```bash
git pull origin main
npm install
npm run start:all
```

### **Nettoyage final du projet**
```bash
npm run cleanup
```
**Supprime tous les fichiers redondants restants**

## 🎯 **PROCESSUS DE MISE À JOUR**

### **1. Avant la mise à jour**
```bash
# Vérifier l'état actuel
git status

# Voir les modifications disponibles
git fetch
git log HEAD..origin/main --oneline
```

### **2. Mise à jour**
```bash
# Commande simple
npm run update

# Ou étape par étape
git pull
npm install
npm run dev  # ou npm run start:all
```

### **3. Après la mise à jour**
- ✅ Vérifiez que le site fonctionne
- ✅ Testez vos fonctionnalités personnalisées
- ✅ Consultez les logs pour les erreurs éventuelles

## 🛡️ **SAUVEGARDES AUTOMATIQUES**

Le script `npm run update` sauvegarde automatiquement :
- `.env` et `.env.local`
- `config/customizations.json`
- Vos configurations personnalisées

## 🚨 **EN CAS DE PROBLÈME**

### **Erreur Git**
```bash
# Réinitialiser les changements locaux
git stash
git pull origin main
git stash pop  # Si vous voulez récupérer vos changements
```

### **Erreur NPM**
```bash
# Réinstallation propre
rm -rf node_modules package-lock.json
npm install
```

### **Retour en arrière**
```bash
# Voir l'historique
git log --oneline -10

# Revenir à un commit spécifique
git reset --hard COMMIT_HASH
```

## 📦 **COMMANDES FINALES**

```bash
# Installation complète (première fois)
npm run install:auto

# Développement
npm run dev

# Production
npm run build

# Mise à jour
npm run update

# Nettoyage
npm run cleanup
```

---

**🎮 Vos personnalisations sont préservées lors des mises à jour ! ⚔️👑**