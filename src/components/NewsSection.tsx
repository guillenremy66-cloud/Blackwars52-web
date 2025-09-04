import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Calendar, ArrowRight, Clock, Tag, Users, Zap, Trophy, Star, Eye } from "lucide-react";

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

interface NewsSectionProps {
  onAllNewsClick?: () => void;
}

export function NewsSection({ onAllNewsClick }: NewsSectionProps) {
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
    }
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
      default:
        return Tag;
    }
  };

  return (
    <section id="news" className="py-20 relative overflow-hidden">
      {/* Transition from previous section */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-blackwars-card-dark/30 to-transparent z-5"></div>
      
      {/* Enhanced Background */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat opacity-25"
          style={{
            backgroundImage: 'url(https://bnetcmsus-a.akamaihd.net/cms/blog_header/a6/A6R806U7HJTN1650384185893.png)'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-blackwars-dark/80 via-blackwars-card-dark/85 to-blackwars-dark/80"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blackwars-ice-blue/5 via-transparent to-blackwars-gold/5"></div>
      </div>

      {/* Animated particles */}
      <div className="absolute inset-0 z-5 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(76, 201, 240, 0.4) 1px, transparent 0)',
          backgroundSize: '50px 50px',
          animation: 'float 20s ease-in-out infinite'
        }}></div>
      </div>
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 mb-4">
            <Tag className="w-6 h-6 text-blackwars-ice-blue animate-pulse" />
            <span className="text-blackwars-ice-blue font-semibold tracking-wider uppercase text-sm">
              Actualités
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 glow-gold animate-glow">
            Dernières Nouvelles de Norfendre
          </h2>
          <p className="text-white/70 max-w-3xl mx-auto">
            Restez informés des dernières mises à jour, événements épiques et nouveautés de Blackwars52. 
            Découvrez les défis qui vous attendent dans les terres gelées d'Arthas.
          </p>
        </div>
        
        {/* Featured Article (Large) */}
        {newsArticles.filter(article => article.featured).map((article) => {
          const CategoryIcon = getCategoryIcon(article.category);
          return (
            <div key={`featured-${article.id}`} className="mb-12">
              <Card className="group relative glass-card hover:border-blackwars-gold/70 transition-all duration-500 overflow-hidden backdrop-blur-lg">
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
            </div>
          );
        })}
        
        {/* Regular Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {newsArticles.filter(article => !article.featured).map((article) => {
            const CategoryIcon = getCategoryIcon(article.category);
            return (
              <Card key={article.id} className="group relative glass-card hover:border-blackwars-ice-blue/50 transition-all duration-500 overflow-hidden hover:scale-105 transform h-full flex flex-col">
                <CardHeader className="p-0 relative">
                  <div className="relative h-40 overflow-hidden">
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

        {/* News Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="glass-card p-6 rounded-lg text-center hover:border-blackwars-gold/50 transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-blackwars-gold/30 to-blackwars-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Tag className="w-6 h-6 text-blackwars-gold" />
            </div>
            <h4 className="font-cinzel font-bold text-white mb-2">Articles publiés</h4>
            <p className="text-blackwars-gold font-bold text-2xl">247</p>
          </div>
          
          <div className="glass-card p-6 rounded-lg text-center hover:border-blackwars-ice-blue/50 transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-blackwars-ice-blue/30 to-blackwars-ice-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Eye className="w-6 h-6 text-blackwars-ice-blue" />
            </div>
            <h4 className="font-cinzel font-bold text-white mb-2">Vues totales</h4>
            <p className="text-blackwars-ice-blue font-bold text-2xl">1.2M</p>
          </div>
          
          <div className="glass-card p-6 rounded-lg text-center hover:border-red-400/50 transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-red-500/30 to-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-red-400" />
            </div>
            <h4 className="font-cinzel font-bold text-white mb-2">Lecteurs actifs</h4>
            <p className="text-red-400 font-bold text-2xl">5.8K</p>
          </div>
        </div>

        {/* See All News Button */}
        <div className="text-center">
          <Button 
            size="lg"
            onClick={onAllNewsClick}
            className="bg-gradient-to-r from-blackwars-ice-blue to-cyan-500 hover:from-cyan-500 hover:to-blackwars-ice-blue text-white px-8 py-3 font-bold group transition-all duration-300 glow-ice-box"
          >
            <Tag className="w-5 h-5 mr-2" />
            Explorer toutes les actualités
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
          </Button>
        </div>
      </div>

      {/* Transition to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-blackwars-dark/30 z-5"></div>
    </section>
  );
}