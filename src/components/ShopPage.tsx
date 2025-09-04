import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { 
  ArrowLeft, 
  Coins, 
  Star, 
  Crown, 
  Zap, 
  Shield, 
  User, 
  Users,
  Rabbit,
  Sword,
  ShoppingCart,
  Search,
  Package,
  Filter,
  CheckCircle
} from "lucide-react";

interface ShopPageProps {
  onBackClick: () => void;
}

interface ShopItem {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  rarity: "common" | "rare" | "epic" | "legendary";
  popular?: boolean;
  featured?: boolean;
  sale?: boolean;
  category: string;
  icon: any;
  inStock: boolean;
  benefits?: string[];
}

export function ShopPage({ onBackClick }: ShopPageProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [userWarcoins] = useState(12847);
  const [isPurchasing, setIsPurchasing] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState("featured");

  const shopItems: ShopItem[] = [
    {
      id: 1,
      name: "Pack Roi-Liche",
      description: "L'arsenal complet du conquérant de Norfendre. Shadowmourne, Invincible et les secrets de la Citadelle.",
      price: 8999,
      originalPrice: 12999,
      image: "https://images.unsplash.com/photo-1738697216337-962a74e45180?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwa25pZ2h0JTIwYXJtb3IlMjBpY2UlMjBjcm93bnxlbnwxfHx8fDE3NTU3MzAxOTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      rarity: "legendary",
      featured: true,
      sale: true,
      category: "pack",
      icon: Crown,
      inStock: true,
      benefits: ["Shadowmourne", "Monture Invincible", "Set T10.5", "Aura légendaire", "Statut VIP"]
    },
    {
      id: 2,
      name: "Invincible",
      description: "Le destrier spectral d'Arthas. Une monture qui transcende la mort elle-même.",
      price: 6500,
      image: "https://images.unsplash.com/photo-1709550245550-50bd84a2879a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjcnlzdGFsJTIwbWFnaWMlMjBibHVlJTIwZ2xvd3xlbnwxfHx8fDE3NTU3MzAyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      rarity: "legendary",
      featured: true,
      category: "mount",
      icon: Rabbit,
      inStock: true,
      benefits: ["Vitesse 310%", "Effets spectraux", "Animation unique"]
    },
    {
      id: 3,
      name: "Shadowmourne",
      description: "L'arme ultime, forgée dans l'essence même de la mort. Le pouvoir absolu entre vos mains.",
      price: 9999,
      image: "https://images.unsplash.com/photo-1675521957627-b9c79ee3d4c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjYXN0bGUlMjBmcm96ZW4lMjBmb3J0cmVzcyUyMGVwaWN8ZW58MXx8fHwxNTU3MzAx%3D%3D%3D&ixlib=rb-4.1.0&q=80&w=1080",
      rarity: "legendary",
      featured: true,
      category: "weapon",
      icon: Sword,
      inStock: true,
      benefits: ["DPS ultime", "Proc légendaire", "Prestige absolu"]
    },
    {
      id: 4,
      name: "Armure de Conquérant",
      description: "Le set Tier 10 héroïque complet. L'armure des champions de la Citadelle.",
      price: 4999,
      image: "https://images.unsplash.com/photo-1733070888252-72cf32a7b5b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYWdsZSUyMGdvbGQlMjBtYWplc3RpYyUyMGZhbnRhc3l8ZW58MXx8fHwxNzU1NzMwMjQzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      rarity: "epic",
      popular: true,
      category: "equipment",
      icon: Shield,
      inStock: true,
      benefits: ["Set T10 héroïque", "Stats parfaites", "Bonus de set"]
    },
    {
      id: 5,
      name: "Boost XP Suprême",
      description: "Expérience multipliée par 3 pendant 30 jours. Pour les conquérants pressés.",
      price: 1999,
      originalPrice: 2999,
      image: "https://images.unsplash.com/photo-1737860637499-e2c75ac385f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcm96ZW4lMjBsYW5kc2NhcGUlMjB3aW50ZXIlMjBtb3VudGFpbiUyMGVwaWN8ZW58MXx8fHwxNzU1NzMwMjAxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      rarity: "epic",
      sale: true,
      category: "boost",
      icon: Zap,
      inStock: true,
      benefits: ["XP x3 - 30 jours", "Tous personnages", "Cumule avec événements"]
    },
    {
      id: 6,
      name: "Changement de Faction",
      description: "Rejoignez l'autre camp. Alliance ou Horde, choisissez votre destin.",
      price: 2499,
      image: "https://images.unsplash.com/photo-1709550245550-50bd84a2879a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjcnlzdGFsJTIwbWFnaWMlMjBibHVlJTIwZ2xvd3xlbnwxfHx8fDE3NTU3MzAyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      rarity: "rare",
      category: "service",
      icon: Users,
      inStock: true,
      benefits: ["Alliance ↔ Horde", "Équipements adaptés", "Traitement immédiat"]
    },
    {
      id: 7,
      name: "Aura du Roi-Liche",
      description: "L'aura cosmétique ultime. Entourez-vous de la puissance glaciale d'Arthas.",
      price: 3999,
      image: "https://images.unsplash.com/photo-1675521957627-b9c79ee3d4c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjYXN0bGUlMjBmcm96ZW4lMjBmb3J0cmVzcyUyMGVwaWN8ZW58MXx8fHwxNzU1NzMwMTk2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      rarity: "legendary",
      category: "cosmetic",
      icon: Crown,
      inStock: true,
      benefits: ["Aura permanente", "Particules glaciales", "Prestige ultime"]
    },
    {
      id: 8,
      name: "Pack Aventurier",
      description: "Les essentiels pour débuter votre conquête de Norfendre avec panache.",
      price: 1499,
      image: "https://images.unsplash.com/photo-1738697216337-962a74e45180?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwa25pZ2h0JTIwYXJtb3IlMjBpY2UlMjBjcm93bnxlbnwxfHx8fDE3NTU3MzAxOTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      rarity: "rare",
      popular: true,
      category: "pack",
      icon: Package,
      inStock: true,
      benefits: ["Équipements T8", "Monture volante", "15,000 or"]
    },
    {
      id: 9,
      name: "Changement de Nom",
      description: "Forgez-vous une nouvelle identité dans les terres glacées de Norfendre.",
      price: 999,
      image: "https://images.unsplash.com/photo-1733070888252-72cf32a7b5b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYWdsZSUyMGdvbGQlMjBtYWplc3RpYyUyMGZhbnRhc3l8ZW58MXx8fHwxNzU1NzMwMjQzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      rarity: "common",
      category: "service",
      icon: User,
      inStock: true,
      benefits: ["Nom unique", "Traitement rapide", "Historique conservé"]
    }
  ];

  const categories = [
    { id: "all", name: "Tout", icon: ShoppingCart },
    { id: "pack", name: "Packs", icon: Package },
    { id: "mount", name: "Montures", icon: Rabbit },
    { id: "weapon", name: "Armes", icon: Sword },
    { id: "equipment", name: "Équipements", icon: Shield },
    { id: "service", name: "Services", icon: User },
    { id: "boost", name: "Boosts", icon: Zap },
    { id: "cosmetic", name: "Cosmétiques", icon: Star }
  ];

  const getRarityConfig = (rarity: string) => {
    switch (rarity) {
      case "legendary":
        return {
          border: "border-orange-500/30",
          glow: "shadow-lg shadow-orange-500/10",
          text: "text-orange-400",
          bg: "bg-gradient-to-br from-orange-500/5 to-yellow-500/5"
        };
      case "epic":
        return {
          border: "border-purple-500/30",
          glow: "shadow-lg shadow-purple-500/10",
          text: "text-purple-400",
          bg: "bg-gradient-to-br from-purple-500/5 to-pink-500/5"
        };
      case "rare":
        return {
          border: "border-blue-500/30",
          glow: "shadow-lg shadow-blue-500/10",
          text: "text-blue-400",
          bg: "bg-gradient-to-br from-blue-500/5 to-cyan-500/5"
        };
      default:
        return {
          border: "border-gray-500/30",
          glow: "shadow-lg shadow-gray-500/10",
          text: "text-gray-400",
          bg: "bg-gradient-to-br from-gray-500/5 to-gray-400/5"
        };
    }
  };

  const filteredItems = shopItems.filter(item => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedItems = [...filteredItems].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "name":
        return a.name.localeCompare(b.name);
      default:
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    }
  });

  const featuredItems = shopItems.filter(item => item.featured);

  const handlePurchase = async (item: ShopItem) => {
    if (userWarcoins < item.price || !item.inStock) return;
    
    setIsPurchasing(item.id);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log(`Achat de ${item.name} pour ${item.price} Warcoins`);
    
    setIsPurchasing(null);
  };

  return (
    <div className="min-h-screen bg-blackwars-dark">
      {/* Header épuré */}
      <div className="border-b border-blackwars-border-dark/50 mt-16">
        <div className="container mx-auto px-8 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <Button 
                variant="ghost" 
                onClick={onBackClick}
                className="text-white/60 hover:text-white p-2"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="font-cinzel text-3xl font-bold text-white">
                  Boutique
                </h1>
                <p className="text-white/50 text-sm mt-1">
                  Arsenal du conquérant
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="text-right">
                <div className="text-white/50 text-sm">Warcoins</div>
                <div className="flex items-center space-x-2">
                  <Coins className="w-5 h-5 text-blackwars-gold" />
                  <span className="font-bold text-xl text-blackwars-gold">
                    {userWarcoins.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-8 py-12">
        {/* Section Vedettes */}
        {featuredItems.length > 0 && (
          <section className="mb-16">
            <div className="mb-8">
              <h2 className="font-cinzel text-2xl font-bold text-white mb-2">
                Articles Légendaires
              </h2>
              <div className="w-24 h-px bg-blackwars-gold"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {featuredItems.slice(0, 3).map((item) => {
                const rarityConfig = getRarityConfig(item.rarity);
                const IconComponent = item.icon;
                
                return (
                  <Card 
                    key={item.id} 
                    className={`group relative bg-blackwars-card-dark/50 border-blackwars-border-dark/50 hover:border-blackwars-gold/30 transition-all duration-500 overflow-hidden ${rarityConfig.border} ${rarityConfig.glow}`}
                  >
                    {/* Badge Sale */}
                    {item.sale && (
                      <div className="absolute top-4 right-4 z-10">
                        <Badge className="bg-red-600/80 text-white border-0">
                          Promo
                        </Badge>
                      </div>
                    )}
                    
                    <div className="relative h-64 overflow-hidden">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-blackwars-dark via-transparent to-transparent" />
                      
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <div className={`w-8 h-8 rounded-full bg-blackwars-card-dark/80 border ${rarityConfig.border} flex items-center justify-center`}>
                              <IconComponent className={`w-4 h-4 ${rarityConfig.text}`} />
                            </div>
                            <span className={`text-sm font-medium ${rarityConfig.text} uppercase tracking-wide`}>
                              {item.rarity}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <CardContent className="p-6">
                      <h3 className="font-cinzel font-bold text-xl text-white mb-2 group-hover:text-blackwars-gold transition-colors">
                        {item.name}
                      </h3>
                      
                      <p className="text-white/70 text-sm leading-relaxed mb-4">
                        {item.description}
                      </p>
                      
                      {item.benefits && (
                        <div className="space-y-1 mb-6">
                          {item.benefits.slice(0, 3).map((benefit, index) => (
                            <div key={index} className="flex items-center space-x-2">
                              <div className="w-1 h-1 bg-blackwars-ice-blue rounded-full"></div>
                              <span className="text-white/60 text-xs">{benefit}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl font-bold text-blackwars-gold">
                            {item.price.toLocaleString()}
                          </span>
                          <Coins className="w-5 h-5 text-blackwars-gold" />
                          {item.originalPrice && (
                            <span className="text-white/40 line-through text-lg">
                              {item.originalPrice.toLocaleString()}
                            </span>
                          )}
                        </div>
                      </div>
                    </CardContent>
                    
                    <CardFooter className="p-6 pt-0">
                      <Button 
                        onClick={() => handlePurchase(item)}
                        disabled={userWarcoins < item.price || !item.inStock || isPurchasing === item.id}
                        className="w-full bg-blackwars-gold hover:bg-blackwars-gold/80 text-blackwars-dark font-semibold disabled:opacity-50 h-11"
                      >
                        {isPurchasing === item.id ? (
                          <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 border-2 border-blackwars-dark/30 border-t-blackwars-dark rounded-full animate-spin" />
                            <span>Acquisition...</span>
                          </div>
                        ) : userWarcoins < item.price ? (
                          "Warcoins insuffisants"
                        ) : (
                          "Acquérir"
                        )}
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </section>
        )}

        {/* Catalogue Principal */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-cinzel text-2xl font-bold text-white mb-2">
                Catalogue
              </h2>
              <div className="w-16 h-px bg-blackwars-ice-blue"></div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40 w-4 h-4" />
                <Input
                  placeholder="Rechercher..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-64 bg-blackwars-card-dark/50 border-blackwars-border-dark/50 text-white placeholder:text-white/40"
                />
              </div>
              
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48 bg-blackwars-card-dark/50 border-blackwars-border-dark/50 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Vedettes</SelectItem>
                  <SelectItem value="price-low">Prix croissant</SelectItem>
                  <SelectItem value="price-high">Prix décroissant</SelectItem>
                  <SelectItem value="name">Nom</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Catégories */}
          <div className="flex flex-wrap gap-4 mb-12">
            {categories.map((category) => {
              const IconComponent = category.icon;
              const isActive = activeCategory === category.id;
              
              return (
                <Button
                  key={category.id}
                  variant="ghost"
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center space-x-2 px-4 py-2 border transition-all ${
                    isActive 
                      ? "border-blackwars-gold/50 text-blackwars-gold bg-blackwars-gold/5" 
                      : "border-blackwars-border-dark/30 text-white/60 hover:text-white hover:border-blackwars-border-dark/50"
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                  <span>{category.name}</span>
                </Button>
              );
            })}
          </div>

          {/* Grille d'articles */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {sortedItems.map((item) => {
              const rarityConfig = getRarityConfig(item.rarity);
              const IconComponent = item.icon;
              
              return (
                <Card 
                  key={item.id} 
                  className={`group bg-blackwars-card-dark/30 border-blackwars-border-dark/30 hover:border-blackwars-border-dark/50 transition-all duration-300 overflow-hidden hover:-translate-y-1 ${rarityConfig.glow}`}
                >
                  {/* Badge Sale */}
                  {item.sale && (
                    <div className="absolute top-3 right-3 z-10">
                      <Badge className="bg-red-600/80 text-white text-xs border-0">
                        Promo
                      </Badge>
                    </div>
                  )}
                  
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blackwars-dark/80 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-3 left-3">
                      <div className={`flex items-center space-x-2 px-2 py-1 rounded bg-blackwars-card-dark/80 border ${rarityConfig.border}`}>
                        <IconComponent className={`w-3 h-3 ${rarityConfig.text}`} />
                        <span className={`text-xs ${rarityConfig.text} uppercase font-medium`}>
                          {item.rarity}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className="p-4">
                    <h3 className="font-cinzel font-semibold text-white mb-2 group-hover:text-blackwars-gold transition-colors">
                      {item.name}
                    </h3>
                    
                    <p className="text-white/60 text-sm leading-relaxed mb-4 line-clamp-2">
                      {item.description}
                    </p>
                    
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-bold text-blackwars-gold">
                        {item.price.toLocaleString()}
                      </span>
                      <Coins className="w-4 h-4 text-blackwars-gold" />
                      {item.originalPrice && (
                        <span className="text-white/40 line-through text-sm">
                          {item.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </CardContent>
                  
                  <CardFooter className="p-4 pt-0">
                    <Button 
                      onClick={() => handlePurchase(item)}
                      disabled={userWarcoins < item.price || !item.inStock || isPurchasing === item.id}
                      variant="outline"
                      className="w-full border-blackwars-gold/50 text-blackwars-gold hover:bg-blackwars-gold hover:text-blackwars-dark disabled:opacity-50"
                    >
                      {isPurchasing === item.id ? (
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />
                          <span>Achat...</span>
                        </div>
                      ) : userWarcoins < item.price ? (
                        "Warcoins insuffisants"
                      ) : (
                        "Acquérir"
                      )}
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>

          {/* Aucun résultat */}
          {sortedItems.length === 0 && (
            <div className="text-center py-16">
              <Search className="w-16 h-16 text-white/20 mx-auto mb-4" />
              <h3 className="font-cinzel text-xl text-white mb-2">
                Aucun article trouvé
              </h3>
              <p className="text-white/60 mb-6">
                Essayez de modifier vos critères de recherche
              </p>
              <Button 
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("all");
                }}
                variant="outline"
                className="border-blackwars-gold/50 text-blackwars-gold hover:bg-blackwars-gold hover:text-blackwars-dark"
              >
                Réinitialiser
              </Button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}