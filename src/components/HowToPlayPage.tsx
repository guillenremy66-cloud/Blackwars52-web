import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { ArrowLeft, ArrowRight, Crown, Download, Edit, Gamepad2 } from "lucide-react";
import blackwarsLogo from "figma:asset/5959ff490321cac2403c0b6eceaa57f7d54ce060.png";

interface HowToPlayPageProps {
  onBackClick?: () => void;
  onCreateAccountClick?: () => void;
}

export function HowToPlayPage({ onBackClick, onCreateAccountClick }: HowToPlayPageProps) {
  const steps = [
    {
      id: 1,
      title: "Créer un compte",
      description: "Préparez-vous pour l'aventure et créez votre compte World of Warcraft pour vous connecter au jeu !",
      icon: Crown,
      action: "Créer maintenant",
      actionType: "create-account" as const,
      gradient: "from-blackwars-gold to-yellow-500",
      glowClass: "glow-gold-box",
      iconColor: "text-blackwars-gold",
      iconGlow: "glow-gold"
    },
    {
      id: 2,
      title: "Télécharger le jeu",
      description: "Installez le jeu original et authentique de la version 3.3.5 ou notre version HD avec le patch de textures Legion",
      icon: Download,
      action: "Télécharger",
      actionType: "download" as const,
      gradient: "from-blackwars-ice-blue to-cyan-400",
      glowClass: "glow-ice-box",
      iconColor: "text-blackwars-ice-blue",
      iconGlow: "glow-ice"
    },
    {
      id: 3,
      title: "Configurer le realmlist",
      description: "Changez le contenu du realmlist par :",
      detail: "set realmlist blackwars52.fr",
      icon: Edit,
      action: "Guide détaillé",
      actionType: "guide" as const,
      gradient: "from-purple-500 to-purple-700",
      glowClass: "glow-ice-box",
      iconColor: "text-purple-400",
      iconGlow: "glow-ice"
    },
    {
      id: 4,
      title: "Jouer !",
      description: "Lancez World of Warcraft et rejoignez la communauté de Blackwars52...",
      icon: Gamepad2,
      action: "Commencer l'aventure",
      actionType: "play" as const,
      gradient: "from-green-500 to-emerald-600",
      glowClass: "glow-gold-box",
      iconColor: "text-green-400",
      iconGlow: "glow-gold"
    }
  ];

  const handleStepAction = (actionType: string) => {
    switch (actionType) {
      case 'create-account':
        onCreateAccountClick?.();
        break;
      case 'download':
        // Logique de téléchargement
        console.log('Téléchargement du jeu...');
        break;
      case 'guide':
        // Ouvrir guide détaillé
        console.log('Ouvrir guide realmlist...');
        break;
      case 'play':
        // Logique pour lancer le jeu
        console.log('Lancer le jeu...');
        break;
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden pt-16 pb-20">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blackwars-dark via-blackwars-accent-dark to-blackwars-dark"></div>
      
      {/* Animated background elements */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-blackwars-ice-blue/5 rounded-full blur-xl animate-float"></div>
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-blackwars-gold/5 rounded-full blur-xl animate-float" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-blackwars-ice-blue/3 rounded-full blur-lg animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="relative z-10 container mx-auto px-4 lg:px-8 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <img 
              src={blackwarsLogo} 
              alt="Blackwars52" 
              className="h-20 w-auto object-contain"
            />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white glow-gold animate-glow mb-4">
            Comment Jouer
          </h1>
          <p className="text-xl text-blackwars-ice-blue glow-ice max-w-3xl mx-auto">
            Suivez ces 4 étapes simples pour rejoindre la communauté Blackwars52 et vivre l'aventure Wrath of the Lich King
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto relative">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card 
                key={step.id}
                className="glass-card border-blackwars-border-dark glow-ice-box relative group hover:scale-105 transition-all duration-300 animate-in fade-in-0 zoom-in-95"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Step number */}
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-blackwars-gold rounded-full flex items-center justify-center text-blackwars-dark font-bold z-10 glow-gold-box">
                  {step.id}
                </div>

                {/* Arrow connector (except last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 z-10">
                    <div className="relative">
                      <ArrowRight className="w-6 h-6 text-blackwars-ice-blue glow-ice animate-pulse" />
                      <div className="absolute inset-0 bg-blackwars-ice-blue/20 rounded-full blur-lg"></div>
                    </div>
                  </div>
                )}

                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-4">
                    <div className="relative">
                      <Icon className={`w-12 h-12 ${step.iconColor} ${step.iconGlow}`} />
                      <div className={`absolute inset-0 ${step.iconColor.replace('text-', 'bg-')}/20 rounded-full blur-lg`}></div>
                    </div>
                  </div>
                  <CardTitle className="text-xl text-white">
                    {step.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="text-center space-y-4">
                  <CardDescription className="text-gray-300 leading-relaxed">
                    {step.description}
                  </CardDescription>
                  
                  {step.detail && (
                    <div className="bg-blackwars-accent-dark rounded-lg p-3 border border-blackwars-border-dark">
                      <code className="text-blackwars-ice-blue text-sm font-mono glow-ice">
                        {step.detail}
                      </code>
                    </div>
                  )}

                  <Button
                    onClick={() => handleStepAction(step.actionType)}
                    className={`w-full bg-gradient-to-r ${step.gradient} text-white ${step.glowClass} transition-all duration-300 group relative overflow-hidden`}
                  >
                    <span className="relative z-10">{step.action}</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <Card className="glass-card border-blackwars-border-dark glow-ice-box max-w-4xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl text-blackwars-gold glow-gold">
                Besoin d'aide ?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-300">
                Notre communauté est là pour vous aider ! Rejoignez notre Discord pour obtenir de l'aide en temps réel.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  variant="outline"
                  className="border-blackwars-ice-blue text-blackwars-ice-blue hover:bg-blackwars-ice-blue hover:text-blackwars-dark transition-all duration-300"
                >
                  Rejoindre Discord
                </Button>
                <Button 
                  variant="outline"
                  className="border-blackwars-gold text-blackwars-gold hover:bg-blackwars-gold hover:text-blackwars-dark transition-all duration-300"
                >
                  Guide complet
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}