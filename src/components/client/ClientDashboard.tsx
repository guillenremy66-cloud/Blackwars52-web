import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import { Separator } from "../ui/separator";
import { 
  Server, 
  Users, 
  Coins, 
  Vote, 
  ShoppingBag, 
  Clock, 
  TrendingUp,
  Activity,
  Crown,
  Swords,
  Shield,
  Zap
} from "lucide-react";

interface UserInfo {
  username: string;
  avatar: string;
  warcoins: number;
  votePoints: number;
  status: string;
  lastLogin: string;
}

interface ClientDashboardProps {
  userInfo: UserInfo;
}

export function ClientDashboard({ userInfo }: ClientDashboardProps) {
  // Mock data pour le dashboard
  const serverStatus = [
    {
      name: "Elendil",
      status: "online" as const,
      players: 847,
      maxPlayers: 1200,
      uptime: "99.8%"
    },
    {
      name: "Arda",
      status: "online" as const,
      players: 234,
      maxPlayers: 600,
      uptime: "99.9%"
    },
    {
      name: "PvP Arena",
      status: "maintenance" as const,
      players: 0,
      maxPlayers: 300,
      uptime: "Maintenance"
    }
  ];

  const recentActivity = [
    {
      id: 1,
      type: "purchase",
      description: "Achat de Mount Invincible",
      amount: -500,
      currency: "WC",
      timestamp: "Il y a 2 heures",
      icon: ShoppingBag,
      color: "text-purple-400"
    },
    {
      id: 2,
      type: "vote",
      description: "Vote sur TopG",
      amount: +25,
      currency: "VP",
      timestamp: "Il y a 4 heures",
      icon: Vote,
      color: "text-green-400"
    },
    {
      id: 3,
      type: "referral",
      description: "Parrainage réussi - Jaina52",
      amount: +100,
      currency: "WC",
      timestamp: "Il y a 1 jour",
      icon: Crown,
      color: "text-blackwars-gold"
    },
    {
      id: 4,
      type: "vote",
      description: "Vote sur XtremeTop100",
      amount: +25,
      currency: "VP",
      timestamp: "Il y a 1 jour",
      icon: Vote,
      color: "text-green-400"
    },
    {
      id: 5,
      type: "purchase",
      description: "Achat de Boost XP x2",
      amount: -200,
      currency: "WC",
      timestamp: "Il y a 2 jours",
      icon: ShoppingBag,
      color: "text-purple-400"
    }
  ];

  const quickStats = [
    {
      title: "Warcoins",
      value: userInfo.warcoins.toLocaleString(),
      change: "+150",
      changeType: "positive" as const,
      icon: Coins,
      color: "text-blackwars-gold",
      bgColor: "bg-blackwars-gold/10",
      borderColor: "border-blackwars-gold/30"
    },
    {
      title: "Points de Vote",
      value: userInfo.votePoints.toString(),
      change: "+25",
      changeType: "positive" as const,
      icon: Vote,
      color: "text-blackwars-ice-blue",
      bgColor: "bg-blackwars-ice-blue/10",
      borderColor: "border-blackwars-ice-blue/30"
    },
    {
      title: "Temps de jeu",
      value: "127h",
      change: "+8h",
      changeType: "positive" as const,
      icon: Clock,
      color: "text-green-400",
      bgColor: "bg-green-400/10",
      borderColor: "border-green-400/30"
    },
    {
      title: "Filleuls",
      value: "3",
      change: "+1",
      changeType: "positive" as const,
      icon: Users,
      color: "text-purple-400",
      bgColor: "bg-purple-400/10",
      borderColor: "border-purple-400/30"
    }
  ];

  const getServerStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'text-green-400 bg-green-400/10 border-green-400/30';
      case 'maintenance': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30';
      case 'offline': return 'text-red-400 bg-red-400/10 border-red-400/30';
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/30';
    }
  };

  const getServerStatusText = (status: string) => {
    switch (status) {
      case 'online': return 'En ligne';
      case 'maintenance': return 'Maintenance';
      case 'offline': return 'Hors ligne';
      default: return 'Inconnu';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in-0 duration-500">
      {/* Welcome Section */}
      <Card className="glass-card border-blackwars-border-dark glow-ice-box">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blackwars-gold/20 rounded-xl border border-blackwars-gold/30">
              <Activity className="w-8 h-8 text-blackwars-gold glow-gold" />
            </div>
            <div>
              <CardTitle className="text-2xl text-white">
                Bienvenue, {userInfo.username} !
              </CardTitle>
              <CardDescription className="text-blackwars-ice-blue">
                Dernière connexion : {userInfo.lastLogin}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card 
              key={stat.title} 
              className={`glass-card border-blackwars-border-dark glow-ice-box hover:scale-105 transition-all duration-300 animate-in fade-in-0 slide-in-from-bottom-5`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <TrendingUp className="w-3 h-3 text-green-400" />
                      <span className="text-xs text-green-400">{stat.change}</span>
                    </div>
                  </div>
                  <div className={`p-3 rounded-xl ${stat.bgColor} border ${stat.borderColor}`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Server Status */}
        <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-left-5" style={{ animationDelay: '200ms' }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-blackwars-ice-blue">
              <Server className="w-5 h-5" />
              État des Royaumes
            </CardTitle>
            <CardDescription>
              Statut en temps réel des serveurs de jeu
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {serverStatus.map((server, index) => (
              <div key={server.name} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Server className="w-5 h-5 text-blackwars-gold" />
                      <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${
                        server.status === 'online' ? 'bg-green-400' : 
                        server.status === 'maintenance' ? 'bg-yellow-400' : 'bg-red-400'
                      }`}></div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">{server.name}</h4>
                      <Badge className={`border ${getServerStatusColor(server.status)}`}>
                        {getServerStatusText(server.status)}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-sm text-white">{server.players}/{server.maxPlayers}</p>
                    <p className="text-xs text-gray-400">Uptime: {server.uptime}</p>
                  </div>
                </div>
                
                {server.status === 'online' && (
                  <Progress 
                    value={(server.players / server.maxPlayers) * 100} 
                    className="h-2"
                  />
                )}
                
                {index < serverStatus.length - 1 && <Separator className="border-blackwars-border-dark" />}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-right-5" style={{ animationDelay: '300ms' }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-blackwars-gold">
              <Activity className="w-5 h-5" />
              Activité Récente
            </CardTitle>
            <CardDescription>
              Vos dernières opérations et actions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => {
                const Icon = activity.icon;
                return (
                  <div key={activity.id} className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-blackwars-accent-dark border border-blackwars-border-dark`}>
                        <Icon className={`w-4 h-4 ${activity.color}`} />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-white truncate">{activity.description}</p>
                        <p className="text-xs text-gray-400">{activity.timestamp}</p>
                      </div>
                      
                      <div className="text-right">
                        <p className={`text-sm font-semibold ${
                          activity.amount > 0 ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {activity.amount > 0 ? '+' : ''}{activity.amount} {activity.currency}
                        </p>
                      </div>
                    </div>
                    
                    {index < recentActivity.length - 1 && <Separator className="border-blackwars-border-dark" />}
                  </div>
                );
              })}
            </div>
            
            <Separator className="border-blackwars-border-dark my-4" />
            
            <Button variant="outline" className="w-full border-blackwars-border-dark text-blackwars-ice-blue hover:bg-blackwars-ice-blue hover:text-blackwars-dark">
              Voir l'historique complet
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-bottom-5" style={{ animationDelay: '400ms' }}>
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-white">
            <Zap className="w-5 h-5 text-blackwars-gold" />
            Actions Rapides
          </CardTitle>
          <CardDescription>
            Accès direct aux fonctionnalités les plus utilisées
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button className="bg-blackwars-gold hover:bg-blackwars-gold/90 text-blackwars-dark glow-gold-box h-auto p-4 flex-col gap-2">
              <ShoppingBag className="w-6 h-6" />
              <span>Boutique</span>
            </Button>
            
            <Button className="bg-blackwars-ice-blue hover:bg-blackwars-ice-blue/90 text-blackwars-dark glow-ice-box h-auto p-4 flex-col gap-2">
              <Vote className="w-6 h-6" />
              <span>Voter</span>
            </Button>
            
            <Button variant="outline" className="border-blackwars-border-dark text-white hover:bg-blackwars-accent-dark h-auto p-4 flex-col gap-2">
              <Swords className="w-6 h-6" />
              <span>Personnages</span>
            </Button>
            
            <Button variant="outline" className="border-blackwars-border-dark text-white hover:bg-blackwars-accent-dark h-auto p-4 flex-col gap-2">
              <Shield className="w-6 h-6" />
              <span>Support</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}