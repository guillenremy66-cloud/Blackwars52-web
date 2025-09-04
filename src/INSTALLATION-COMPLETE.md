# 🚀 INSTALLATION AUTOMATIQUE COMPLÈTE - BLACKWARS52

## ✅ **Installation Ultra-Rapide (Recommandée)**

### **1. Prérequis**
Assurez-vous d'avoir installé :
- **Node.js 18+** 
- **PHP 8.1+**
- **Composer**
- **MySQL 8.0+** (démarré et accessible)

### **2. Configuration**
```bash
# Copiez le fichier de configuration
cp blackwars52-example.conf blackwars52.conf

# Modifiez vos paramètres (optionnel)
nano blackwars52.conf
```

**Important :** Si votre MySQL root a un mot de passe, ajoutez :
```bash
DB_ROOT_PASSWORD=votre_mot_de_passe_root
```

### **3. Installation Automatique**
```bash
# Une seule commande pour tout installer !
npm run install:auto
```

## 🎯 **Ce que fait le script automatiquement :**

### **Frontend :**
✅ Installe toutes les dépendances NPM  
✅ Configure l'environnement React  
✅ Connecte l'API backend  

### **Backend Laravel :**
✅ Crée un projet Laravel complet  
✅ Installe tous les packages gaming (Sanctum, Socialite, etc.)  
✅ Génère tous les modèles (User, Warcoin, Character, etc.)  
✅ Crée toutes les migrations de base de données  
✅ Configure tous les contrôleurs API  
✅ Met en place les routes protégées  
✅ Configure l'authentification OAuth  

### **Base de données :**
✅ **Crée automatiquement la base de données MySQL**  
✅ **Crée l'utilisateur et les permissions**  
✅ **Exécute toutes les migrations**  
✅ **Génère le compte admin de test**  

### **Prêt à l'emploi :**
✅ Compte admin : `admin@blackwars52.com` / `AdminPass123!`  
✅ Tous les boutons fonctionnels avec la vraie API  
✅ Authentification Google/Discord configurée  
✅ Panels admin et client opérationnels  

## 🔧 **Si l'installation automatique échoue :**

### **Problème MySQL :**
Si la création automatique de la DB échoue :
```bash
# Exécutez manuellement le script SQL généré
mysql -u root -p < database/setup.sql

# Puis exécutez les migrations Laravel
cd backend
php artisan migrate:fresh --seed
```

### **Problème permissions :**
```bash
# Linux/Mac
sudo chmod +x scripts/ultra-installer-fixed.js

# Windows (PowerShell en admin)
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## 🚀 **Démarrage des serveurs :**

### **Frontend (React) :**
```bash
npm run dev
# -> http://localhost:3000
```

### **Backend (Laravel) :**
```bash
cd backend
php artisan serve --port=8000
# -> http://localhost:8000/api
```

## 👑 **Compte Admin de Test :**
- **Email :** `admin@blackwars52.com`
- **Mot de passe :** `AdminPass123!`
- **Le bouton "Admin" apparaît uniquement après connexion admin**

## 🎮 **Fonctionnalités Prêtes :**

### **Pour tous les utilisateurs :**
- ✅ Inscription/Connexion (email + Google/Discord)
- ✅ Consulter les actualités
- ✅ Voir le statut serveur
- ✅ Guide de jeu

### **Pour les utilisateurs connectés :**
- ✅ Panel client complet
- ✅ Gestion des personnages
- ✅ Système Warcoin
- ✅ Boutique
- ✅ Bug tracker
- ✅ Votes et parrainages

### **Pour les administrateurs :**
- ✅ Panel admin complet
- ✅ Gestion des utilisateurs
- ✅ Gestion des actualités
- ✅ Gestion de la boutique
- ✅ Statistiques serveur
- ✅ Gestion des bugs

## 🛡️ **Sécurité intégrée :**
- ✅ Protection des routes par middleware
- ✅ Authentification JWT avec Laravel Sanctum
- ✅ Validation des données côté API
- ✅ Protection CSRF et XSS
- ✅ Permissions utilisateur/admin

## 📁 **Structure créée :**
```
votre-projet/
├── frontend/ (React + Tailwind)
├── backend/ (Laravel + API complète)
├── database/ (Scripts SQL)
└── config/ (Configurations)
```

## ⚡ **Résultat final :**
Un serveur WoW **100% fonctionnel** avec interface web moderne, API complète, et système d'authentification prêt pour la production !

---

**🎯 En cas de problème :** L'installateur génère des logs détaillés et des scripts de fallback pour résoudre automatiquement les erreurs courantes.