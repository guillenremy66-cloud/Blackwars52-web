import { Card, CardContent } from "./ui/card";
import { Server, Users, Clock, Zap } from "lucide-react";

interface ServerStatusProps {
  authServerOnline?: boolean;
  worldServerOnline?: boolean;
  playersOnline?: number;
}

export function ServerStatus({ 
  authServerOnline = false, 
  worldServerOnline = false, 
  playersOnline = 0 
}: ServerStatusProps) {

  const statusCards = [
    {
      title: "Serveur",
      status: worldServerOnline ? "EN LIGNE" : "HORS LIGNE",
      subtitle: "Blackwars52",
      icon: Server,
      iconColor: worldServerOnline ? "text-green-400" : "text-red-400",
      iconBg: worldServerOnline ? "bg-green-400/20" : "bg-red-400/20",
      glowColor: worldServerOnline ? "bg-green-500/30" : "bg-red-500/30"
    },
    {
      title: "Joueurs",
      status: playersOnline.toString(),
      subtitle: "En ligne maintenant",
      icon: Users,
      iconColor: "text-blue-400",
      iconBg: "bg-blue-400/20",
      glowColor: "bg-blue-500/30"
    },
    {
      title: "Uptime",
      status: "0m",
      subtitle: "Temps de fonctionnement",
      icon: Clock,
      iconColor: "text-purple-400",
      iconBg: "bg-purple-400/20",
      glowColor: "bg-purple-500/30"
    },
    {
      title: "Latence",
      status: worldServerOnline ? "12ms" : "0ms",
      subtitle: "Ping moyen",
      icon: Zap,
      iconColor: "text-yellow-400",
      iconBg: "bg-yellow-400/20",
      glowColor: "bg-yellow-500/30"
    }
  ];

  return (
    <section className="py-12 relative">
      {/* Transition from previous section */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-blackwars-card-dark/30 to-transparent z-5"></div>
      
      {/* Background Image */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: 'url(https://wow.zamimg.com/images/tools/dragonflight-talent-calc/blizzard/talentbg-demon-hunter-havoc.jpg)'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-blackwars-dark/80 via-blackwars-dark/60 to-blackwars-dark/95"></div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 z-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(76, 201, 240, 0.3) 1px, transparent 0)',
          backgroundSize: '15px 15px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-20">
        <div className="text-center mb-10">
          <div className="inline-flex items-center space-x-2 mb-3">
            <Server className="w-5 h-5 text-blackwars-ice-blue" />
            <span className="text-blackwars-ice-blue font-semibold tracking-wider uppercase text-xs">
              État du Serveur
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 glow-gold">
            Serveurs de Blackwars52
          </h2>
          <p className="text-white/70 max-w-xl mx-auto text-sm">
            Surveillance en temps réel de nos serveurs pour vous garantir la meilleure expérience de jeu.
          </p>
        </div>
        
        {/* Status Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {statusCards.map((card, index) => {
            const IconComponent = card.icon;
            
            return (
              <Card 
                key={card.title} 
                className="group relative glass-card hover:border-white/20 transition-all duration-500 overflow-hidden"
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <CardContent className="p-5 relative z-10 text-center">
                  {/* Icon */}
                  <div className="flex justify-center mb-4">
                    <div className="relative">
                      <div className={`absolute inset-0 rounded-lg blur-sm ${card.glowColor}`}></div>
                      <div className={`relative w-12 h-12 rounded-lg flex items-center justify-center ${card.iconBg} border border-white/10`}>
                        <IconComponent className={`w-6 h-6 ${card.iconColor}`} />
                      </div>
                    </div>
                  </div>
                  
                  {/* Title */}
                  <h3 className="font-bold text-white text-lg mb-2">
                    {card.title}
                  </h3>
                  
                  {/* Status/Value */}
                  <div className="mb-2">
                    <div className="text-xl font-bold text-white mb-1">
                      {card.status}
                    </div>
                  </div>
                  
                  {/* Subtitle */}
                  <p className="text-gray-400 text-sm">
                    {card.subtitle}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Global Status */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center space-x-3 glass-card px-4 py-2 rounded-lg">
            <div className={`w-2 h-2 rounded-full animate-pulse ${worldServerOnline ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
            <span className="text-white font-medium text-sm">
              {worldServerOnline ? 'Serveur opérationnel' : 'Serveur en maintenance'}
            </span>
            <div className="text-blackwars-ice-blue text-xs">Dernière vérification: il y a 30s</div>
          </div>
        </div>
      </div>
    </section>
  );
}