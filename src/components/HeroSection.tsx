import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ChevronDown, Play, Users } from "lucide-react";
import blackwarsLogo from "figma:asset/5959ff490321cac2403c0b6eceaa57f7d54ce060.png";

interface HeroSectionProps {
  onPlayClick?: () => void;
}

export function HeroSection({ onPlayClick }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden select-none">
      {/* Background Image with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://cdn12.idcgames.com/storage/image/1271/lich/default.jpg"
          alt="Wrath of the Lich King - Arthas"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/70 to-blackwars-dark"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blackwars-ice-blue/10 via-transparent to-blackwars-gold/10"></div>
      </div>

      {/* Floating Ice Crystals */}
      <div className="absolute inset-0 z-5">
        {/* Original floating elements */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blackwars-ice-blue rounded-full animate-float glow-ice-box"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-white rounded-full animate-pulse"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
        <div className="max-w-5xl mx-auto">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-blackwars-ice-blue/20 border border-blackwars-ice-blue/30 rounded-full text-blackwars-ice-blue text-sm font-medium tracking-wider glow-ice-box">
              SERVEUR PRIVÉ WOTLK
            </span>
          </div>

          <div className="flex justify-center mb-4">
            <div className="relative">
              {/* Pulse background effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blackwars-gold/20 via-blackwars-ice-blue/20 to-blackwars-gold/20 rounded-2xl blur-xl animate-pulse-background"></div>
              <div className="absolute inset-0 bg-blackwars-ice-blue/10 rounded-xl blur-lg animate-pulse-secondary"></div>
              
              <img 
                src={blackwarsLogo} 
                alt="Blackwars52" 
                className="relative z-10 h-20 md:h-32 lg:h-40 w-auto object-contain drop-shadow-2xl"
              />
            </div>
          </div>

          <h2 className="font-cinzel text-xl md:text-3xl lg:text-4xl text-transparent bg-gradient-to-r from-blackwars-ice-blue via-white to-blackwars-ice-blue bg-clip-text mb-6 glow-ice">
            Wrath of the Lich King
          </h2>

          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed select-text">
            Affrontez Arthas et son armée de morts-vivants dans
            la citadelle de la Couronne de glace. Rejoignez des
            milliers d'aventuriers dans l'extension la plus
            épique de World of Warcraft.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mb-10">
            <div className="flex items-center space-x-2 glass-card px-4 py-2 rounded-lg">
              <Users className="w-5 h-5 text-blackwars-ice-blue" />
              <span className="text-white font-semibold">
                2,547 joueurs
              </span>
            </div>
            <div className="flex items-center space-x-2 glass-card px-4 py-2 rounded-lg">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-white font-semibold">
                Serveurs Online
              </span>
            </div>
            <div className="flex items-center space-x-2 glass-card px-4 py-2 rounded-lg">
              <span className="text-blackwars-gold font-bold">
                3.3.5a
              </span>
              <span className="text-white font-semibold">
                Blizzlike
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button
              size="lg"
              onClick={onPlayClick}
              className="relative overflow-hidden bg-gradient-to-r from-blackwars-gold via-yellow-500 to-blackwars-gold hover:from-yellow-600 hover:to-blackwars-gold text-blackwars-dark font-bold px-8 py-4 text-lg glow-gold-box transition-all duration-300 group min-w-[200px]"
            >
              <span className="relative z-10 flex items-center">
                <Play className="w-5 h-5 mr-2" />
                Jouer maintenant
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="frost-border text-blackwars-ice-blue hover:bg-blackwars-ice-blue/10 hover:text-white font-bold px-8 py-4 text-lg glow-ice-box transition-all duration-300 min-w-[200px]"
            >
              <Users className="w-5 h-5 mr-2" />
              Rejoindre Discord
            </Button>
          </div>

          {/* Version Info */}
          <div className="mt-8 text-blackwars-ice-blue/80 text-sm">
            <p>
              Version 3.3.5a • Rates x1 • PvP • Raids 25HC
              disponibles
            </p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <div className="flex flex-col items-center text-white/60">
          <span className="text-sm mb-2">Découvrir</span>
          <ChevronDown className="w-6 h-6" />
        </div>
      </div>

      {/* Transition to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-blackwars-card-dark/30 z-5"></div>
    </section>
  );
}