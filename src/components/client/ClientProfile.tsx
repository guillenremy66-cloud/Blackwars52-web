import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Switch } from "../ui/switch";
import { Progress } from "../ui/progress";
import { Separator } from "../ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { 
  Trophy, 
  Users, 
  Eye, 
  EyeOff, 
  Crown, 
  Swords, 
  Shield, 
  Star,
  Award,
  Target,
  Zap,
  Calendar,
  MapPin,
  Clock
} from "lucide-react";

interface UserInfo {
  username: string;
  avatar: string;
  warcoins: number;
  votePoints: number;
  status: string;
  lastLogin: string;
}

interface ClientProfileProps {
  userInfo: UserInfo;
}

interface Character {
  id: number;
  name: string;
  level: number;
  class: string;
  race: string;
  guild?: string;
  realm: string;
  isVisible: boolean;
  playtime: string;
  achievement: number;
}

interface Achievement {
  id: number;
  name: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  unlockedAt: string;
  category: string;
}

export function ClientProfile({ userInfo }: ClientProfileProps) {
  const [characters, setCharacters] = useState<Character[]>([
    {
      id: 1,
      name: "Arthas",
      level: 80,
      class: "Paladin",
      race: "Humain",
      guild: "Knights of the Frozen Throne",
      realm: "Elendil",
      isVisible: true,
      playtime: "15j 8h 23m",
      achievement: 3245
    },
    {
      id: 2,
      name: "Jaina",
      level: 73,
      class: "Mage",
      race: "Humain",
      guild: "Kirin Tor",
      realm: "Elendil",
      isVisible: true,
      playtime: "8j 12h 45m",
      achievement: 1876
    },
    {
      id: 3,
      name: "Thrall",
      level: 68,
      class: "Chaman",
      race: "Orc",
      realm: "Arda",
      isVisible: false,
      playtime: "5j 6h 12m",
      achievement: 1234
    }
  ]);

  const achievements: Achievement[] = [
    {
      id: 1,
      name: "Premier Pas",
      description: "Atteignez le niveau 10 avec votre premier personnage",
      icon: "🎯",
      rarity: "common",
      unlockedAt: "2024-12-20",
      category: "Progression"
    },
    {
      id: 2,
      name: "Maître des Royaumes",
      description: "Atteignez le niveau maximum sur deux royaumes différents",
      icon: "👑",
      rarity: "epic",
      unlockedAt: "2025-01-05",
      category: "Exploration"
    },
    {
      id: 3,
      name: "Collectionneur Légendaire",
      description: "Possédez 5 montures légendaires",
      icon: "🏆",
      rarity: "legendary",
      unlockedAt: "2025-01-10",
      category: "Collection"
    },
    {
      id: 4,
      name: "Fléau d'Icecrown",
      description: "Terminez toutes les instances d'Icecrown Citadel",
      icon: "⚔️",
      rarity: "epic",
      unlockedAt: "2025-01-12",
      category: "Raid"
    }
  ];

  const pvpRankings = [
    { rank: 1, name: "Arthas", rating: 2847, class: "Paladin", wins: 127, losses: 23 },
    { rank: 7, name: "Jaina", rating: 2156, class: "Mage", wins: 89, losses: 34 }
  ];

  const pveRankings = [
    { rank: 3, name: "Arthas", score: 8945, instance: "Icecrown Citadel", role: "Tank" },
    { rank: 12, name: "Jaina", score: 7823, instance: "Trial of the Crusader", role: "DPS" }
  ];

  const toggleCharacterVisibility = (characterId: number) => {
    setCharacters(prev =>
      prev.map(char =>
        char.id === characterId ? { ...char, isVisible: !char.isVisible } : char
      )
    );
  };

  const getClassColor = (characterClass: string) => {
    const colors: { [key: string]: string } = {
      'Paladin': 'text-pink-400',
      'Mage': 'text-cyan-400',
      'Chaman': 'text-blue-400',
      'Guerrier': 'text-red-400',
      'Voleur': 'text-yellow-400',
      'Prêtre': 'text-gray-300',
      'Démoniste': 'text-purple-400',
      'Chasseur': 'text-green-400',
      'Druide': 'text-orange-400'
    };
    return colors[characterClass] || 'text-gray-400';
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return 'text-orange-400 bg-orange-400/10 border-orange-400/30';
      case 'epic': return 'text-purple-400 bg-purple-400/10 border-purple-400/30';
      case 'rare': return 'text-blue-400 bg-blue-400/10 border-blue-400/30';
      case 'common': return 'text-gray-400 bg-gray-400/10 border-gray-400/30';
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/30';
    }
  };

  const visibleCharacters = characters.filter(char => char.isVisible);
  const totalPlaytime = characters.reduce((total, char) => {
    // Calcul simple pour la démo
    const days = parseInt(char.playtime.split('j')[0]);
    return total + days;
  }, 0);

  return (
    <div className="space-y-8 animate-in fade-in-0 duration-500">
      {/* Header */}
      <Card className="glass-card border-blackwars-border-dark glow-ice-box">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-400/20 rounded-xl border border-purple-400/30">
              <Trophy className="w-8 h-8 text-purple-400" />
            </div>
            <div>
              <CardTitle className="text-2xl text-white">
                Profil Public
              </CardTitle>
              <CardDescription className="text-blackwars-ice-blue">
                Gérez la visibilité de vos personnages et accomplissements
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Profile Overview */}
      <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-top-5">
        <CardContent className="p-8">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="text-center lg:text-left">
              <Avatar className="w-24 h-24 mx-auto lg:mx-0 border-4 border-blackwars-gold">
                <AvatarImage src={userInfo.avatar} alt={userInfo.username} />
                <AvatarFallback className="bg-blackwars-accent-dark text-blackwars-gold text-2xl">
                  {userInfo.username.charAt(0)}
                </AvatarFallback>
              </Avatar>
            </div>
            
            <div className="flex-1 text-center lg:text-left space-y-4">
              <div>
                <h2 className="text-3xl font-bold text-white glow-gold">{userInfo.username}</h2>
                <p className="text-blackwars-ice-blue">Héros des Terres Glacées</p>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-blackwars-gold">{visibleCharacters.length}</p>
                  <p className="text-sm text-gray-400">Personnages</p>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-purple-400">{achievements.length}</p>
                  <p className="text-sm text-gray-400">Hauts-faits</p>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-blackwars-ice-blue">{totalPlaytime}j</p>
                  <p className="text-sm text-gray-400">Temps de jeu</p>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-green-400">#{pvpRankings[0]?.rank || 'N/A'}</p>
                  <p className="text-sm text-gray-400">Rang PvP</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Characters Management */}
        <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-left-5" style={{ animationDelay: '100ms' }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-blackwars-ice-blue">
              <Users className="w-5 h-5" />
              Personnages Publics
            </CardTitle>
            <CardDescription>
              Choisissez quels personnages afficher sur votre profil public
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {characters.map((character) => (
              <div key={character.id} className="flex items-center justify-between p-4 bg-blackwars-accent-dark rounded-lg border border-blackwars-border-dark">
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12 border-2 border-blackwars-gold">
                    <AvatarFallback className="bg-blackwars-accent-dark text-blackwars-gold">
                      {character.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <h4 className="font-semibold text-white">{character.name}</h4>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <span className={getClassColor(character.class)}>{character.class}</span>
                      <span>•</span>
                      <span>Niveau {character.level}</span>
                      <span>•</span>
                      <span>{character.realm}</span>
                    </div>
                    {character.guild && (
                      <p className="text-xs text-blackwars-gold">
                        <Crown className="w-3 h-3 inline mr-1" />
                        {character.guild}
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    {character.isVisible ? (
                      <Eye className="w-4 h-4 text-green-400" />
                    ) : (
                      <EyeOff className="w-4 h-4 text-gray-400" />
                    )}
                    <Switch
                      checked={character.isVisible}
                      onCheckedChange={() => toggleCharacterVisibility(character.id)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-right-5" style={{ animationDelay: '200ms' }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-blackwars-gold">
              <Award className="w-5 h-5" />
              Hauts-faits Récents
            </CardTitle>
            <CardDescription>
              Vos derniers accomplissements débloqués
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {achievements.map((achievement, index) => (
              <div key={achievement.id} className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{achievement.icon}</div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-white">{achievement.name}</h4>
                      <Badge className={`border text-xs ${getRarityColor(achievement.rarity)}`}>
                        <Star className="w-3 h-3 mr-1" />
                        {achievement.rarity}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-400">{achievement.description}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(achievement.unlockedAt).toLocaleDateString('fr-FR')}
                      </span>
                      <span>{achievement.category}</span>
                    </div>
                  </div>
                </div>
                
                {index < achievements.length - 1 && <Separator className="border-blackwars-border-dark" />}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Rankings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* PvP Rankings */}
        <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-left-5" style={{ animationDelay: '300ms' }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-red-400">
              <Swords className="w-5 h-5" />
              Classement PvP
            </CardTitle>
            <CardDescription>
              Vos meilleurs performances en combat joueur contre joueur
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {pvpRankings.map((ranking, index) => (
              <div key={ranking.name} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-red-400/20 rounded-lg">
                      <Trophy className="w-5 h-5 text-red-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">{ranking.name}</h4>
                      <p className="text-sm text-gray-400">{ranking.class}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-lg font-bold text-red-400">#{ranking.rank}</p>
                    <p className="text-sm text-white">{ranking.rating} MMR</p>
                    <p className="text-xs text-gray-400">
                      {ranking.wins}V - {ranking.losses}D
                    </p>
                  </div>
                </div>
                
                {index < pvpRankings.length - 1 && <Separator className="border-blackwars-border-dark" />}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* PvE Rankings */}
        <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-right-5" style={{ animationDelay: '400ms' }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-blue-400">
              <Shield className="w-5 h-5" />
              Classement PvE
            </CardTitle>
            <CardDescription>
              Vos meilleures performances en contenu PvE
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {pveRankings.map((ranking, index) => (
              <div key={ranking.name} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-400/20 rounded-lg">
                      <Target className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">{ranking.name}</h4>
                      <p className="text-sm text-gray-400">{ranking.instance}</p>
                      <p className="text-xs text-blackwars-ice-blue">{ranking.role}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-lg font-bold text-blue-400">#{ranking.rank}</p>
                    <p className="text-sm text-white">{ranking.score} pts</p>
                  </div>
                </div>
                
                {index < pveRankings.length - 1 && <Separator className="border-blackwars-border-dark" />}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Profile Stats */}
      <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-bottom-5" style={{ animationDelay: '500ms' }}>
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-white">
            <Zap className="w-5 h-5 text-blackwars-gold" />
            Statistiques du Profil
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <h4 className="font-semibold text-blackwars-ice-blue">Progression Générale</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Niveau moyen</span>
                    <span className="text-white">74</span>
                  </div>
                  <Progress value={74} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Hauts-faits</span>
                    <span className="text-white">245/300</span>
                  </div>
                  <Progress value={82} className="h-2" />
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold text-blackwars-ice-blue">Combat</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Victoires PvP</span>
                    <span className="text-white">216</span>
                  </div>
                  <Progress value={67} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Boss vaincus</span>
                    <span className="text-white">89/120</span>
                  </div>
                  <Progress value={74} className="h-2" />
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold text-blackwars-ice-blue">Collection</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Montures</span>
                    <span className="text-white">23/45</span>
                  </div>
                  <Progress value={51} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Mascottes</span>
                    <span className="text-white">12/30</span>
                  </div>
                  <Progress value={40} className="h-2" />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}