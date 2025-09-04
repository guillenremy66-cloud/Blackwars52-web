# ⚡ DÉMARRAGE RAPIDE - BLACKWARS52

🌐 **Repository :** https://github.com/guillenremy66-cloud/Blackwars52-web

## 🚀 **INSTALLATION EN 3 MINUTES**

### **1. Récupération du Projet**
```bash
git clone https://github.com/guillenremy66-cloud/Blackwars52-web.git
cd Blackwars52-web
npm install
```

### **2. Installation Automatique**
```bash
# Copier la configuration (optionnel)
cp blackwars52-example.conf blackwars52.conf

# INSTALLATION COMPLÈTE EN UNE COMMANDE
npm run install:auto
```

### **3. Démarrage des Serveurs**
```bash
# DÉMARRAGE AUTOMATIQUE FRONTEND + BACKEND
npm run start:all
```

### **4. Accès au Site**
- **🌐 Site Web :** http://localhost:3000
- **🔧 API Backend :** http://localhost:8000/api
- **👑 Admin :** admin@blackwars52.com / AdminPass123!

---

## 🎯 **C'EST TOUT !**

En **3 commandes**, vous avez :
✅ **Serveur WoW complet** avec interface moderne  
✅ **Base de données** MySQL configurée  
✅ **API sécurisée** Laravel  
✅ **Authentification** JWT + OAuth  
✅ **Panel admin** fonctionnel  
✅ **Système Warcoin** opérationnel  
✅ **Boutique** intégrée  
✅ **Sauvegardes** automatiques  

---

## 🔧 **Commandes Utiles**

```bash
# Vérifier l'installation
npm run check:install

# Démarrer séparément
npm run dev                    # Frontend uniquement
cd backend && php artisan serve --port=8000  # Backend uniquement

# Voir les logs
tail -f logs/installation.log
tail -f backend/storage/logs/laravel.log
```

---

## 🛠️ **En cas de Problème**

1. **Vérifiez les prérequis :**
   ```bash
   node --version    # >= 18
   php --version     # >= 8.1
   mysql --version   # >= 8.0
   ```

2. **Consultez les rapports :**
   - `INSTALLATION-REPORT.md` (succès)
   - `INSTALLATION-ERROR.md` (erreur)
   - `logs/installation.log` (détaillé)

3. **Réinstallation propre :**
   ```bash
   rm -rf backend node_modules
   npm run install:auto
   ```

---

## 👑 **Comptes de Test**

### **Administrateur :**
- Email: `admin@blackwars52.com`
- Mot de passe: `AdminPass123!`
- **⚠️ CHANGEZ CE MOT DE PASSE !**

### **Utilisateurs :**
- Inscription libre sur le site
- 100 Warcoins offerts à l'inscription
- OAuth Google/Discord (si configuré)

---

**🎮 Votre serveur World of Warcraft est maintenant opérationnel ! ⚔️👑**