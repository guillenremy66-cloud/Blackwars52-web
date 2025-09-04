import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Separator } from "../ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { toast } from "sonner@2.0.3";
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  ShoppingCart, 
  Coins, 
  Crown, 
  Sword, 
  Shield, 
  Zap,
  Package,
  Star,
  History,
  Plus,
  Minus,
  X
} from "lucide-react";

interface ShopItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  icon: string;
  inStock: boolean;
  discount?: number;
}

interface CartItem extends ShopItem {
  quantity: number;
}

export function ClientShop() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Mock shop items
  const shopItems: ShopItem[] = [
    {
      id: 1,
      name: "Invincible",
      description: "La monture légendaire du Roi-Liche",
      price: 500,
      category: "mounts",
      rarity: "legendary",
      icon: "🐴",
      inStock: true
    },
    {
      id: 2,
      name: "Boost XP x2",
      description: "Double l'expérience gagnée pendant 24h",
      price: 200,
      category: "boosts",
      rarity: "epic",
      icon: "⚡",
      inStock: true,
      discount: 20
    },
    {
      id: 3,
      name: "Ashes of Al'ar",
      description: "Phénix légendaire de Kael'thas",
      price: 750,
      category: "mounts",
      rarity: "legendary",
      icon: "🔥",
      inStock: true
    },
    {
      id: 4,
      name: "Shadowmourne",
      description: "Hache légendaire à deux mains",
      price: 300,
      category: "weapons",
      rarity: "legendary",
      icon: "⚔️",
      inStock: false
    },
    {
      id: 5,
      name: "Transfert de royaume",
      description: "Transférez votre personnage vers un autre royaume",
      price: 150,
      category: "services",
      rarity: "rare",
      icon: "🌍",
      inStock: true
    }
  ];

  const categories = [
    { id: "all", name: "Toutes les catégories", icon: Package },
    { id: "mounts", name: "Montures", icon: Crown },
    { id: "weapons", name: "Armes", icon: Sword },
    { id: "armor", name: "Armures", icon: Shield },
    { id: "boosts", name: "Boosts", icon: Zap },
    { id: "services", name: "Services", icon: ShoppingBag }
  ];

  const purchaseHistory = [
    {
      id: 1,
      itemName: "Boost XP x2",
      price: 200,
      date: "2025-01-12",
      status: "delivered"
    },
    {
      id: 2,
      itemName: "Transfert de royaume",
      price: 150,
      date: "2025-01-10",
      status: "delivered"
    }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return 'text-orange-400 bg-orange-400/10 border-orange-400/30';
      case 'epic': return 'text-purple-400 bg-purple-400/10 border-purple-400/30';
      case 'rare': return 'text-blue-400 bg-blue-400/10 border-blue-400/30';
      case 'uncommon': return 'text-green-400 bg-green-400/10 border-green-400/30';
      case 'common': return 'text-gray-400 bg-gray-400/10 border-gray-400/30';
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/30';
    }
  };

  const getRarityText = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return 'Légendaire';
      case 'epic': return 'Épique';
      case 'rare': return 'Rare';
      case 'uncommon': return 'Peu commun';
      case 'common': return 'Commun';
      default: return rarity;
    }
  };

  const filteredItems = shopItems.filter(item => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (item: ShopItem) => {
    if (!item.inStock) return;
    
    setCart(prev => {
      const existingItem = prev.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prev.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    
    toast.success(`${item.name} ajouté au panier`);
  };

  const removeFromCart = (itemId: number) => {
    setCart(prev => prev.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    
    setCart(prev =>
      prev.map(item =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => {
      const price = item.discount ? item.price * (1 - item.discount / 100) : item.price;
      return total + (price * item.quantity);
    }, 0);
  };

  const handlePurchase = async () => {
    if (cart.length === 0) return;
    
    // Simulation d'achat
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast.success(`Achat effectué avec succès ! ${cart.length} article(s) acheté(s).`);
    setCart([]);
    setIsCartOpen(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in-0 duration-500">
      {/* Header */}
      <Card className="glass-card border-blackwars-border-dark glow-ice-box">
        <CardHeader>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blackwars-gold/20 rounded-xl border border-blackwars-gold/30">
                <ShoppingBag className="w-8 h-8 text-blackwars-gold glow-gold" />
              </div>
              <div>
                <CardTitle className="text-2xl text-white">
                  Boutique
                </CardTitle>
                <CardDescription className="text-blackwars-ice-blue">
                  Améliorez votre expérience de jeu avec nos items exclusifs
                </CardDescription>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={() => setIsHistoryOpen(true)}
                className="border-blackwars-border-dark text-blackwars-ice-blue hover:bg-blackwars-ice-blue hover:text-blackwars-dark"
              >
                <History className="w-4 h-4 mr-2" />
                Historique
              </Button>
              
              <Button
                onClick={() => setIsCartOpen(true)}
                className="bg-blackwars-gold hover:bg-blackwars-gold/90 text-blackwars-dark relative"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Panier
                {cart.length > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-blackwars-ice-blue text-blackwars-dark text-xs">
                    {cart.length}
                  </Badge>
                )}
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Categories */}
        <div className="space-y-6">
          <Card className="glass-card border-blackwars-border-dark">
            <CardHeader>
              <CardTitle className="text-lg text-white flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filtres
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Rechercher..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-blackwars-accent-dark border-blackwars-border-dark text-white"
                />
              </div>
              
              <div className="space-y-2">
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <Button
                      key={category.id}
                      variant="ghost"
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full justify-start ${
                        selectedCategory === category.id
                          ? 'bg-blackwars-gold/10 text-blackwars-gold border border-blackwars-gold/30'
                          : 'text-gray-300 hover:text-white hover:bg-blackwars-accent-dark'
                      }`}
                    >
                      <Icon className="w-4 h-4 mr-3" />
                      {category.name}
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Shop Items */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <Card
                key={item.id}
                className={`glass-card border-blackwars-border-dark glow-ice-box hover:scale-105 transition-all duration-300 animate-in fade-in-0 zoom-in-95 ${
                  !item.inStock ? 'opacity-60' : ''
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-4xl mb-3">{item.icon}</div>
                      <h3 className="font-bold text-white text-lg">{item.name}</h3>
                      <p className="text-sm text-gray-400 mt-1">{item.description}</p>
                    </div>
                    
                    <div className="flex justify-center">
                      <Badge className={`border ${getRarityColor(item.rarity)}`}>
                        <Star className="w-3 h-3 mr-1" />
                        {getRarityText(item.rarity)}
                      </Badge>
                    </div>
                    
                    <Separator className="border-blackwars-border-dark" />
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-blackwars-gold">
                          <Coins className="w-4 h-4" />
                          <span className="font-bold">
                            {item.discount ? (
                              <>
                                <span className="line-through text-gray-400 mr-2">{item.price}</span>
                                {Math.round(item.price * (1 - item.discount / 100))}
                              </>
                            ) : (
                              item.price
                            )}
                            <span className="text-sm ml-1">WC</span>
                          </span>
                        </div>
                        {item.discount && (
                          <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                            -{item.discount}%
                          </Badge>
                        )}
                      </div>
                      
                      <Button
                        onClick={() => addToCart(item)}
                        disabled={!item.inStock}
                        className={`w-full ${
                          item.inStock
                            ? 'bg-blackwars-gold hover:bg-blackwars-gold/90 text-blackwars-dark'
                            : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        {item.inStock ? (
                          <>
                            <Plus className="w-4 h-4 mr-2" />
                            Ajouter au panier
                          </>
                        ) : (
                          'Rupture de stock'
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {filteredItems.length === 0 && (
            <Card className="glass-card border-blackwars-border-dark text-center py-12">
              <CardContent>
                <Package className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                <h3 className="text-xl text-white mb-2">Aucun article trouvé</h3>
                <p className="text-gray-400">
                  Essayez de modifier vos filtres ou votre recherche.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Cart Dialog */}
      <Dialog open={isCartOpen} onOpenChange={setIsCartOpen}>
        <DialogContent className="bg-blackwars-card-dark border-blackwars-border-dark max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-3">
              <ShoppingCart className="w-5 h-5" />
              Panier ({cart.length} article{cart.length > 1 ? 's' : ''})
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {cart.length === 0 ? (
              <div className="text-center py-8">
                <ShoppingCart className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400">Votre panier est vide</p>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="flex items-center gap-4 p-4 bg-blackwars-accent-dark rounded-lg border border-blackwars-border-dark">
                  <div className="text-2xl">{item.icon}</div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-white">{item.name}</h4>
                    <p className="text-sm text-gray-400">{item.description}</p>
                    <p className="text-blackwars-gold font-bold">
                      {item.discount ? Math.round(item.price * (1 - item.discount / 100)) : item.price} WC
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 p-0 border-blackwars-border-dark"
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                    <span className="text-white w-8 text-center">{item.quantity}</span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 p-0 border-blackwars-border-dark"
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))
            )}
          </div>
          
          {cart.length > 0 && (
            <div className="space-y-4 border-t border-blackwars-border-dark pt-4">
              <div className="flex justify-between items-center text-lg">
                <span className="text-white font-semibold">Total:</span>
                <span className="text-blackwars-gold font-bold">
                  {getTotalPrice()} WC
                </span>
              </div>
              
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setIsCartOpen(false)}
                  className="flex-1 border-blackwars-border-dark text-white hover:bg-blackwars-accent-dark"
                >
                  Continuer mes achats
                </Button>
                <Button
                  onClick={handlePurchase}
                  className="flex-1 bg-blackwars-gold hover:bg-blackwars-gold/90 text-blackwars-dark"
                >
                  Acheter ({getTotalPrice()} WC)
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Purchase History Dialog */}
      <Dialog open={isHistoryOpen} onOpenChange={setIsHistoryOpen}>
        <DialogContent className="bg-blackwars-card-dark border-blackwars-border-dark">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-3">
              <History className="w-5 h-5" />
              Historique des achats
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            {purchaseHistory.map((purchase) => (
              <div key={purchase.id} className="flex items-center justify-between p-4 bg-blackwars-accent-dark rounded-lg border border-blackwars-border-dark">
                <div>
                  <h4 className="font-semibold text-white">{purchase.itemName}</h4>
                  <p className="text-sm text-gray-400">{purchase.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-blackwars-gold font-bold">{purchase.price} WC</p>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                    Livré
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}