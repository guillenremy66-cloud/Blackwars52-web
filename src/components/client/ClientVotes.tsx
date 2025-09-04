import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import { Separator } from "../ui/separator";
import { toast } from "sonner@2.0.3";
import { Vote, Clock, Gift, TrendingUp, ExternalLink, Coins, Trophy, Timer } from "lucide-react";

interface VoteSite {
  id: number;
  name: string;
  url: string;
  reward: number;
  cooldown: number; // en heures
  lastVote?: string;
  canVote: boolean;
  timeRemaining?: number; // en minutes
}

export function ClientVotes() {
  const [voteSites] = useState<VoteSite[]>([
    {
      id: 1,
      name: "TopG",
      url: "https://topg.org",
      reward: 25,
      cooldown: 12,
      lastVote: "2025-01-13 10:30",
      canVote: true,
      timeRemaining: 0
    },
    {
      id: 2,
      name: "XtremeTop100",
      url: "https://xtremetop100.com",
      reward: 30,
      cooldown: 24,
      lastVote: "2025-01-12 15:45",
      canVote: false,
      timeRemaining: 125
    },
    {
      id: 3,
      name: "Private Server",
      url: "https://private-server.com",
      reward: 20,
      cooldown: 6,
      lastVote: "2025-01-13 08:15",
      canVote: true,
      timeRemaining: 0
    },
    {
      id: 4,
      name: "MMORPG100",
      url: "https://mmorpg100.com",
      reward: 35,
      cooldown: 24,
      lastVote: "2025-01-11 20:00",
      canVote: false,
      timeRemaining: 480
    }
  ]);

  const voteHistory = [
    { id: 1, site: "TopG", points: 25, date: "2025-01-13 10:30" },
    { id: 2, site: "Private Server", points: 20, date: "2025-01-13 08:15" },
    { id: 3, site: "XtremeTop100", points: 30, date: "2025-01-12 15:45" },
    { id: 4, site: "TopG", points: 25, date: "2025-01-12 10:30" },
    { id: 5, site: "MMORPG100", points: 35, date: "2025-01-11 20:00" }
  ];

  const totalVotePoints = 2840;
  const todayVotes = 2;
  const monthlyVotes = 45;

  const formatTimeRemaining = (minutes: number) => {
    if (minutes === 0) return null;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const handleVote = async (site: VoteSite) => {
    if (!site.canVote) {
      toast.error("Vous devez attendre avant de pouvoir voter à nouveau sur ce site.");
      return;
    }

    // Simulation d'ouverture du site de vote
    toast.success(`Ouverture de ${site.name}...`);
    window.open(site.url, '_blank');
    
    // Simulation de récompense après vote
    setTimeout(() => {
      toast.success(`Vote enregistré ! Vous avez reçu ${site.reward} points de vote.`);
    }, 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in-0 duration-500">
      {/* Header */}
      <Card className="glass-card border-blackwars-border-dark glow-ice-box">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blackwars-ice-blue/20 rounded-xl border border-blackwars-ice-blue/30">
              <Vote className="w-8 h-8 text-blackwars-ice-blue glow-ice" />
            </div>
            <div>
              <CardTitle className="text-2xl text-white">
                Votes & Récompenses
              </CardTitle>
              <CardDescription className="text-blackwars-ice-blue">
                Votez pour le serveur et gagnez des points à échanger
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-left-5">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-1">Points totaux</p>
                <p className="text-2xl font-bold text-blackwars-ice-blue">{totalVotePoints.toLocaleString()}</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3 text-green-400" />
                  <span className="text-xs text-green-400">+75 ce mois</span>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-blackwars-ice-blue/10 border border-blackwars-ice-blue/30">
                <Coins className="w-6 h-6 text-blackwars-ice-blue" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-bottom-5" style={{ animationDelay: '100ms' }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-1">Votes aujourd'hui</p>
                <p className="text-2xl font-bold text-white">{todayVotes}/4</p>
                <Progress value={(todayVotes / 4) * 100} className="mt-2 h-2" />
              </div>
              <div className="p-3 rounded-xl bg-green-400/10 border border-green-400/30">
                <Trophy className="w-6 h-6 text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-right-5" style={{ animationDelay: '200ms' }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-1">Ce mois</p>
                <p className="text-2xl font-bold text-white">{monthlyVotes}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Clock className="w-3 h-3 text-blue-400" />
                  <span className="text-xs text-blue-400">Objectif: 60</span>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-blue-400/10 border border-blue-400/30">
                <Timer className="w-6 h-6 text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Vote Sites */}
        <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-left-5" style={{ animationDelay: '300ms' }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-blackwars-ice-blue">
              <Vote className="w-5 h-5" />
              Sites de Vote
            </CardTitle>
            <CardDescription>
              Cliquez pour voter et gagner des points
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {voteSites.map((site, index) => (
              <div key={site.id} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Vote className="w-5 h-5 text-blackwars-gold" />
                      <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${
                        site.canVote ? 'bg-green-400' : 'bg-red-400'
                      }`}></div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">{site.name}</h4>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-blackwars-gold/20 text-blackwars-gold border-blackwars-gold/30">
                          <Gift className="w-3 h-3 mr-1" />
                          {site.reward} VP
                        </Badge>
                        {!site.canVote && site.timeRemaining && (
                          <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                            <Clock className="w-3 h-3 mr-1" />
                            {formatTimeRemaining(site.timeRemaining)}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <Button
                    onClick={() => handleVote(site)}
                    disabled={!site.canVote}
                    size="sm"
                    className={`${
                      site.canVote
                        ? 'bg-blackwars-gold hover:bg-blackwars-gold/90 text-blackwars-dark'
                        : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {site.canVote ? (
                      <>
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Voter
                      </>
                    ) : (
                      <>
                        <Clock className="w-4 h-4 mr-2" />
                        Cooldown
                      </>
                    )}
                  </Button>
                </div>
                
                {site.lastVote && (
                  <p className="text-xs text-gray-400 ml-8">
                    Dernier vote: {new Date(site.lastVote).toLocaleString('fr-FR')}
                  </p>
                )}
                
                {index < voteSites.length - 1 && <Separator className="border-blackwars-border-dark" />}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Vote History */}
        <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-right-5" style={{ animationDelay: '400ms' }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-blackwars-gold">
              <Trophy className="w-5 h-5" />
              Historique des Votes
            </CardTitle>
            <CardDescription>
              Vos derniers votes et récompenses
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {voteHistory.map((vote, index) => (
                <div key={vote.id} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-blackwars-accent-dark border border-blackwars-border-dark">
                        <Vote className="w-4 h-4 text-blackwars-ice-blue" />
                      </div>
                      
                      <div>
                        <p className="text-sm text-white">{vote.site}</p>
                        <p className="text-xs text-gray-400">
                          {new Date(vote.date).toLocaleString('fr-FR')}
                        </p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-sm font-semibold text-green-400">
                        +{vote.points} VP
                      </p>
                    </div>
                  </div>
                  
                  {index < voteHistory.length - 1 && <Separator className="border-blackwars-border-dark" />}
                </div>
              ))}
            </div>
            
            <Separator className="border-blackwars-border-dark my-4" />
            
            <Button variant="outline" className="w-full border-blackwars-border-dark text-blackwars-ice-blue hover:bg-blackwars-ice-blue hover:text-blackwars-dark">
              Voir l'historique complet
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Vote Rewards Info */}
      <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-bottom-5" style={{ animationDelay: '500ms' }}>
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-white">
            <Gift className="w-5 h-5 text-blackwars-gold" />
            Comment utiliser vos points de vote
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center space-y-3">
              <div className="p-4 bg-blackwars-gold/10 rounded-xl border border-blackwars-gold/30 w-fit mx-auto">
                <Coins className="w-8 h-8 text-blackwars-gold" />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">Échange Warcoins</h4>
                <p className="text-sm text-gray-400">1 VP = 10 WC</p>
                <p className="text-xs text-gray-500">Convertissez vos points en Warcoins</p>
              </div>
            </div>
            
            <div className="text-center space-y-3">
              <div className="p-4 bg-blackwars-ice-blue/10 rounded-xl border border-blackwars-ice-blue/30 w-fit mx-auto">
                <Gift className="w-8 h-8 text-blackwars-ice-blue" />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">Items Exclusifs</h4>
                <p className="text-sm text-gray-400">Boutique VP</p>
                <p className="text-xs text-gray-500">Articles uniques contre points</p>
              </div>
            </div>
            
            <div className="text-center space-y-3">
              <div className="p-4 bg-purple-400/10 rounded-xl border border-purple-400/30 w-fit mx-auto">
                <Trophy className="w-8 h-8 text-purple-400" />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">Événements</h4>
                <p className="text-sm text-gray-400">Participations</p>
                <p className="text-xs text-gray-500">Accès aux événements spéciaux</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}