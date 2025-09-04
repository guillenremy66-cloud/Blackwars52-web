import { useState } from "react";
import { Server, Power, RefreshCw, AlertTriangle, CheckCircle, Users, Activity, Database } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { toast } from "sonner@2.0.3";

interface ServerStatus {
  name: string;
  status: 'online' | 'offline' | 'maintenance' | 'error';
  uptime: string;
  players: number;
  maxPlayers: number;
  cpu: number;
  memory: number;
  lastRestart: string;
}

export function AdminServer() {
  const [servers, setServers] = useState<ServerStatus[]>([
    {
      name: 'Auth Server',
      status: 'online',
      uptime: '5d 12h 30m',
      players: 0,
      maxPlayers: 0,
      cpu: 15,
      memory: 45,
      lastRestart: '2025-01-10 14:30'
    },
    {
      name: 'World Server',
      status: 'online',
      uptime: '5d 12h 25m',
      players: 247,
      maxPlayers: 1000,
      cpu: 68,
      memory: 72,
      lastRestart: '2025-01-10 14:35'
    },
    {
      name: 'Database Server',
      status: 'online',
      uptime: '12d 8h 15m',
      players: 0,
      maxPlayers: 0,
      cpu: 25,
      memory: 55,
      lastRestart: '2025-01-03 09:00'
    }
  ]);

  const [isRestarting, setIsRestarting] = useState<string | null>(null);

  const handleServerAction = async (serverName: string, action: 'start' | 'stop' | 'restart') => {
    setIsRestarting(serverName);
    
    // Simulation d'une action serveur
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setServers(servers.map(server => {
      if (server.name === serverName) {
        switch (action) {
          case 'start':
            return { ...server, status: 'online' as const };
          case 'stop':
            return { ...server, status: 'offline' as const };
          case 'restart':
            return { 
              ...server, 
              status: 'online' as const,
              uptime: '0d 0h 0m',
              lastRestart: new Date().toLocaleString()
            };
        }
      }
      return server;
    }));
    
    setIsRestarting(null);
    toast.success(`${serverName} - Action ${action} exécutée avec succès`);
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'online':
        return { color: 'text-green-400', bg: 'bg-green-900/20', icon: CheckCircle, label: 'En ligne' };
      case 'offline':
        return { color: 'text-red-400', bg: 'bg-red-900/20', icon: AlertTriangle, label: 'Hors ligne' };
      case 'maintenance':
        return { color: 'text-yellow-400', bg: 'bg-yellow-900/20', icon: RefreshCw, label: 'Maintenance' };
      case 'error':
        return { color: 'text-red-400', bg: 'bg-red-900/20', icon: AlertTriangle, label: 'Erreur' };
      default:
        return { color: 'text-gray-400', bg: 'bg-gray-900/20', icon: Server, label: 'Inconnu' };
    }
  };

  const getTotalPlayers = () => servers.reduce((total, server) => total + server.players, 0);

  return (
    <div className="space-y-6">
      <Card className="glass-card border-blackwars-border-dark">
        <CardHeader>
          <CardTitle className="text-blackwars-gold">Contrôle des Serveurs</CardTitle>
          <CardDescription className="text-blackwars-ice-blue">
            Gérez et surveillez l'état de vos serveurs Blackwars52
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Vue d'ensemble */}
          <div className="grid gap-4 md:grid-cols-3 mb-8">
            <Card className="glass-card border-blackwars-border-dark">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-blackwars-gold">
                  Joueurs en ligne
                </CardTitle>
                <Users className="h-4 w-4 text-blackwars-gold" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">{getTotalPlayers()}</div>
                <p className="text-xs text-gray-400">
                  {servers.filter(s => s.status === 'online').length} serveurs actifs
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card border-blackwars-border-dark">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-blackwars-gold">
                  Temps de fonctionnement
                </CardTitle>
                <Activity className="h-4 w-4 text-blackwars-gold" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">99.8%</div>
                <p className="text-xs text-gray-400">
                  Dernières 30 jours
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card border-blackwars-border-dark">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-blackwars-gold">
                  Statut général
                </CardTitle>
                <Server className="h-4 w-4 text-blackwars-gold" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-400">Optimal</div>
                <p className="text-xs text-gray-400">
                  Tous les services fonctionnent
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Alerte si nécessaire */}
          {servers.some(s => s.cpu > 80 || s.memory > 85) && (
            <Alert className="mb-6 border-yellow-600 bg-yellow-900/20">
              <AlertTriangle className="h-4 w-4 text-yellow-400" />
              <AlertTitle className="text-yellow-400">Attention aux ressources</AlertTitle>
              <AlertDescription className="text-yellow-300">
                Certains serveurs approchent de leurs limites de ressources. Surveillez les performances.
              </AlertDescription>
            </Alert>
          )}

          {/* Liste des serveurs */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-white">État des serveurs</h3>
            
            {servers.map((server) => {
              const statusInfo = getStatusInfo(server.status);
              const StatusIcon = statusInfo.icon;
              
              return (
                <Card key={server.name} className="glass-card border-blackwars-border-dark">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${statusInfo.bg}`}>
                          <StatusIcon className={`w-5 h-5 ${statusInfo.color}`} />
                        </div>
                        <div>
                          <h4 className="text-lg font-medium text-white">{server.name}</h4>
                          <Badge variant="secondary" className={`${statusInfo.bg} ${statusInfo.color}`}>
                            {statusInfo.label}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        {server.status === 'offline' ? (
                          <Button
                            onClick={() => handleServerAction(server.name, 'start')}
                            disabled={isRestarting === server.name}
                            className="bg-green-600 hover:bg-green-700 text-white"
                          >
                            <Power className="w-4 h-4 mr-2" />
                            Démarrer
                          </Button>
                        ) : (
                          <>
                            <Button
                              onClick={() => handleServerAction(server.name, 'restart')}
                              disabled={isRestarting === server.name}
                              className="bg-blackwars-gold text-blackwars-dark hover:bg-blackwars-gold/90"
                            >
                              {isRestarting === server.name ? (
                                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                              ) : (
                                <RefreshCw className="w-4 h-4 mr-2" />
                              )}
                              Redémarrer
                            </Button>
                            <Button
                              onClick={() => handleServerAction(server.name, 'stop')}
                              disabled={isRestarting === server.name}
                              variant="destructive"
                            >
                              <Power className="w-4 h-4 mr-2" />
                              Arrêter
                            </Button>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                      <div>
                        <Label className="text-sm text-gray-400">Temps de fonctionnement</Label>
                        <p className="text-white font-medium">{server.uptime}</p>
                      </div>
                      
                      {server.name === 'World Server' && (
                        <div>
                          <Label className="text-sm text-gray-400">Joueurs</Label>
                          <p className="text-blackwars-ice-blue font-medium">
                            {server.players}/{server.maxPlayers}
                          </p>
                        </div>
                      )}
                      
                      <div>
                        <Label className="text-sm text-gray-400">CPU</Label>
                        <div className="flex items-center gap-2 mt-1">
                          <Progress 
                            value={server.cpu} 
                            className="flex-1"
                          />
                          <span className={`text-sm ${server.cpu > 80 ? 'text-red-400' : 'text-white'}`}>
                            {server.cpu}%
                          </span>
                        </div>
                      </div>
                      
                      <div>
                        <Label className="text-sm text-gray-400">Mémoire</Label>
                        <div className="flex items-center gap-2 mt-1">
                          <Progress 
                            value={server.memory} 
                            className="flex-1"
                          />
                          <span className={`text-sm ${server.memory > 85 ? 'text-red-400' : 'text-white'}`}>
                            {server.memory}%
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-blackwars-border-dark">
                      <p className="text-sm text-gray-400">
                        Dernier redémarrage: <span className="text-white">{server.lastRestart}</span>
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Actions rapides */}
          <Card className="glass-card border-blackwars-border-dark mt-6">
            <CardHeader>
              <CardTitle className="text-blackwars-gold">Actions rapides</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <Button
                  onClick={() => {
                    servers.forEach(server => {
                      if (server.status === 'online') {
                        handleServerAction(server.name, 'restart');
                      }
                    });
                  }}
                  className="bg-blackwars-ice-blue text-blackwars-dark hover:bg-blackwars-ice-blue/90"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Redémarrer tous les serveurs
                </Button>
                
                <Button
                  onClick={() => {
                    toast.success("Maintenance programmée pour 03:00");
                  }}
                  variant="outline"
                  className="border-blackwars-border-dark text-white hover:bg-blackwars-accent-dark"
                >
                  <Database className="w-4 h-4 mr-2" />
                  Programmer une maintenance
                </Button>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}