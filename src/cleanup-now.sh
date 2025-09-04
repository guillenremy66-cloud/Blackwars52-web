#!/bin/bash

echo "🧹 NETTOYAGE COMPLET BLACKWARS52"
echo "================================="

# Fichiers redondants à supprimer
FILES_TO_DELETE=(
    "README-INSTALL.md"
    "README-UPDATE-SYSTEM.md"
    "README-FINAL-STATUS.md"
    "README-NO-GIT.md"
    "VERSIONING-GUIDE.md"
    "Attributions.md"
    "CLEANUP.md"
    "INSTALLATION-COMPLETE.md"
    "PREMIERE-INSTALLATION.md"
    "BACKEND-INSTALL-GUIDE.md"
    "SETUP-GUIDE.md"
    "GUIDE-RESOLUTION-PAGE-BLANCHE.md"
    "App-test-minimal.tsx"
    "temp-files-to-delete.txt"
    "components/AuthPageUpdated.tsx"
    "components/ShopSection.tsx"
    ".env.example"
    "cleanup-now.sh"
)

# Scripts redondants à supprimer
SCRIPTS_TO_DELETE=(
    "scripts/ultra-installer.js"
    "scripts/auto-installer.js"
    "scripts/complete-installer.js"
    "scripts/install-complete.js"
    "scripts/diagnose-react-errors.js"
    "scripts/test-components-step-by-step.js"
    "scripts/backup-config.js"
    "scripts/restore-config.js"
    "scripts/update-manager.js"
    "scripts/version-manager.js"
    "scripts/init-project.js"
    "scripts/cleanup-project.js"
)

# Dossiers à supprimer
DIRS_TO_DELETE=(
    "docs"
    "guidelines"
    "test-apps"
)

deleted_count=0

echo ""
echo "📄 Suppression des fichiers redondants..."
for file in "${FILES_TO_DELETE[@]}"; do
    if [ -f "$file" ]; then
        rm "$file"
        echo "✅ Supprimé: $file"
        ((deleted_count++))
    fi
done

echo ""
echo "🔧 Suppression des scripts redondants..."
for script in "${SCRIPTS_TO_DELETE[@]}"; do
    if [ -f "$script" ]; then
        rm "$script"
        echo "✅ Supprimé: $script"
        ((deleted_count++))
    fi
done

echo ""
echo "📁 Suppression des dossiers redondants..."
for dir in "${DIRS_TO_DELETE[@]}"; do
    if [ -d "$dir" ]; then
        rm -rf "$dir"
        echo "✅ Supprimé: $dir/"
        ((deleted_count++))
    fi
done

echo ""
echo "🎉 Nettoyage terminé ! $deleted_count éléments supprimés"
echo ""
echo "📋 Structure finale simplifiée:"
echo "✅ README.md - Guide principal"
echo "✅ INSTALLATION-CMS-ULTIMATE.md - Guide installation complète"
echo "✅ INSTALLATION-SIMPLE.md - Installation rapide" 
echo "✅ QUICK-START.md - Démarrage immédiat"
echo "✅ Guidelines.md - Guidelines développement"
echo "✅ App.tsx - Application principale"
echo "✅ components/ - Composants React essentiels"
echo "✅ scripts/ - Scripts utiles uniquement"
echo "✅ services/ - Services API"