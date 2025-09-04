import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Progress } from "../ui/progress";
import { Separator } from "../ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { toast } from "sonner@2.0.3";
import { 
  Users, 
  Server, 
  Crown, 
  Swords, 
  Shield, 
  MapPin, 
  Clock, 
  Coins,
  RotateCcw,
  Navigation,
  Edit3,
  RefreshCw,
  Zap,
  Eye,
  Activity
} from "lucide-react";

interface Character {
  id: number;
  name: string;
  level: number;
  class: string;
  race: string;
  zone: string;
  playtime: string;
  gold: number;
  realm: string;
  guild?: string;
  isOnline: boolean;
  lastLogin: string;
  avatar: string;
  experience: { current: number; max: number };
}

export function ClientCharacters() {
  const [selectedRealm, setSelectedRealm] = useState("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState<{ type: string; character: Character | null }>({ type: '', character: null });

  // Mock data des personnages
  const characters: Character[] = [
    {
      id: 1,
      name: "Arthas",
      level: 80,
      class: "Paladin",
      race: "Humain",
      zone: "Icecrown Citadel",
      playtime: "15j 8h 23m",
      gold: 125430,
      realm: "Elendil",
      guild: "Knights of the Frozen Throne",
      isOnline: true,
      lastLogin: "En ligne",
      avatar: "https://images.unsplash.com/photo-1750092701416-174aaa737e55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwY2hhcmFjdGVyJTIwd2FycmlvciUyMG1hZ2V8ZW58MXx8fHwxNzU2ODQyODg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      experience: { current: 4850000, max: 4850000 }
    },
    {
      id: 2,
      name: "Jaina",
      level: 73,
      class: "Mage",
      race: "Humain",
      zone: "Dalaran",
      playtime: "8j 12h 45m",
      gold: 67890,
      realm: "Elendil",
      guild: "Kirin Tor",
      isOnline: false,
      lastLogin: "Il y a 2 heures",
      avatar: "https://images.unsplash.com/photo-1750092701416-174aaa737e55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwY2hhcmFjdGVyJTIwd2FycmlvciUyMG1hZ2V8ZW58MXx8fHwxNzU2ODQyODg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      experience: { current: 2950000, max: 3300000 }
    },
    {
      id: 3,
      name: "Thrall",
      level: 68,
      class: "Chaman",
      race: "Orc",
      zone: "Nagrand",
      playtime: "5j 6h 12m",
      gold: 34567,
      realm: "Arda",
      isOnline: false,
      lastLogin: "Il y a 1 jour",
      avatar: "https://images.unsplash.com/photo-1750092701416-174aaa737e55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwY2hhcmFjdGVyJTIwd2FycmlvciUyMG1hZ2V8ZW58MXx8fHwxNzU2ODQyODg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      experience: { current: 1850000, max: 2100000 }
    }
  ];

  const realms = [
    { id: "all", name: "Tous les royaumes" },
    { id: "elendil", name: "Elendil" },
    { id: "arda", name: "Arda" }
  ];

  const getClassColor = (characterClass: string) => {
    const colors: { [key: string]: string } = {
      'Paladin': 'text-pink-400 bg-pink-400/10 border-pink-400/30',
      'Mage': 'text-cyan-400 bg-cyan-400/10 border-cyan-400/30',
      'Chaman': 'text-blue-400 bg-blue-400/10 border-blue-400/30',
      'Guerrier': 'text-red-400 bg-red-400/10 border-red-400/30',
      'Voleur': 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30',
      'Prêtre': 'text-gray-300 bg-gray-300/10 border-gray-300/30',
      'Démoniste': 'text-purple-400 bg-purple-400/10 border-purple-400/30',
      'Chasseur': 'text-green-400 bg-green-400/10 border-green-400/30',
      'Druide': 'text-orange-400 bg-orange-400/10 border-orange-400/30'
    };
    return colors[characterClass] || 'text-gray-400 bg-gray-400/10 border-gray-400/30';
  };

  const filteredCharacters = selectedRealm === "all" 
    ? characters 
    : characters.filter(char => char.realm.toLowerCase() === selectedRealm);

  const handleAction = async (type: string, character: Character) => {
    setSelectedAction({ type, character });
    setIsDialogOpen(true);
  };

  const executeAction = async () => {
    const { type, character } = selectedAction;
    if (!character) return;

    // Simulation d'action
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    switch (type) {
      case 'unstuck':
        toast.success(`${character.name} a été téléporté avec succès !`);
        break;
      case 'reset-talents':
        toast.success(`Les talents de ${character.name} ont été réinitialisés !`);
        break;
      case 'rename':
        toast.success(`${character.name} peut maintenant être renommé en jeu !`);
        break;
    }
    
    setIsDialogOpen(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in-0 duration-500">
      {/* Header */}
      <Card className="glass-card border-blackwars-border-dark glow-ice-box">
        <CardHeader>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blackwars-ice-blue/20 rounded-xl border border-blackwars-ice-blue/30">
                <Users className="w-8 h-8 text-blackwars-ice-blue glow-ice" />
              </div>
              <div>
                <CardTitle className="text-2xl text-white">
                  Mes Personnages
                </CardTitle>
                <CardDescription className="text-blackwars-ice-blue">
                  Gérez vos héros et leurs paramètres
                </CardDescription>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Server className="w-4 h-4 text-blackwars-gold" />
                <Select value={selectedRealm} onValueChange={setSelectedRealm}>
                  <SelectTrigger className="w-48 bg-blackwars-accent-dark border-blackwars-border-dark text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-blackwars-card-dark border-blackwars-border-dark">
                    {realms.map((realm) => (
                      <SelectItem 
                        key={realm.id} 
                        value={realm.id}
                        className="text-white hover:bg-blackwars-accent-dark"
                      >
                        {realm.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Characters List */}
      <div className="grid gap-6">
        {filteredCharacters.map((character, index) => (
          <Card 
            key={character.id} 
            className="glass-card border-blackwars-border-dark glow-ice-box hover:scale-[1.02] transition-all duration-300 animate-in fade-in-0 slide-in-from-left-5"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Character Info */}
                <div className="flex items-center gap-4 flex-1">
                  <div className="relative">
                    <Avatar className="w-16 h-16 border-2 border-blackwars-gold">
                      <AvatarImage src={character.avatar} alt={character.name} />
                      <AvatarFallback className="bg-blackwars-accent-dark text-blackwars-gold text-lg">
                        {character.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-blackwars-card-dark ${
                      character.isOnline ? 'bg-green-500' : 'bg-gray-500'
                    }`}></div>
                  </div>
                  
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-bold text-white">{character.name}</h3>
                      <Badge className={`border ${getClassColor(character.class)}`}>
                        {character.class}
                      </Badge>
                      {character.guild && (
                        <Badge className="border border-blackwars-gold/30 bg-blackwars-gold/10 text-blackwars-gold">
                          <Crown className="w-3 h-3 mr-1" />
                          {character.guild}
                        </Badge>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center gap-2 text-gray-300">
                        <Zap className="w-4 h-4 text-blackwars-gold" />
                        <span>Niveau {character.level}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-300">
                        <MapPin className="w-4 h-4 text-blackwars-ice-blue" />
                        <span>{character.zone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-300">
                        <Clock className="w-4 h-4 text-green-400" />
                        <span>{character.playtime}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-300">
                        <Coins className="w-4 h-4 text-yellow-400" />
                        <span>{character.gold.toLocaleString()}g</span>
                      </div>
                    </div>
                    
                    {character.level < 80 && (
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs text-gray-400">
                          <span>XP: {character.experience.current.toLocaleString()}</span>
                          <span>{character.experience.max.toLocaleString()}</span>
                        </div>
                        <Progress 
                          value={(character.experience.current / character.experience.max) * 100} 
                          className="h-2"
                        />
                      </div>
                    )}
                    
                    <div className="flex items-center gap-4 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <Server className="w-3 h-3" />
                        {character.realm}
                      </span>
                      <span className="flex items-center gap-1">
                        <Activity className="w-3 h-3" />
                        {character.lastLogin}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col lg:flex-row gap-3 lg:items-center">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleAction('unstuck', character)}
                    className="border-green-500/30 text-green-400 hover:bg-green-500/10 flex items-center gap-2"
                  >
                    <Navigation className="w-4 h-4" />
                    Unstuck
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleAction('reset-talents', character)}
                    className="border-blue-500/30 text-blue-400 hover:bg-blue-500/10 flex items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Reset Talents
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleAction('rename', character)}
                    className="border-purple-500/30 text-purple-400 hover:bg-purple-500/10 flex items-center gap-2"
                  >
                    <Edit3 className="w-4 h-4" />
                    Rename
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredCharacters.length === 0 && (
        <Card className="glass-card border-blackwars-border-dark text-center py-12">
          <CardContent>
            <Users className="w-16 h-16 text-gray-500 mx-auto mb-4" />
            <h3 className="text-xl text-white mb-2">Aucun personnage trouvé</h3>
            <p className="text-gray-400 mb-6">
              {selectedRealm === "all" 
                ? "Vous n'avez pas encore de personnages sur ce serveur."
                : "Aucun personnage trouvé sur ce royaume."
              }
            </p>
          </CardContent>
        </Card>
      )}

      {/* Action Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-blackwars-card-dark border-blackwars-border-dark">
          <DialogHeader>
            <DialogTitle className="text-white">
              {selectedAction.type === 'unstuck' && 'Débloquer le personnage'}
              {selectedAction.type === 'reset-talents' && 'Réinitialiser les talents'}
              {selectedAction.type === 'rename' && 'Renommer le personnage'}
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              {selectedAction.type === 'unstuck' && 'Téléporter votre personnage à un endroit sûr si il est bloqué.'}
              {selectedAction.type === 'reset-talents' && 'Réinitialiser tous les points de talents de votre personnage.'}
              {selectedAction.type === 'rename' && 'Permettre de renommer votre personnage lors de la prochaine connexion.'}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            {selectedAction.character && (
              <div className="flex items-center gap-3 p-4 bg-blackwars-accent-dark rounded-lg border border-blackwars-border-dark">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={selectedAction.character.avatar} alt={selectedAction.character.name} />
                  <AvatarFallback className="bg-blackwars-accent-dark text-blackwars-gold">
                    {selectedAction.character.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-semibold text-white">{selectedAction.character.name}</h4>
                  <p className="text-sm text-gray-400">
                    {selectedAction.character.class} Niveau {selectedAction.character.level} - {selectedAction.character.realm}
                  </p>
                </div>
              </div>
            )}
            
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                onClick={() => setIsDialogOpen(false)}
                className="flex-1 border-blackwars-border-dark text-white hover:bg-blackwars-accent-dark"
              >
                Annuler
              </Button>
              <Button 
                onClick={executeAction}
                className="flex-1 bg-blackwars-gold hover:bg-blackwars-gold/90 text-blackwars-dark"
              >
                Confirmer
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}