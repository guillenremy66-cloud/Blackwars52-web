import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Progress } from "../ui/progress";
import { Separator } from "../ui/separator";
import { toast } from "sonner@2.0.3";
import { UserPlus, Link, Copy, Users, Gift, Crown, Coins, Trophy, CheckCircle } from "lucide-react";

interface Referral {
  id: number;
  username: string;
  joinDate: string;
  status: 'pending' | 'confirmed' | 'rewarded';
  level: number;
  reward: number;
}

export function ClientReferral() {
  const [referralLink] = useState("https://blackwars52.com/ref/arthas52");
  const [referrals] = useState<Referral[]>([
    {
      id: 1,
      username: "Jaina52",
      joinDate: "2025-01-10",
      status: "rewarded",
      level: 15,
      reward: 100
    },
    {
      id: 2,
      username: "Thrall_Chief",
      joinDate: "2025-01-08",
      status: "confirmed",
      level: 8,
      reward: 50
    },
    {
      id: 3,
      username: "Sylvanas_DK",
      joinDate: "2025-01-12",
      status: "pending",
      level: 3,
      reward: 0
    }
  ]);

  const totalReferrals = referrals.length;
  const confirmedReferrals = referrals.filter(r => r.status === 'confirmed' || r.status === 'rewarded').length;
  const totalRewards = referrals.reduce((sum, r) => sum + r.reward, 0);
  const nextRewardAt = 5; // Prochain palier de récompense

  const rewardTiers = [
    { referrals: 1, reward: 50, name: "Premier Parrain", icon: "🎯", unlocked: confirmedReferrals >= 1 },
    { referrals: 3, reward: 150, name: "Recruteur", icon: "⭐", unlocked: confirmedReferrals >= 3 },
    { referrals: 5, reward: 300, name: "Champion", icon: "👑", unlocked: confirmedReferrals >= 5 },
    { referrals: 10, reward: 750, name: "Légende", icon: "🏆", unlocked: confirmedReferrals >= 10 }
  ];

  const copyReferralLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      toast.success("Lien de parrainage copié !");
    } catch (err) {
      toast.error("Erreur lors de la copie du lien");
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'rewarded': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'confirmed': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'pending': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'rewarded': return 'Récompensé';
      case 'confirmed': return 'Confirmé';
      case 'pending': return 'En attente';
      default: return status;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in-0 duration-500">
      {/* Header */}
      <Card className="glass-card border-blackwars-border-dark glow-ice-box">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-400/20 rounded-xl border border-purple-400/30">
              <UserPlus className="w-8 h-8 text-purple-400" />
            </div>
            <div>
              <CardTitle className="text-2xl text-white">
                Programme de Parrainage
              </CardTitle>
              <CardDescription className="text-blackwars-ice-blue">
                Invitez vos amis et gagnez des récompenses exclusives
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
                <p className="text-sm text-gray-400 mb-1">Filleuls totaux</p>
                <p className="text-2xl font-bold text-purple-400">{totalReferrals}</p>
                <p className="text-xs text-gray-400">{confirmedReferrals} confirmés</p>
              </div>
              <div className="p-3 rounded-xl bg-purple-400/10 border border-purple-400/30">
                <Users className="w-6 h-6 text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-bottom-5" style={{ animationDelay: '100ms' }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-1">Récompenses gagnées</p>
                <p className="text-2xl font-bold text-blackwars-gold">{totalRewards}</p>
                <p className="text-xs text-blackwars-gold">Warcoins</p>
              </div>
              <div className="p-3 rounded-xl bg-blackwars-gold/10 border border-blackwars-gold/30">
                <Coins className="w-6 h-6 text-blackwars-gold" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-right-5" style={{ animationDelay: '200ms' }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-1">Prochain palier</p>
                <p className="text-2xl font-bold text-white">{confirmedReferrals}/{nextRewardAt}</p>
                <Progress value={(confirmedReferrals / nextRewardAt) * 100} className="mt-2 h-2" />
              </div>
              <div className="p-3 rounded-xl bg-blackwars-ice-blue/10 border border-blackwars-ice-blue/30">
                <Trophy className="w-6 h-6 text-blackwars-ice-blue" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Referral Link */}
        <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-left-5" style={{ animationDelay: '300ms' }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-purple-400">
              <Link className="w-5 h-5" />
              Votre Lien de Parrainage
            </CardTitle>
            <CardDescription>
              Partagez ce lien pour inviter vos amis
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-3">
              <Input
                value={referralLink}
                readOnly
                className="bg-blackwars-accent-dark border-blackwars-border-dark text-white"
              />
              <Button
                onClick={copyReferralLink}
                className="bg-blackwars-gold hover:bg-blackwars-gold/90 text-blackwars-dark"
              >
                <Copy className="w-4 h-4 mr-2" />
                Copier
              </Button>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-semibold text-white">Comment ça marche ?</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-blackwars-gold">1.</span>
                  <span>Partagez votre lien unique avec vos amis</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blackwars-gold">2.</span>
                  <span>Ils s'inscrivent via votre lien</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blackwars-gold">3.</span>
                  <span>Quand ils atteignent le niveau 10, vous gagnez 50 WC</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blackwars-gold">4.</span>
                  <span>Bonus supplémentaires aux paliers suivants !</span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Referrals List */}
        <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-right-5" style={{ animationDelay: '400ms' }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-blackwars-ice-blue">
              <Users className="w-5 h-5" />
              Mes Filleuls ({totalReferrals})
            </CardTitle>
            <CardDescription>
              Liste de vos filleuls et leur progression
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {referrals.map((referral, index) => (
                <div key={referral.id} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-blackwars-accent-dark border border-blackwars-border-dark">
                        <Users className="w-4 h-4 text-purple-400" />
                      </div>
                      
                      <div>
                        <p className="text-sm font-semibold text-white">{referral.username}</p>
                        <p className="text-xs text-gray-400">
                          Inscrit le {new Date(referral.joinDate).toLocaleDateString('fr-FR')}
                        </p>
                        <p className="text-xs text-blackwars-ice-blue">
                          Niveau {referral.level}
                        </p>
                      </div>
                    </div>
                    
                    <div className="text-right space-y-1">
                      <Badge className={`border ${getStatusColor(referral.status)}`}>
                        {referral.status === 'rewarded' && <CheckCircle className="w-3 h-3 mr-1" />}
                        {getStatusText(referral.status)}
                      </Badge>
                      {referral.reward > 0 && (
                        <p className="text-xs text-blackwars-gold font-semibold">
                          +{referral.reward} WC
                        </p>
                      )}
                    </div>
                  </div>
                  
                  {index < referrals.length - 1 && <Separator className="border-blackwars-border-dark" />}
                </div>
              ))}
            </div>
            
            {referrals.length === 0 && (
              <div className="text-center py-8">
                <Users className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400">Aucun filleul pour le moment</p>
                <p className="text-sm text-gray-500">Partagez votre lien pour commencer !</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Reward Tiers */}
      <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-bottom-5" style={{ animationDelay: '500ms' }}>
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-blackwars-gold">
            <Trophy className="w-5 h-5" />
            Paliers de Récompenses
          </CardTitle>
          <CardDescription>
            Débloquez des récompenses exclusives en parrainant plus d'amis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {rewardTiers.map((tier, index) => (
              <div
                key={tier.referrals}
                className={`relative p-6 rounded-xl border-2 transition-all duration-300 ${
                  tier.unlocked
                    ? 'border-blackwars-gold bg-blackwars-gold/10 glow-gold-box'
                    : confirmedReferrals >= tier.referrals - 1
                    ? 'border-blackwars-ice-blue bg-blackwars-ice-blue/10'
                    : 'border-blackwars-border-dark bg-blackwars-accent-dark/50'
                }`}
              >
                {tier.unlocked && (
                  <div className="absolute -top-3 -right-3 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                )}
                
                <div className="text-center space-y-3">
                  <div className="text-3xl">{tier.icon}</div>
                  <div>
                    <h4 className={`font-bold ${tier.unlocked ? 'text-blackwars-gold' : 'text-white'}`}>
                      {tier.name}
                    </h4>
                    <p className="text-sm text-gray-400">
                      {tier.referrals} filleul{tier.referrals > 1 ? 's' : ''}
                    </p>
                  </div>
                  <div className={`p-2 rounded-lg ${
                    tier.unlocked ? 'bg-blackwars-gold/20' : 'bg-blackwars-accent-dark'
                  }`}>
                    <p className={`text-sm font-bold ${
                      tier.unlocked ? 'text-blackwars-gold' : 'text-white'
                    }`}>
                      +{tier.reward} WC
                    </p>
                  </div>
                  
                  {!tier.unlocked && confirmedReferrals < tier.referrals && (
                    <div className="text-xs text-gray-500">
                      {tier.referrals - confirmedReferrals} restant{tier.referrals - confirmedReferrals > 1 ? 's' : ''}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}