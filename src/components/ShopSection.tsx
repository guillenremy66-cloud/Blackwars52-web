import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Coins, Star, Crown, Zap, Shield } from "lucide-react";

interface ShopItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  rarity: "common" | "rare" | "epic" | "legendary";
  popular?: boolean;
  category: string;
  icon: any;
}

export function ShopSection() {
  const shopItems: ShopItem[] = [
    {
      id: 1,
      name: "Pack Aventurier",
      description: "Commencez votre quête avec ce pack comprenant équipements de base, monture et pièces d'or pour démarrer dans Norfendre.",
      price: 500,
      image: "https://images.unsplash.com/photo-1709550245550-50bd84a2879a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjcnlzdGFsJTIwbWFnaWMlMjBibHVlJTIwZ2xvd3xlbnwxfHx8fDE3NTU3MzAyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rarity: "common",
      popular: true,
      category: "Pack",
      icon: Shield
    },
    {
      id: 2,
      name: "Destrier de Givre",
      description: "Une monture légendaire venue des terres glacées de Norfendre. Ses sabots laissent une traînée de givre cristallin.",
      price: 2500,
      image: "https://images.unsplash.com/photo-1738697216337-962a74e45180?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwa25pZ2h0JTIwYXJtb3IlMjBpY2UlMjBjcm93bnxlbnwxfHx8fDE3NTU3MzAxOTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rarity: "legendary",
      category: "Monture",
      icon: Crown
    },
    {
      id: 3,
      name: "Coffre du Roi-liche",
      description: "Un coffre mystérieux forgé dans les profondeurs d'Icecrown. Contient des objets rares et des gemmes de pouvoir.",
      price: 1200,
      image: "https://images.unsplash.com/photo-1675521957627-b9c79ee3d4c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjYXN0bGUlMjBmcm96ZW4lMjBmb3J0cmVzcyUyMGVwaWN8ZW58MXx8fHwxNzU1NzMwMTk2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rarity: "epic",
      category: "Coffre",
      icon: Star
    },
    {
      id: 4,
      name: "Armure de Conquérant",
      description: "Set d'armure complet de niveau Tier 9 avec des statistiques optimisées pour les raids de niveau maximum.",
      price: 1800,
      image: "https://images.unsplash.com/photo-1737860637499-e2c75ac385f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcm96ZW4lMjBsYW5kc2NhcGUlMjB3aW50ZXIlMjBtb3VudGFpbiUyMGVwaWN8ZW58MXx8fHwxNzU1NzMwMjAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rarity: "rare",
      category: "Équipement",
      icon: Shield
    }
  ];

  const getRarityConfig = (rarity: string) => {
    switch (rarity) {
      case "legendary":
        return {
          color: "from-orange-500 to-yellow-500",
          textColor: "text-orange-400",
          borderColor: "border-orange-500/50",
          bgColor: "from-orange-500/10 to-yellow-500/10",
          glowColor: "shadow-orange-500/30"
        };
      case "epic":
        return {
          color: "from-purple-500 to-pink-500",
          textColor: "text-purple-400",
          borderColor: "border-purple-500/50",
          bgColor: "from-purple-500/10 to-pink-500/10",
          glowColor: "shadow-purple-500/30"
        };
      case "rare":
        return {
          color: "from-blue-500 to-cyan-500",
          textColor: "text-blue-400",
          borderColor: "border-blue-500/50",
          bgColor: "from-blue-500/10 to-cyan-500/10",
          glowColor: "shadow-blue-500/30"
        };
      default:
        return {
          color: "from-gray-500 to-gray-400",
          textColor: "text-gray-400",
          borderColor: "border-gray-500/50",
          bgColor: "from-gray-500/10 to-gray-400/10",
          glowColor: "shadow-gray-500/30"
        };
    }
  };

  return (
    <section id="shop" className="py-20 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(212, 175, 55, 0.3) 1px, transparent 0)',
          backgroundSize: '30px 30px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 mb-4">
            <Coins className="w-6 h-6 text-blackwars-gold" />
            <span className="text-blackwars-gold font-semibold tracking-wider uppercase text-sm">
              Boutique
            </span>
          </div>
          <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-white mb-4 glow-gold">
            Objets Épiques
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            Équipez-vous des meilleurs objets pour affronter les défis de Norfendre et dominer vos ennemis.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {shopItems.map((item) => {
            const rarityConfig = getRarityConfig(item.rarity);
            const IconComponent = item.icon;
            
            return (
              <Card 
                key={item.id} 
                className={`group relative glass-card hover:border-blackwars-gold/70 transition-all duration-500 overflow-hidden ${rarityConfig.borderColor}`}
              >
                {/* Rarity Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${rarityConfig.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                {/* Popular Badge */}
                {item.popular && (
                  <div className="absolute top-3 right-3 z-20">
                    <div className="bg-gradient-to-r from-blackwars-gold to-yellow-500 text-blackwars-dark px-2 py-1 rounded-full text-xs font-bold flex items-center">
                      <Star className="w-3 h-3 mr-1" />
                      Populaire
                    </div>
                  </div>
                )}
                
                <CardHeader className="p-0 relative">
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blackwars-dark/90 via-transparent to-transparent"></div>
                    
                    {/* Category Icon */}
                    <div className="absolute top-3 left-3">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${rarityConfig.bgColor} border ${rarityConfig.borderColor} flex items-center justify-center backdrop-blur-sm`}>
                        <IconComponent className={`w-5 h-5 ${rarityConfig.textColor}`} />
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="p-6 relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-xs font-bold uppercase tracking-wider ${rarityConfig.textColor}`}>
                      {item.category}
                    </span>
                    <div className={`px-2 py-1 rounded-full bg-gradient-to-r ${rarityConfig.color} text-xs font-bold text-white shadow-lg ${rarityConfig.glowColor}`}>
                      {item.rarity}
                    </div>
                  </div>
                  
                  <h3 className={`font-cinzel text-lg font-bold mb-3 group-hover:${rarityConfig.textColor} transition-colors duration-300 text-white`}>
                    {item.name}
                  </h3>
                  
                  <p className="text-white/70 text-sm mb-4 line-clamp-3 leading-relaxed">
                    {item.description}
                  </p>
                  
                  <div className="flex items-center justify-center">
                    <div className="flex items-center space-x-2 glass-card px-4 py-2 rounded-lg">
                      <Coins className="w-5 h-5 text-blackwars-gold" />
                      <span className="text-blackwars-gold font-bold text-lg">
                        {item.price.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </CardContent>
                
                <CardFooter className="p-6 pt-0 relative z-10">
                  <Button 
                    className="relative overflow-hidden bg-gradient-to-r from-blackwars-gold to-yellow-500 hover:from-yellow-500 hover:to-blackwars-gold text-blackwars-dark w-full font-bold transition-all duration-300 group/btn"
                  >
                    <span className="relative z-10 flex items-center justify-center">
                      <Zap className="w-4 h-4 mr-2" />
                      Acheter
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700"></div>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {/* Shop Info */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-6 glass-card px-8 py-4 rounded-lg">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-blackwars-ice-blue" />
              <span className="text-white font-medium">Achat sécurisé</span>
            </div>
            <div className="w-px h-6 bg-white/20"></div>
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-blackwars-gold" />
              <span className="text-white font-medium">Livraison instantanée</span>
            </div>
            <div className="w-px h-6 bg-white/20"></div>
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-yellow-500" />
              <span className="text-white font-medium">Support 24/7</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}