import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { 
  Coins, 
  CreditCard, 
  Shield, 
  Star, 
  Gift, 
  Zap,
  CheckCircle,
  Crown,
  Gem,
  TrendingUp,
  DollarSign,
  Lock,
  Globe,
  Clock,
  Smartphone
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import blackwarsLogo from "figma:asset/5959ff490321cac2403c0b6eceaa57f7d54ce060.png";

interface WarcoinPageProps {
  onBackClick: () => void;
}

interface WarcoinPack {
  id: number;
  name: string;
  warcoins: number;
  price: number;
  originalPrice?: number;
  bonus?: number;
  popular?: boolean;
  featured?: boolean;
  sale?: boolean;
  icon: any;
  benefits: string[];
  euroPerWarcoin: number;
}

export function WarcoinPage({ onBackClick }: WarcoinPageProps) {
  const [selectedPack, setSelectedPack] = useState<WarcoinPack | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'paypal' | 'card'>('paypal');
  const [customAmount, setCustomAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const warcoinPacks: WarcoinPack[] = [
    {
      id: 1,
      name: "Pack Découverte",
      warcoins: 1000,
      price: 9.99,
      icon: Coins,
      benefits: ["Idéal pour commencer", "Accès aux objets de base", "Transaction sécurisée"],
      euroPerWarcoin: 0.00999
    },
    {
      id: 2,
      name: "Pack Aventurier",
      warcoins: 2500,
      price: 19.99,
      originalPrice: 24.99,
      bonus: 500,
      icon: Shield,
      benefits: ["500 Warcoins bonus", "Meilleur rapport qualité-prix", "Accès objets rares"],
      euroPerWarcoin: 0.00799,
      sale: true
    },
    {
      id: 3,
      name: "Pack Héros",
      warcoins: 5500,
      price: 39.99,
      originalPrice: 54.99,
      bonus: 1500,
      popular: true,
      icon: Star,
      benefits: ["1500 Warcoins bonus", "Économie de 15€", "Accès objets épiques", "Support prioritaire"],
      euroPerWarcoin: 0.00727
    },
    {
      id: 4,
      name: "Pack Légende",
      warcoins: 12000,
      price: 79.99,
      originalPrice: 119.99,
      bonus: 4000,
      featured: true,
      icon: Crown,
      benefits: ["4000 Warcoins bonus", "Économie de 40€", "Accès tous objets", "Support VIP", "Statut exclusif"],
      euroPerWarcoin: 0.00666
    },
    {
      id: 5,
      name: "Pack Roi-Liche",
      warcoins: 25000,
      price: 149.99,
      originalPrice: 249.99,
      bonus: 10000,
      featured: true,
      icon: Gem,
      benefits: ["10000 Warcoins bonus", "Économie de 100€", "Accès illimité", "Support VIP 24/7", "Badge exclusif", "Priorité absolue"],
      euroPerWarcoin: 0.006
    }
  ];

  const getRarityConfig = (pack: WarcoinPack) => {
    if (pack.featured) {
      return {
        borderColor: "border-orange-500/50",
        bgGradient: "from-orange-500/10 to-yellow-500/10",
        textColor: "text-orange-400",
        glowClass: "glow-gold-box"
      };
    }
    if (pack.popular) {
      return {
        borderColor: "border-purple-500/50", 
        bgGradient: "from-purple-500/10 to-pink-500/10",
        textColor: "text-purple-400",
        glowClass: "glow-ice-box"
      };
    }
    return {
      borderColor: "border-blackwars-ice-blue/30",
      bgGradient: "from-blackwars-ice-blue/5 to-blackwars-ice-blue/10", 
      textColor: "text-blackwars-ice-blue",
      glowClass: "glow-ice-box"
    };
  };

  const handlePurchase = async (pack: WarcoinPack) => {
    setSelectedPack(pack);
    setIsProcessing(true);
    
    // Simulation du processus de paiement
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Ici on intégrerait vraiment PayPal/Stripe
    console.log(`Achat de ${pack.warcoins} Warcoins pour ${pack.price}€ via ${paymentMethod}`);
    
    setIsProcessing(false);
    setSelectedPack(null);
  };

  const handleCustomPurchase = async () => {
    const amount = parseFloat(customAmount);
    if (amount < 5) return;
    
    const warcoins = Math.floor(amount * 100); // 100 Warcoins par euro
    setIsProcessing(true);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log(`Achat personnalisé de ${warcoins} Warcoins pour ${amount}€`);
    
    setIsProcessing(false);
    setCustomAmount('');
  };

  return (
    <div className="min-h-screen bg-background pb-20 pt-16">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blackwars-dark via-blackwars-accent-dark to-blackwars-dark"></div>
        <div className="absolute top-20 left-20 w-32 h-32 bg-blackwars-gold/5 rounded-full blur-xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-blackwars-ice-blue/5 rounded-full blur-xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-blackwars-gold/3 rounded-full blur-lg animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10">
        {/* Hero Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <img 
                  src={blackwarsLogo} 
                  alt="Blackwars52" 
                  className="h-16 w-auto object-contain"
                />
                <Coins className="w-8 h-8 text-blackwars-gold absolute -bottom-1 -right-1 glow-gold" />
              </div>
            </div>
            
            <h1 className="font-cinzel text-4xl md:text-5xl lg:text-6xl font-bold text-white glow-gold animate-glow mb-6">
              Warcoins
            </h1>
            
            <p className="text-xl text-blackwars-ice-blue glow-ice max-w-3xl mx-auto mb-8">
              La monnaie officielle de Blackwars52. Achetez des Warcoins pour débloquer tous les objets épiques, 
              services premium et avantages exclusifs de notre serveur Wrath of the Lich King.
            </p>

            {/* Current Balance Display */}
            <div className="inline-flex items-center space-x-4 glass-card p-4 rounded-lg mb-8">
              <div className="flex items-center space-x-2">
                <Coins className="w-6 h-6 text-blackwars-gold glow-gold" />
                <span className="text-white font-medium">Solde actuel:</span>
                <span className="text-blackwars-gold font-bold text-lg glow-gold">2,547 Warcoins</span>
              </div>
            </div>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
              {[
                { icon: Shield, title: "Paiement Sécurisé", desc: "SSL & Encryption" },
                { icon: Zap, title: "Livraison Instantanée", desc: "Crédité immédiatement" },
                { icon: Globe, title: "Accepté Partout", desc: "PayPal & Cartes" },
                { icon: Clock, title: "Support 24/7", desc: "Assistance continue" }
              ].map((benefit, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-blackwars-gold/20 rounded-lg flex items-center justify-center mx-auto mb-3 glow-gold-box">
                    <benefit.icon className="w-6 h-6 text-blackwars-gold" />
                  </div>
                  <h3 className="font-cinzel font-bold text-white text-sm mb-1">{benefit.title}</h3>
                  <p className="text-white/60 text-xs">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Warcoin Packs */}
        <section className="py-12">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-white glow-gold mb-4">
                Packs de Warcoins
              </h2>
              <p className="text-blackwars-ice-blue text-lg max-w-2xl mx-auto">
                Choisissez le pack qui correspond à vos besoins. Plus vous achetez, plus vous économisez !
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-12">
              {warcoinPacks.map((pack) => {
                const IconComponent = pack.icon;
                const config = getRarityConfig(pack);
                
                return (
                  <Card 
                    key={pack.id}
                    className={`group relative glass-card hover:scale-105 transition-all duration-300 overflow-hidden ${config.borderColor} ${config.glowClass}`}
                  >
                    {/* Badges */}
                    <div className="absolute top-3 left-3 z-20 flex flex-col gap-2">
                      {pack.sale && (
                        <Badge className="bg-red-500 text-white text-xs font-bold">
                          PROMO
                        </Badge>
                      )}
                      {pack.popular && (
                        <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold">
                          <Star className="w-3 h-3 mr-1" />
                          POPULAIRE
                        </Badge>
                      )}
                      {pack.featured && (
                        <Badge className="bg-gradient-to-r from-orange-500 to-yellow-500 text-blackwars-dark text-xs font-bold">
                          <Crown className="w-3 h-3 mr-1" />
                          PREMIUM
                        </Badge>
                      )}
                    </div>

                    <CardHeader className="text-center pb-4">
                      <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${config.bgGradient} border ${config.borderColor} flex items-center justify-center mx-auto mb-4`}>
                        <IconComponent className={`w-8 h-8 ${config.textColor}`} />
                      </div>
                      
                      <CardTitle className="font-cinzel text-white">
                        {pack.name}
                      </CardTitle>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-center space-x-2">
                          <Coins className="w-5 h-5 text-blackwars-gold" />
                          <span className="text-blackwars-gold font-bold text-xl">
                            {pack.warcoins.toLocaleString()}
                          </span>
                        </div>
                        
                        {pack.bonus && (
                          <div className="text-green-400 text-sm font-medium">
                            +{pack.bonus.toLocaleString()} bonus
                          </div>
                        )}
                      </div>
                    </CardHeader>

                    <CardContent className="text-center space-y-4">
                      <div>
                        <div className="flex items-center justify-center space-x-2 mb-2">
                          <span className="text-2xl font-bold text-white">{pack.price}€</span>
                          {pack.originalPrice && (
                            <span className="text-white/50 line-through text-sm">
                              {pack.originalPrice}€
                            </span>
                          )}
                        </div>
                        <div className="text-white/60 text-xs">
                          {pack.euroPerWarcoin.toFixed(4)}€ par Warcoin
                        </div>
                      </div>

                      <div className="space-y-2">
                        {pack.benefits.slice(0, 3).map((benefit, index) => (
                          <div key={index} className="flex items-center space-x-2 text-left">
                            <CheckCircle className="w-3 h-3 text-green-400 flex-shrink-0" />
                            <span className="text-white/80 text-xs">{benefit}</span>
                          </div>
                        ))}
                      </div>

                      <Button 
                        onClick={() => handlePurchase(pack)}
                        disabled={isProcessing}
                        className="w-full bg-gradient-to-r from-blackwars-gold to-yellow-500 hover:from-yellow-500 hover:to-blackwars-gold text-blackwars-dark font-bold"
                      >
                        {isProcessing && selectedPack?.id === pack.id ? (
                          <div className="flex items-center">
                            <div className="w-4 h-4 border-2 border-blackwars-dark/30 border-t-blackwars-dark rounded-full animate-spin mr-2"></div>
                            Traitement...
                          </div>
                        ) : (
                          <>
                            <CreditCard className="w-4 h-4 mr-2" />
                            Acheter
                          </>
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Custom Amount Section */}
        <section className="py-12 border-t border-blackwars-border-dark/30">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-2xl mx-auto">
              <Card className="glass-card border-blackwars-border-dark glow-ice-box">
                <CardHeader className="text-center">
                  <CardTitle className="font-cinzel text-2xl text-blackwars-gold glow-gold">
                    Montant Personnalisé
                  </CardTitle>
                  <CardDescription className="text-blackwars-ice-blue">
                    Achetez exactement le montant de Warcoins dont vous avez besoin
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="custom-amount" className="text-white">
                      Montant en euros (minimum 5€)
                    </Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40 w-4 h-4" />
                      <Input
                        id="custom-amount"
                        type="number"
                        min="5"
                        step="0.01"
                        placeholder="25.00"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        className="pl-10 bg-blackwars-accent-dark border-blackwars-border-dark text-white placeholder:text-white/40"
                      />
                    </div>
                    {customAmount && parseFloat(customAmount) >= 5 && (
                      <div className="text-center text-blackwars-ice-blue">
                        Vous recevrez: <span className="font-bold text-blackwars-gold">
                          {Math.floor(parseFloat(customAmount) * 100).toLocaleString()} Warcoins
                        </span>
                      </div>
                    )}
                  </div>

                  <Button 
                    onClick={handleCustomPurchase}
                    disabled={!customAmount || parseFloat(customAmount) < 5 || isProcessing}
                    className="w-full bg-gradient-to-r from-blackwars-ice-blue to-cyan-500 hover:from-cyan-500 hover:to-blackwars-ice-blue text-blackwars-dark font-bold"
                  >
                    {isProcessing ? (
                      <div className="flex items-center">
                        <div className="w-4 h-4 border-2 border-blackwars-dark/30 border-t-blackwars-dark rounded-full animate-spin mr-2"></div>
                        Traitement...
                      </div>
                    ) : (
                      <>
                        <Coins className="w-4 h-4 mr-2" />
                        Acheter des Warcoins
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Payment Methods */}
        <section className="py-12 border-t border-blackwars-border-dark/30">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="font-cinzel text-2xl font-bold text-white glow-gold mb-4">
                Méthodes de Paiement Acceptées
              </h2>
              <p className="text-white/70">
                Nous acceptons les principales méthodes de paiement sécurisées
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* PayPal */}
              <Card className="glass-card border-blackwars-border-dark glow-ice-box">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-blue-600/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Smartphone className="w-8 h-8 text-blue-400" />
                  </div>
                  <CardTitle className="font-cinzel text-xl text-white">PayPal</CardTitle>
                  <CardDescription className="text-white/70">
                    Paiement rapide et sécurisé avec votre compte PayPal
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    {[
                      "Paiement en un clic",
                      "Protection des acheteurs",
                      "Pas besoin de partager vos coordonnées bancaires",
                      "Confirmation instantanée"
                    ].map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <span className="text-white/80 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Credit Card */}
              <Card className="glass-card border-blackwars-border-dark glow-ice-box">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-green-600/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <CreditCard className="w-8 h-8 text-green-400" />
                  </div>
                  <CardTitle className="font-cinzel text-xl text-white">Carte Bancaire</CardTitle>
                  <CardDescription className="text-white/70">
                    Visa, Mastercard, American Express acceptées
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    {[
                      "Cryptage SSL 256-bit",
                      "Conformité PCI DSS",
                      "Authentification 3D Secure",
                      "Traitement immédiat"
                    ].map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <span className="text-white/80 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-12 border-t border-blackwars-border-dark/30">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="font-cinzel text-2xl font-bold text-white glow-gold mb-4">
                Questions Fréquentes
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {[
                {
                  q: "Qu'est-ce que les Warcoins ?",
                  a: "Les Warcoins sont la monnaie virtuelle officielle de Blackwars52. Ils vous permettent d'acheter tous les objets, services et avantages disponibles sur notre serveur."
                },
                {
                  q: "Les Warcoins expirent-ils ?",
                  a: "Non, vos Warcoins n'expirent jamais. Ils restent sur votre compte tant que celui-ci est actif sur Blackwars52."
                },
                {
                  q: "Puis-je rembourser mes Warcoins ?",
                  a: "Les Warcoins ne sont pas remboursables une fois achetés. Cependant, notre support peut vous aider en cas de problème technique."
                },
                {
                  q: "Les paiements sont-ils sécurisés ?",
                  a: "Absolument. Nous utilisons des protocoles de sécurité bancaires avec cryptage SSL et ne stockons aucune donnée de carte bancaire."
                }
              ].map((faq, index) => (
                <Card key={index} className="glass-card border-blackwars-border-dark">
                  <CardHeader>
                    <CardTitle className="font-cinzel text-lg text-blackwars-gold">{faq.q}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-white/80">{faq.a}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}