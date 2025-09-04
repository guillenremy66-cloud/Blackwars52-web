import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Separator } from "../ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { toast } from "sonner@2.0.3";
import { 
  Settings, 
  User, 
  Shield, 
  Link, 
  Gamepad2, 
  Eye, 
  EyeOff, 
  Save,
  Monitor,
  Smartphone,
  Globe,
  AlertTriangle,
  CheckCircle,
  X,
  MessageSquare
} from "lucide-react";

interface UserInfo {
  username: string;
  avatar: string;
  warcoins: number;
  votePoints: number;
  status: string;
  lastLogin: string;
}

interface ClientSettingsProps {
  userInfo: UserInfo;
}

export function ClientSettings({ userInfo }: ClientSettingsProps) {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  // Mock connected accounts
  const connectedAccounts = [
    { id: 'google', name: 'Google', email: 'arthas@gmail.com', connected: true },
    { id: 'discord', name: 'Discord', username: 'Arthas#1234', connected: true },
    { id: 'facebook', name: 'Facebook', email: '', connected: false }
  ];

  // Mock game accounts
  const gameAccounts = [
    { id: 1, username: 'Arthas52', realm: 'Elendil', isDefault: true, created: '2024-12-15' },
    { id: 2, username: 'Jaina_Mage', realm: 'Arda', isDefault: false, created: '2025-01-05' }
  ];

  // Mock active sessions
  const activeSessions = [
    { 
      id: 1, 
      device: 'Chrome sur Windows', 
      location: 'Paris, France', 
      lastActive: '2025-01-13 15:30',
      current: true 
    },
    { 
      id: 2, 
      device: 'Firefox sur Android', 
      location: 'Paris, France', 
      lastActive: '2025-01-12 22:15',
      current: false 
    }
  ];

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success("Profil mis à jour avec succès !");
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success("Mot de passe modifié avec succès !");
  };

  const handleConnectAccount = (provider: string) => {
    toast.success(`Redirection vers ${provider}...`);
  };

  const handleDisconnectAccount = (provider: string) => {
    toast.success(`Compte ${provider} déconnecté !`);
  };

  const handleTerminateSession = (sessionId: number) => {
    toast.success("Session terminée !");
  };

  return (
    <div className="space-y-8 animate-in fade-in-0 duration-500">
      {/* Header */}
      <Card className="glass-card border-blackwars-border-dark glow-ice-box">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blackwars-gold/20 rounded-xl border border-blackwars-gold/30">
              <Settings className="w-8 h-8 text-blackwars-gold glow-gold" />
            </div>
            <div>
              <CardTitle className="text-2xl text-white">
                Paramètres du Compte
              </CardTitle>
              <CardDescription className="text-blackwars-ice-blue">
                Gérez votre profil, sécurité et préférences
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profile Settings */}
        <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-left-5">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-blackwars-ice-blue">
              <User className="w-5 h-5" />
              Informations Personnelles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleProfileUpdate} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-white">Nom d'utilisateur</Label>
                <Input
                  id="username"
                  defaultValue={userInfo.username}
                  className="bg-blackwars-accent-dark border-blackwars-border-dark text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-white">Adresse email</Label>
                <Input
                  id="email"
                  type="email"
                  defaultValue="arthas@icecrown.com"
                  className="bg-blackwars-accent-dark border-blackwars-border-dark text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="avatar" className="text-white">URL de l'avatar</Label>
                <Input
                  id="avatar"
                  placeholder="https://example.com/avatar.jpg"
                  className="bg-blackwars-accent-dark border-blackwars-border-dark text-white"
                />
              </div>

              <div className="flex items-center justify-between p-4 bg-blackwars-accent-dark rounded-lg border border-blackwars-border-dark">
                <div>
                  <h4 className="text-white font-medium">Notifications par email</h4>
                  <p className="text-sm text-gray-400">Recevoir les actualités et événements</p>
                </div>
                <Switch
                  checked={emailNotifications}
                  onCheckedChange={setEmailNotifications}
                />
              </div>

              <Button type="submit" className="w-full bg-blackwars-gold hover:bg-blackwars-gold/90 text-blackwars-dark">
                <Save className="w-4 h-4 mr-2" />
                Sauvegarder
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-right-5" style={{ animationDelay: '100ms' }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-red-400">
              <Shield className="w-5 h-5" />
              Sécurité
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handlePasswordChange} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="current-password" className="text-white">Mot de passe actuel</Label>
                <div className="relative">
                  <Input
                    id="current-password"
                    type={showCurrentPassword ? "text" : "password"}
                    className="bg-blackwars-accent-dark border-blackwars-border-dark text-white pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                  >
                    {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="new-password" className="text-white">Nouveau mot de passe</Label>
                <div className="relative">
                  <Input
                    id="new-password"
                    type={showNewPassword ? "text" : "password"}
                    className="bg-blackwars-accent-dark border-blackwars-border-dark text-white pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                  >
                    {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm-password" className="text-white">Confirmer le mot de passe</Label>
                <div className="relative">
                  <Input
                    id="confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    className="bg-blackwars-accent-dark border-blackwars-border-dark text-white pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-blackwars-accent-dark rounded-lg border border-blackwars-border-dark">
                <div>
                  <h4 className="text-white font-medium">Authentification à deux facteurs</h4>
                  <p className="text-sm text-gray-400">Sécurité renforcée pour votre compte</p>
                </div>
                <Switch
                  checked={twoFactorEnabled}
                  onCheckedChange={setTwoFactorEnabled}
                />
              </div>

              <Button type="submit" className="w-full bg-red-500 hover:bg-red-500/90 text-white">
                Changer le mot de passe
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Connected Accounts */}
      <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-bottom-5" style={{ animationDelay: '200ms' }}>
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-purple-400">
            <Link className="w-5 h-5" />
            Comptes Liés
          </CardTitle>
          <CardDescription>
            Connectez vos comptes sociaux pour une connexion rapide
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {connectedAccounts.map((account) => (
              <div key={account.id} className="flex items-center justify-between p-4 bg-blackwars-accent-dark rounded-lg border border-blackwars-border-dark">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blackwars-card-dark rounded-lg">
                    {account.id === 'google' && <Globe className="w-5 h-5 text-red-400" />}
                    {account.id === 'discord' && <MessageSquare className="w-5 h-5 text-indigo-400" />}
                    {account.id === 'facebook' && <Globe className="w-5 h-5 text-blue-400" />}
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{account.name}</h4>
                    <p className="text-sm text-gray-400">
                      {account.connected ? (account.email || account.username) : 'Non connecté'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {account.connected && (
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Connecté
                    </Badge>
                  )}
                  <Button
                    size="sm"
                    variant={account.connected ? "destructive" : "outline"}
                    onClick={() => account.connected ? handleDisconnectAccount(account.name) : handleConnectAccount(account.name)}
                    className={account.connected ? "" : "border-blackwars-border-dark text-white hover:bg-blackwars-accent-dark"}
                  >
                    {account.connected ? 'Déconnecter' : 'Connecter'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Game Accounts */}
      <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-left-5" style={{ animationDelay: '300ms' }}>
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-blackwars-gold">
            <Gamepad2 className="w-5 h-5" />
            Comptes de Jeu
          </CardTitle>
          <CardDescription>
            Gérez vos comptes World of Warcraft sur nos royaumes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {gameAccounts.map((account) => (
              <div key={account.id} className="flex items-center justify-between p-4 bg-blackwars-accent-dark rounded-lg border border-blackwars-border-dark">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blackwars-gold/20 rounded-lg">
                    <Gamepad2 className="w-5 h-5 text-blackwars-gold" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{account.username}</h4>
                    <p className="text-sm text-gray-400">
                      Royaume {account.realm} • Créé le {new Date(account.created).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {account.isDefault && (
                    <Badge className="bg-blackwars-gold/20 text-blackwars-gold border-blackwars-gold/30">
                      Par défaut
                    </Badge>
                  )}
                  <Button size="sm" variant="outline" className="border-blackwars-border-dark text-white hover:bg-blackwars-accent-dark">
                    Reset MdP
                  </Button>
                </div>
              </div>
            ))}
            
            <Button className="w-full bg-blackwars-ice-blue hover:bg-blackwars-ice-blue/90 text-blackwars-dark">
              Créer un nouveau compte de jeu
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Active Sessions */}
      <Card className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 slide-in-from-right-5" style={{ animationDelay: '400ms' }}>
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-blackwars-ice-blue">
            <Monitor className="w-5 h-5" />
            Sessions Actives
          </CardTitle>
          <CardDescription>
            Gérez vos connexions actives pour sécuriser votre compte
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {activeSessions.map((session) => (
              <div key={session.id} className="flex items-center justify-between p-4 bg-blackwars-accent-dark rounded-lg border border-blackwars-border-dark">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blackwars-ice-blue/20 rounded-lg">
                    {session.device.includes('Android') || session.device.includes('iOS') ? (
                      <Smartphone className="w-5 h-5 text-blackwars-ice-blue" />
                    ) : (
                      <Monitor className="w-5 h-5 text-blackwars-ice-blue" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{session.device}</h4>
                    <p className="text-sm text-gray-400">
                      {session.location} • {new Date(session.lastActive).toLocaleString('fr-FR')}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {session.current ? (
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      Session actuelle
                    </Badge>
                  ) : (
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleTerminateSession(session.id)}
                    >
                      <X className="w-4 h-4 mr-2" />
                      Terminer
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="glass-card border-red-500/30 bg-red-500/5 animate-in fade-in-0 slide-in-from-bottom-5" style={{ animationDelay: '500ms' }}>
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-red-400">
            <AlertTriangle className="w-5 h-5" />
            Zone de Danger
          </CardTitle>
          <CardDescription className="text-red-300">
            Actions irréversibles - Procédez avec prudence
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-red-500/10 rounded-lg border border-red-500/30">
              <h4 className="text-red-400 font-medium mb-2">Supprimer le compte</h4>
              <p className="text-sm text-gray-300 mb-4">
                Cette action supprimera définitivement votre compte et toutes vos données associées.
              </p>
              <Button
                variant="destructive"
                onClick={() => setIsDeleteDialogOpen(true)}
              >
                Supprimer le compte
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Delete Account Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="bg-blackwars-card-dark border-red-500/30">
          <DialogHeader>
            <DialogTitle className="text-red-400 flex items-center gap-3">
              <AlertTriangle className="w-5 h-5" />
              Supprimer le compte
            </DialogTitle>
            <DialogDescription className="text-gray-300">
              Cette action est irréversible. Tous vos personnages, achats et données seront perdus.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="p-4 bg-red-500/10 rounded-lg border border-red-500/30">
              <p className="text-sm text-red-300">
                Pour confirmer, tapez "<strong>SUPPRIMER</strong>" dans le champ ci-dessous :
              </p>
              <Input
                placeholder="SUPPRIMER"
                className="mt-3 bg-blackwars-accent-dark border-red-500/30 text-white"
              />
            </div>
            
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setIsDeleteDialogOpen(false)}
                className="flex-1 border-blackwars-border-dark text-white hover:bg-blackwars-accent-dark"
              >
                Annuler
              </Button>
              <Button variant="destructive" className="flex-1">
                Supprimer définitivement
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}