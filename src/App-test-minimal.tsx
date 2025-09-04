import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-blackwars-dark text-white p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold glow-gold mb-4">🚀 Blackwars52</h1>
          <p className="text-xl text-blackwars-ice-blue">Test de Fonctionnement React</p>
        </header>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="glass-card p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-blackwars-gold mb-4">✅ Diagnostic Système</h2>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                <span>React est chargé et fonctionne</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                <span>Tailwind CSS fonctionne</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                <span>Classes Blackwars52 disponibles</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                <span>Vite sert les fichiers correctement</span>
              </li>
            </ul>
          </div>
          
          <div className="glass-card p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-blackwars-ice-blue mb-4">🔧 Prochaines Étapes</h2>
            <ul className="space-y-2 text-sm">
              <li>1. Vérifier tous les imports du vrai App.tsx</li>
              <li>2. Importer les composants un par un</li>
              <li>3. Vérifier les logs de console (F12)</li>
              <li>4. Tester chaque composant individuellement</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 text-center">
          <div className="glass-card p-6 rounded-lg inline-block">
            <h3 className="text-xl font-bold mb-2">🎮 Serveur Status</h3>
            <p className="text-blackwars-ice-blue">
              Si vous voyez cette page, le problème vient des imports ou composants
            </p>
          </div>
        </div>
        
        <footer className="text-center mt-8 text-gray-400">
          <p>Blackwars52 - Test Minimal React - {new Date().toLocaleString()}</p>
        </footer>
      </div>
    </div>
  );
}

export default App;