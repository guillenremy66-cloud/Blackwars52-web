import { User, Users, Swords, Shield, Gamepad2, Eye, Heart, ShoppingCart } from "lucide-react";

interface ExclusiveFeature {
  id: number;
  title: string;
  description: string;
  icon: any;
  highlight?: string;
}

export function ExclusiveContentSection() {
  const exclusiveFeatures: ExclusiveFeature[] = [
    {
      id: 1,
      title: "Récupération de personnage",
      description: "Récupérez un à trois personnage lvl 80 en moins de 48h, en provenance de l'officiel ou d'un serveur privé",
      icon: User,
      highlight: "jusqu'au niveau 60"
    },
    {
      id: 2,
      title: "Parrainage",
      description: "Profitez d'un bonus d'expérience jusqu'au niveau 60 en renseignant le nom d'un parrain lors de votre inscription.",
      icon: Users,
      highlight: "bonus d'expérience"
    },
    {
      id: 3,
      title: "Saisons d'arène et spectateur d'arène",
      description: "Les saisons d'arène s'enchaînent sur le palier S8 d'une durée approximative de 6 mois et louer observer les matchs d'arène.",
      icon: Swords,
    },
    {
      id: 4,
      title: "Transmogrification",
      description: "Changez d'apparence avec l'équipement de votre choix à l'aide de monnaie de transmogrification.",
      icon: Shield,
    },
    {
      id: 5,
      title: "Crossfaction en champs de bataille",
      description: "Horde et Alliance peuvent combattre ensemble dans les champs de bataille et ce afin de faciliter le proc des bgs.",
      icon: Gamepad2,
    },
    {
      id: 6,
      title: "Client HD (textures de Legion)",
      description: "Jouez à Wrath of the Lich King sur un client HD avec les textures de la version Legion, 100% made in Blendi!",
      icon: Eye,
    },
    {
      id: 7,
      title: "Interfaction PvE",
      description: "Les guildes, raids et donjons peuvent être faits en interfaction pour s'organiser plus facilement le PvE.",
      icon: Heart,
    },
    {
      id: 8,
      title: "Hôtel des ventes Interfaction",
      description: "Trouvez tout ce que vous cherchez à l'hôtel des ventes, regroupant les objets de l'Alliance et de la Horde.",
      icon: ShoppingCart,
    }
  ];

  const HexagonIcon = ({ icon: IconComponent, className }: { icon: any, className?: string }) => (
    <div className={`relative ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-br from-blackwars-gold/20 to-blackwars-gold/5 transform rotate-45 rounded-lg"></div>
      <div className="relative w-14 h-14 bg-gradient-to-br from-blackwars-gold/30 via-blackwars-gold/20 to-blackwars-gold/10 border border-blackwars-gold/50 flex items-center justify-center" 
           style={{
             clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
           }}>
        <IconComponent className="w-7 h-7 text-blackwars-gold" />
      </div>
    </div>
  );

  return (
    <section id="exclusive-content" className="py-20 relative overflow-hidden">
      {/* Transition from previous section */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-blackwars-dark/30 to-transparent z-5"></div>
      
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://wow.zamimg.com/images/tools/dragonflight-talent-calc/blizzard/talentbg-paladin-protection.jpg)'
          }}
        ></div>
        {/* Multiple overlays for proper contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-blackwars-dark/80 via-blackwars-dark/85 to-blackwars-dark/80"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blackwars-gold/10 via-transparent to-blackwars-ice-blue/10"></div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 z-5 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(76, 201, 240, 0.3) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 mb-4">
            <Shield className="w-6 h-6 text-blackwars-ice-blue" />
            <span className="text-blackwars-ice-blue font-semibold tracking-wider uppercase text-sm">
              Exclusivités
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 glow-ice">
            Spécialités de la maison
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            Découvrez les fonctionnalités uniques et exclusives qui font de Blackwars52 une expérience de jeu incomparable.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {exclusiveFeatures.map((feature) => (
            <div 
              key={feature.id}
              className="group flex items-start space-x-6 glass-card p-6 rounded-lg hover:border-blackwars-ice-blue/50 transition-all duration-300 hover:bg-blackwars-card-dark/80 backdrop-blur-md"
            >
              {/* Hexagonal Icon */}
              <div className="flex-shrink-0 mt-1">
                <HexagonIcon icon={feature.icon} className="group-hover:scale-110 transition-transform duration-300" />
              </div>
              
              {/* Content */}
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-blackwars-ice-blue transition-colors duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-white/80 leading-relaxed">
                  {feature.highlight && (
                    <span className="text-blackwars-gold font-medium">
                      {feature.highlight.split(' ').map((word, index) => 
                        feature.description.toLowerCase().includes(word.toLowerCase()) ? (
                          <span key={index} className="text-blackwars-gold font-medium">{word} </span>
                        ) : null
                      )}
                    </span>
                  )}
                  {feature.description.split(' ').map((word, index) => 
                    feature.highlight?.toLowerCase().includes(word.toLowerCase()) ? (
                      <span key={index} className="text-blackwars-gold font-medium">{word} </span>
                    ) : (
                      <span key={index}>{word} </span>
                    )
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-6 glass-card px-8 py-4 rounded-lg backdrop-blur-md bg-blackwars-card-dark/90">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-blackwars-ice-blue" />
              <span className="text-white font-medium">100% Blizzlike</span>
            </div>
            <div className="w-px h-6 bg-white/20"></div>
            <div className="flex items-center space-x-2">
              <Eye className="w-5 h-5 text-blackwars-gold" />
              <span className="text-white font-medium">Client HD disponible</span>
            </div>
            <div className="w-px h-6 bg-white/20"></div>
            <div className="flex items-center space-x-2">
              <Heart className="w-5 h-5 text-red-400" />
              <span className="text-white font-medium">Communauté active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Transition to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-blackwars-card-dark/30 z-5"></div>
    </section>
  );
}