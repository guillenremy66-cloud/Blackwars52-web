import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { 
  ArrowLeft, 
  Calendar, 
  ArrowRight, 
  Clock, 
  Tag, 
  Users, 
  Zap, 
  Trophy, 
  Star, 
  Eye,
  Search,
  Filter
} from "lucide-react";

interface NewsArticle {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
  readTime: string;
  featured?: boolean;
  views?: number;
  author?: string;
  tags?: string[];
}

interface NewsPageProps {
  onBackClick: () => void;
}

export function NewsPage({ onBackClick }: NewsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const newsArticles: NewsArticle[] = [
    {
      id: 1,
      title: "Ouverture de la Citadelle de la Couronne de glace",
      excerpt: "La forteresse d'Arthas ouvre enfin ses portes. Préparez-vous à affronter le Roi-liche et ses lieutenants dans les raids les plus épiques de Wrath of the Lich King. Découvrez de nouveaux objets légendaires et des défis inédits qui mettront vos compétences à l'épreuve.",
      image: "https://bnetcmsus-a.akamaihd.net/cms/blog_header/a6/A6R806U7HJTN1650384185893.png",
      date: "18 Janvier 2025",
      category: "Raid",
      readTime: "3 min",
      featured: true,
      views: 2847,
      author: "Équipe Blackwars52",
      tags: ["ICC", "Arthas", "Endgame"]
    },
    {
      id: 2, 
      title: "Événement Double XP - Week-end glacial",
      excerpt: "Profitez d'un week-end de double expérience dans toutes les zones de Norfendre. Montez vos personnages plus rapidement pour rejoindre les raids endgame. Bonus supplémentaires pour les donjons et les quêtes quotidiennes.",
      image: "https://images.unsplash.com/photo-1737860637499-e2c75ac385f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcm96ZW4lMjBsYW5kc2NhcGUlMjB3aW50ZXIlMjBtb3VudGFpbiUyMGVwaWN8ZW58MXx8fHwxNzU1NzMwMjAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      date: "15 Janvier 2025",
      category: "Événement",
      readTime: "2 min",
      views: 1523,
      author: "GameMaster Frost",
      tags: ["XP", "Leveling", "Weekend"]
    },
    {
      id: 3,
      title: "Système de guilde 2.0 - Nouvelles fonctionnalités",
      excerpt: "Découvrez le nouveau système de guilde avec des bonus exclusifs, un système de grades repensé et des récompenses communautaires inédites. Gérez vos membres plus facilement avec la nouvelle interface.",
      image: "https://images.unsplash.com/photo-1709550245550-50bd84a2879a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjcnlzdGFsJTIwbWFnaWMlMjBibHVlJTIwZ2xvd3xlbnwxfHx8fDE3NTU3MzAyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      date: "12 Janvier 2025",
      category: "Mise à jour",
      readTime: "4 min",
      views: 892,
      author: "Dev Team",
      tags: ["Guildes", "Social", "Features"]
    },
    {
      id: 4,
      title: "Tournoi PvP des Moissons d'Hiver",
      excerpt: "Participez au grand tournoi PvP saisonnier ! Affrontez les meilleurs joueurs du serveur dans des combats d'arène épiques avec des récompenses exclusives à la clé.",
      image: "https://images.unsplash.com/photo-1738697216337-962a74e45180?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwa25pZ2h0JTIwYXJtb3IlMjBpY2UlMjBjcm93bnxlbnwxfHx8fDE3NTU3MzAxOTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      date: "10 Janvier 2025",
      category: "PvP",
      readTime: "5 min",
      views: 1256,
      author: "Arena Master",
      tags: ["Tournament", "PvP", "Arena"]
    },
    {
      id: 5,
      title: "Mise à jour du client HD - Version 2.1",
      excerpt: "Nouvelle version du client HD avec des textures améliorées, des effets visuels optimisés et une meilleure stabilité. Téléchargez dès maintenant pour une expérience visuelle exceptionnelle.",
      image: "https://images.unsplash.com/photo-1709550245550-50bd84a2879a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjcnlzdGFsJTIwbWFnaWMlMjBibHVlJTIwZ2xvd3xlbnwxfHx8fDE3NTU3MzAyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      date: "8 Janvier 2025",
      category: "Technique",
      readTime: "3 min",
      views: 756,
      author: "Technical Team",
      tags: ["Client", "HD", "Graphics"]
    },
    {
      id: 6,
      title: "Nouveau donjon : Les Fosses de Saron",
      excerpt: "Explorez le nouveau donjon héroïque situé dans les profondeurs d'Icecrown. Affrontez des boss redoutables et découvrez des objets épiques uniques à ce donjon.",
      image: "https://images.unsplash.com/photo-1737860637499-e2c75ac385f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcm96ZW4lMjBsYW5kc2NhcGUlMjB3aW50ZXIlMjBtb3VudGFpbiUyMGVwaWN8ZW58MXx8fHwxNzU1NzMwMjAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      date: "5 Janvier 2025",
      category: "Contenu",
      readTime: "4 min",
      views: 1389,
      author: "Dungeon Master",
      tags: ["Donjon", "Heroic", "Loot"]
    },
    {
      id: 7,
      title: "Correction de bugs - Patch 3.3.5a",
      excerpt: "Plusieurs corrections importantes ont été apportées pour améliorer la stabilité du serveur et résoudre des problèmes signalés par la communauté.",
      image: "https://images.unsplash.com/photo-1709550245550-50bd84a2879a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2UlMjBjcnlzdGFsJTIwbWFnaWMlMjBibHVlJTIwZ2xvd3xlbnwxfHx8fDE3NTU3MzAyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      date: "3 Janvier 2025",
      category: "Technique",
      readTime: "2 min",
      views: 543,
      author: "Technical Team",
      tags: ["Bugfixes", "Stability", "Patch"]
    },
    {
      id: 8,
      title: "Événement de Noël - Père Hiver arrive !",
      excerpt: "Célébrez les fêtes de fin d'année avec des quêtes spéciales, des récompenses uniques et des décorations festives dans toutes les capitales.",
      image: "https://images.unsplash.com/photo-1738697216337-962a74e45180?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwa25pZ2h0JTIwYXJtb3IlMjBpY2UlMjBjcm93bnxlbnwxfHx8fDE3NTU3MzAxOTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      date: "20 Décembre 2024",
      category: "Événement",
      readTime: "3 min",
      views: 2156,
      author: "Event Manager",
      tags: ["Christmas", "Festival", "Rewards"]
    }
  ];

  const categories = [
    { value: "all", label: "Toutes les catégories" },
    { value: "Raid", label: "Raids" },
    { value: "Événement", label: "Événements" },
    { value: "Mise à jour", label: "Mises à jour" },
    { value: "PvP", label: "PvP" },
    { value: "Technique", label: "Technique" },
    { value: "Contenu", label: "Contenu" }
  ];

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case "raid":
        return "from-red-500/20 to-orange-500/20 border-red-500/30 text-red-400";
      case "événement":
        return "from-purple-500/20 to-pink-500/20 border-purple-500/30 text-purple-400";
      case "mise à jour":
        return "from-blue-500/20 to-cyan-500/20 border-blue-500/30 text-blue-400";
      case "pvp":
        return "from-orange-500/20 to-red-500/20 border-orange-500/30 text-orange-400";
      case "technique":
        return "from-green-500/20 to-emerald-500/20 border-green-500/30 text-green-400";
      case "contenu":
        return "from-yellow-500/20 to-amber-500/20 border-yellow-500/30 text-yellow-400";
      default:
        return "from-blackwars-ice-blue/20 to-blackwars-ice-blue/20 border-blackwars-ice-blue/30 text-blackwars-ice-blue";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case "raid":
        return Trophy;
      case "événement":
        return Star;
      case "mise à jour":
        return Zap;
      case "pvp":
        return Users;
      case "technique":
        return Tag;
      case "contenu":
        return Tag;
      default:
        return Tag;
    }
  };

  const filteredArticles = newsArticles.filter(article => {
    const matchesCategory = selectedCategory === "all" || article.category === selectedCategory;
    const matchesSearch = searchQuery === "" || 
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  const featuredArticles = filteredArticles.filter(article => article.featured);
  const regularArticles = filteredArticles.filter(article => !article.featured);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blackwars-dark via-blackwars-card-dark/50 to-blackwars-dark">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat opacity-15"
          style={{
            backgroundImage: 'url(https://bnetcmsus-a.akamaihd.net/cms/blog_header/a6/A6R806U7HJTN1650384185893.png)'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-blackwars-dark/90 via-blackwars-card-dark/95 to-blackwars-dark/90"></div>
      </div>

      <div className="relative z-10 pt-20">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <Button
              onClick={onBackClick}
              variant="outline"
              className="frost-border text-blackwars-ice-blue hover:bg-blackwars-ice-blue/10 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour à l'accueil
            </Button>
          </div>

          {/* Title Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 mb-4">
              <Tag className="w-6 h-6 text-blackwars-ice-blue animate-pulse" />
              <span className="text-blackwars-ice-blue font-semibold tracking-wider uppercase text-sm">
                Centre d'actualités
              </span>
            </div>
            <h1 className="font-cinzel text-4xl md:text-5xl font-bold text-white mb-4 glow-gold animate-glow">
              Actualités de Blackwars52
            </h1>
            <p className="text-white/70 max-w-3xl mx-auto text-lg">
              Toutes les dernières nouvelles, mises à jour et événements de votre serveur World of Warcraft Wrath of the Lich King préféré.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-12">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 w-4 h-4" />
              <Input
                placeholder="Rechercher dans les actualités..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 glass-card border-blackwars-border-dark/50 text-white placeholder:text-white/50"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-blackwars-ice-blue" />
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-64 glass-card border-blackwars-border-dark/50 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass-card border-blackwars-border-dark/50">
                  {categories.map((category) => (
                    <SelectItem key={category.value} value={category.value} className="text-white hover:bg-blackwars-ice-blue/10">
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-8">
            <p className="text-white/60">
              {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''} trouvé{filteredArticles.length !== 1 ? 's' : ''}
              {selectedCategory !== "all" && ` dans "${categories.find(cat => cat.value === selectedCategory)?.label}"`}
              {searchQuery && ` pour "${searchQuery}"`}
            </p>
          </div>

          {/* Featured Articles */}
          {featuredArticles.length > 0 && (
            <div className="mb-12">
              <h2 className="font-cinzel text-2xl font-bold text-white mb-6 flex items-center">
                <Star className="w-6 h-6 text-blackwars-gold mr-2" />
                Articles en vedette
              </h2>
              <div className="space-y-8">
                {featuredArticles.map((article) => {
                  const CategoryIcon = getCategoryIcon(article.category);
                  return (
                    <Card key={`featured-${article.id}`} className="group relative glass-card hover:border-blackwars-gold/70 transition-all duration-500 overflow-hidden backdrop-blur-lg">
                      <div className="lg:flex">
                        {/* Image Section */}
                        <div className="lg:w-2/3 relative min-h-[16rem] lg:min-h-[20rem]">
                          <div className="absolute inset-0 overflow-hidden">
                            <ImageWithFallback
                              src={article.image}
                              alt={article.title}
                              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-blackwars-dark/80 via-blackwars-dark/60 to-transparent lg:bg-gradient-to-t lg:from-transparent lg:to-transparent"></div>
                            
                            {/* Featured Badge */}
                            <div className="absolute top-4 left-4 z-20">
                              <div className="bg-gradient-to-r from-blackwars-gold to-yellow-500 text-blackwars-dark px-4 py-2 rounded-full font-bold flex items-center glow-gold-box">
                                <Star className="w-4 h-4 mr-2 animate-pulse" />
                                ARTICLE VEDETTE
                              </div>
                            </div>

                            {/* Category Badge */}
                            <div className="absolute bottom-4 left-4">
                              <div className={`bg-gradient-to-r ${getCategoryColor(article.category)} border backdrop-blur-sm px-3 py-2 rounded-full font-semibold flex items-center`}>
                                <CategoryIcon className="w-4 h-4 mr-2" />
                                {article.category}
                              </div>
                            </div>

                            {/* Views */}
                            {article.views && (
                              <div className="absolute bottom-4 right-4">
                                <div className="glass-card px-3 py-1 rounded-full text-white/80 text-sm flex items-center">
                                  <Eye className="w-4 h-4 mr-1" />
                                  {article.views.toLocaleString()}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Content Section */}
                        <div className="lg:w-1/3 p-8 flex flex-col justify-center">
                          <div className="flex items-center justify-between text-white/60 text-sm mb-4">
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center">
                                <Calendar className="w-4 h-4 mr-2 text-blackwars-ice-blue" />
                                {article.date}
                              </div>
                              <div className="flex items-center">
                                <Clock className="w-4 h-4 mr-2 text-blackwars-gold" />
                                {article.readTime}
                              </div>
                            </div>
                          </div>
                          
                          <h3 className="font-cinzel text-2xl lg:text-3xl font-bold text-white mb-4 group-hover:text-blackwars-gold transition-colors duration-300 glow-gold">
                            {article.title}
                          </h3>
                          
                          <p className="text-white/80 leading-relaxed mb-6">
                            {article.excerpt}
                          </p>

                          {/* Tags */}
                          {article.tags && (
                            <div className="flex flex-wrap gap-2 mb-6">
                              {article.tags.map((tag, tagIndex) => (
                                <span 
                                  key={tagIndex}
                                  className="px-2 py-1 bg-blackwars-ice-blue/20 border border-blackwars-ice-blue/30 text-blackwars-ice-blue text-xs rounded-full"
                                >
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Author */}
                          {article.author && (
                            <div className="text-white/60 text-sm mb-6">
                              Par <span className="text-blackwars-gold font-medium">{article.author}</span>
                            </div>
                          )}
                          
                          <Button 
                            className="bg-gradient-to-r from-blackwars-gold to-yellow-500 hover:from-yellow-500 hover:to-blackwars-gold text-blackwars-dark font-bold group/btn transition-all duration-300"
                          >
                            Lire l'article complet
                            <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-300" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* Regular Articles Grid */}
          {regularArticles.length > 0 && (
            <div className="mb-12">
              <h2 className="font-cinzel text-2xl font-bold text-white mb-6 flex items-center">
                <Tag className="w-6 h-6 text-blackwars-ice-blue mr-2" />
                Toutes les actualités
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {regularArticles.map((article) => {
                  const CategoryIcon = getCategoryIcon(article.category);
                  return (
                    <Card key={article.id} className="group relative glass-card hover:border-blackwars-ice-blue/50 transition-all duration-500 overflow-hidden hover:scale-105 transform h-full flex flex-col">
                      <CardHeader className="p-0 relative">
                        <div className="relative h-48 overflow-hidden">
                          <ImageWithFallback
                            src={article.image}
                            alt={article.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-blackwars-dark/90 via-transparent to-transparent"></div>
                          
                          {/* Category Badge */}
                          <div className="absolute top-3 left-3">
                            <div className={`bg-gradient-to-r ${getCategoryColor(article.category)} border backdrop-blur-sm px-2 py-1 rounded-full text-xs font-semibold flex items-center`}>
                              <CategoryIcon className="w-3 h-3 mr-1" />
                              {article.category}
                            </div>
                          </div>

                          {/* Views */}
                          {article.views && (
                            <div className="absolute top-3 right-3">
                              <div className="glass-card px-2 py-1 rounded-full text-white/80 text-xs flex items-center">
                                <Eye className="w-3 h-3 mr-1" />
                                {article.views > 1000 ? `${(article.views / 1000).toFixed(1)}k` : article.views}
                              </div>
                            </div>
                          )}
                        </div>
                      </CardHeader>
                      
                      <CardContent className="p-4 flex-grow flex flex-col">
                        <div className="flex items-center justify-between text-white/60 text-xs mb-3">
                          <div className="flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            {article.date}
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {article.readTime}
                          </div>
                        </div>
                        
                        <h3 className="font-cinzel font-bold text-white mb-2 group-hover:text-blackwars-gold transition-colors duration-300 line-clamp-2">
                          {article.title}
                        </h3>
                        
                        <p className="text-white/70 text-sm line-clamp-3 leading-relaxed mb-3 flex-grow">
                          {article.excerpt}
                        </p>

                        {/* Author */}
                        {article.author && (
                          <div className="text-white/60 text-xs mb-0 mt-auto">
                            Par <span className="text-blackwars-ice-blue">{article.author}</span>
                          </div>
                        )}
                      </CardContent>
                      
                      <CardFooter className="px-4 pb-4 mt-auto">
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="frost-border text-blackwars-ice-blue hover:bg-blackwars-ice-blue/10 hover:text-white w-full group/btn transition-all duration-300"
                        >
                          Lire plus
                          <ArrowRight className="w-3 h-3 ml-2 group-hover/btn:translate-x-1 transition-transform duration-300" />
                        </Button>
                      </CardFooter>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* No Results */}
          {filteredArticles.length === 0 && (
            <div className="text-center py-12">
              <Tag className="w-16 h-16 text-white/30 mx-auto mb-4" />
              <h3 className="font-cinzel text-xl font-bold text-white mb-2">Aucun article trouvé</h3>
              <p className="text-white/60 mb-6">
                Essayez de modifier vos critères de recherche ou de sélectionner une autre catégorie.
              </p>
              <Button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
                variant="outline"
                className="frost-border text-blackwars-ice-blue hover:bg-blackwars-ice-blue/10 hover:text-white"
              >
                Réinitialiser les filtres
              </Button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}