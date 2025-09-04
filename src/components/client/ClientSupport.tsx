import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Separator } from "../ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { toast } from "sonner@2.0.3";
import { 
  Headphones, 
  Plus, 
  MessageSquare, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  X, 
  Send,
  Paperclip,
  User,
  Calendar
} from "lucide-react";

interface Ticket {
  id: number;
  title: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  createdAt: string;
  lastResponse: string;
  messages: TicketMessage[];
}

interface TicketMessage {
  id: number;
  author: string;
  content: string;
  timestamp: string;
  isStaff: boolean;
}

export function ClientSupport() {
  const [tickets] = useState<Ticket[]>([
    {
      id: 1,
      title: "Problème de connexion au serveur",
      category: "technique",
      priority: "high",
      status: "in-progress",
      createdAt: "2025-01-12",
      lastResponse: "2025-01-13 10:30",
      messages: [
        {
          id: 1,
          author: "Arthas52",
          content: "Bonjour, impossible de me connecter depuis ce matin. J'ai un message d'erreur 'Connection failed'.",
          timestamp: "2025-01-12 14:30",
          isStaff: false
        },
        {
          id: 2,
          author: "GM_Uther",
          content: "Bonjour ! Nous avons identifié le problème. Pouvez-vous essayer de vider votre cache WTF et redémarrer le jeu ?",
          timestamp: "2025-01-13 10:30",
          isStaff: true
        }
      ]
    },
    {
      id: 2,
      title: "Achat non reçu - Mount Invincible",
      category: "boutique",
      priority: "medium",
      status: "resolved",
      createdAt: "2025-01-10",
      lastResponse: "2025-01-11 16:45",
      messages: [
        {
          id: 3,
          author: "Arthas52",
          content: "J'ai acheté Invincible mais je ne l'ai pas reçu en jeu.",
          timestamp: "2025-01-10 20:15",
          isStaff: false
        },
        {
          id: 4,
          author: "GM_Jaina",
          content: "Ticket résolu ! La monture a été ajoutée à votre collection. Merci de votre patience.",
          timestamp: "2025-01-11 16:45",
          isStaff: true
        }
      ]
    }
  ]);

  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newMessage, setNewMessage] = useState("");

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'high': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'low': return 'bg-green-500/20 text-green-400 border-green-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'in-progress': return 'bg-blackwars-gold/20 text-blackwars-gold border-blackwars-gold/30';
      case 'resolved': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'closed': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'open': return 'Ouvert';
      case 'in-progress': return 'En cours';
      case 'resolved': return 'Résolu';
      case 'closed': return 'Fermé';
      default: return status;
    }
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'critical': return 'Critique';
      case 'high': return 'Élevée';
      case 'medium': return 'Moyenne';
      case 'low': return 'Faible';
      default: return priority;
    }
  };

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success("Ticket créé avec succès !");
    setIsCreateDialogOpen(false);
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedTicket) return;
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast.success("Message envoyé !");
    setNewMessage("");
  };

  return (
    <div className="space-y-8 animate-in fade-in-0 duration-500">
      {/* Header */}
      <Card className="glass-card border-blackwars-border-dark glow-ice-box">
        <CardHeader>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blackwars-ice-blue/20 rounded-xl border border-blackwars-ice-blue/30">
                <Headphones className="w-8 h-8 text-blackwars-ice-blue glow-ice" />
              </div>
              <div>
                <CardTitle className="text-2xl text-white">
                  Support & Tickets
                </CardTitle>
                <CardDescription className="text-blackwars-ice-blue">
                  Obtenez de l'aide pour vos problèmes techniques ou questions
                </CardDescription>
              </div>
            </div>
            
            <Button
              onClick={() => setIsCreateDialogOpen(true)}
              className="bg-blackwars-gold hover:bg-blackwars-gold/90 text-blackwars-dark"
            >
              <Plus className="w-4 h-4 mr-2" />
              Nouveau Ticket
            </Button>
          </div>
        </CardHeader>
      </Card>

      {selectedTicket ? (
        /* Ticket Detail View */
        <div className="space-y-6">
          <Card className="glass-card border-blackwars-border-dark glow-ice-box">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedTicket(null)}
                      className="text-blackwars-ice-blue hover:text-white hover:bg-blackwars-accent-dark"
                    >
                      ← Retour
                    </Button>
                    <h2 className="text-xl font-bold text-white">#{selectedTicket.id} - {selectedTicket.title}</h2>
                  </div>
                  <div className="flex gap-3">
                    <Badge className={`border ${getStatusColor(selectedTicket.status)}`}>
                      {getStatusText(selectedTicket.status)}
                    </Badge>
                    <Badge className={`border ${getPriorityColor(selectedTicket.priority)}`}>
                      {getPriorityText(selectedTicket.priority)}
                    </Badge>
                    <Badge className="border border-blackwars-border-dark bg-blackwars-accent-dark text-gray-300">
                      {selectedTicket.category}
                    </Badge>
                  </div>
                </div>
                <div className="text-right text-sm text-gray-400">
                  <p>Créé le {new Date(selectedTicket.createdAt).toLocaleDateString('fr-FR')}</p>
                  <p>Dernière réponse: {new Date(selectedTicket.lastResponse).toLocaleString('fr-FR')}</p>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Messages */}
          <Card className="glass-card border-blackwars-border-dark">
            <CardContent className="p-6">
              <div className="space-y-6">
                {selectedTicket.messages.map((message, index) => (
                  <div key={message.id} className={`flex gap-4 ${message.isStaff ? 'flex-row-reverse' : ''}`}>
                    <div className={`p-3 rounded-full ${
                      message.isStaff ? 'bg-blackwars-gold/20' : 'bg-blackwars-ice-blue/20'
                    }`}>
                      <User className={`w-5 h-5 ${
                        message.isStaff ? 'text-blackwars-gold' : 'text-blackwars-ice-blue'
                      }`} />
                    </div>
                    <div className={`flex-1 space-y-2 ${message.isStaff ? 'text-right' : ''}`}>
                      <div className="flex items-center gap-2">
                        <span className={`font-semibold ${
                          message.isStaff ? 'text-blackwars-gold' : 'text-blackwars-ice-blue'
                        }`}>
                          {message.author}
                        </span>
                        {message.isStaff && (
                          <Badge className="bg-blackwars-gold/20 text-blackwars-gold border-blackwars-gold/30 text-xs">
                            Staff
                          </Badge>
                        )}
                        <span className="text-xs text-gray-400">
                          {new Date(message.timestamp).toLocaleString('fr-FR')}
                        </span>
                      </div>
                      <div className={`p-4 rounded-lg ${
                        message.isStaff 
                          ? 'bg-blackwars-gold/10 border border-blackwars-gold/30' 
                          : 'bg-blackwars-accent-dark border border-blackwars-border-dark'
                      }`}>
                        <p className="text-white">{message.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {selectedTicket.status !== 'closed' && selectedTicket.status !== 'resolved' && (
                <div className="mt-6 pt-6 border-t border-blackwars-border-dark">
                  <div className="space-y-4">
                    <Textarea
                      placeholder="Tapez votre message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      className="bg-blackwars-accent-dark border-blackwars-border-dark text-white resize-none"
                      rows={4}
                    />
                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        className="border-blackwars-border-dark text-white hover:bg-blackwars-accent-dark"
                      >
                        <Paperclip className="w-4 h-4 mr-2" />
                        Joindre fichier
                      </Button>
                      <Button
                        onClick={handleSendMessage}
                        disabled={!newMessage.trim()}
                        className="bg-blackwars-gold hover:bg-blackwars-gold/90 text-blackwars-dark ml-auto"
                      >
                        <Send className="w-4 h-4 mr-2" />
                        Envoyer
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      ) : (
        /* Tickets List */
        <div className="space-y-6">
          {tickets.map((ticket, index) => (
            <Card
              key={ticket.id}
              className="glass-card border-blackwars-border-dark glow-ice-box hover:scale-[1.02] transition-all duration-300 cursor-pointer animate-in fade-in-0 slide-in-from-left-5"
              style={{ animationDelay: `${index * 150}ms` }}
              onClick={() => setSelectedTicket(ticket)}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-mono text-gray-400">#{ticket.id}</span>
                      <h3 className="text-lg font-semibold text-white hover:text-blackwars-gold transition-colors">
                        {ticket.title}
                      </h3>
                    </div>
                    
                    <div className="flex gap-3">
                      <Badge className={`border ${getStatusColor(ticket.status)}`}>
                        {getStatusText(ticket.status)}
                      </Badge>
                      <Badge className={`border ${getPriorityColor(ticket.priority)}`}>
                        {getPriorityText(ticket.priority)}
                      </Badge>
                      <Badge className="border border-blackwars-border-dark bg-blackwars-accent-dark text-gray-300">
                        {ticket.category}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Créé le {new Date(ticket.createdAt).toLocaleDateString('fr-FR')}
                      </span>
                      <span className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        Dernière réponse: {new Date(ticket.lastResponse).toLocaleString('fr-FR')}
                      </span>
                      <span className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4" />
                        {ticket.messages.length} message{ticket.messages.length > 1 ? 's' : ''}
                      </span>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <Button variant="ghost" className="text-blackwars-ice-blue hover:text-white hover:bg-blackwars-accent-dark">
                      Voir →
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {tickets.length === 0 && (
            <Card className="glass-card border-blackwars-border-dark text-center py-12">
              <CardContent>
                <Headphones className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                <h3 className="text-xl text-white mb-2">Aucun ticket</h3>
                <p className="text-gray-400 mb-6">
                  Vous n'avez pas encore créé de ticket de support.
                </p>
                <Button
                  onClick={() => setIsCreateDialogOpen(true)}
                  className="bg-blackwars-gold hover:bg-blackwars-gold/90 text-blackwars-dark"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Créer un ticket
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Create Ticket Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="bg-blackwars-card-dark border-blackwars-border-dark max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-3">
              <Plus className="w-5 h-5" />
              Créer un nouveau ticket
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Décrivez votre problème en détail pour obtenir une aide rapide
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleCreateTicket} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category" className="text-white">Catégorie *</Label>
                <Select required>
                  <SelectTrigger className="bg-blackwars-accent-dark border-blackwars-border-dark text-white">
                    <SelectValue placeholder="Sélectionner une catégorie" />
                  </SelectTrigger>
                  <SelectContent className="bg-blackwars-card-dark border-blackwars-border-dark">
                    <SelectItem value="technique" className="text-white hover:bg-blackwars-accent-dark">Problème technique</SelectItem>
                    <SelectItem value="boutique" className="text-white hover:bg-blackwars-accent-dark">Achat / Boutique</SelectItem>
                    <SelectItem value="compte" className="text-white hover:bg-blackwars-accent-dark">Compte</SelectItem>
                    <SelectItem value="gameplay" className="text-white hover:bg-blackwars-accent-dark">Gameplay</SelectItem>
                    <SelectItem value="autre" className="text-white hover:bg-blackwars-accent-dark">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="priority" className="text-white">Priorité *</Label>
                <Select required>
                  <SelectTrigger className="bg-blackwars-accent-dark border-blackwars-border-dark text-white">
                    <SelectValue placeholder="Sélectionner la priorité" />
                  </SelectTrigger>
                  <SelectContent className="bg-blackwars-card-dark border-blackwars-border-dark">
                    <SelectItem value="low" className="text-white hover:bg-blackwars-accent-dark">Faible</SelectItem>
                    <SelectItem value="medium" className="text-white hover:bg-blackwars-accent-dark">Moyenne</SelectItem>
                    <SelectItem value="high" className="text-white hover:bg-blackwars-accent-dark">Élevée</SelectItem>
                    <SelectItem value="critical" className="text-white hover:bg-blackwars-accent-dark">Critique</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="title" className="text-white">Titre du problème *</Label>
              <Input
                id="title"
                placeholder="Ex: Impossible de me connecter au serveur"
                required
                className="bg-blackwars-accent-dark border-blackwars-border-dark text-white"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-white">Description détaillée *</Label>
              <Textarea
                id="description"
                placeholder="Décrivez votre problème en détail : que s'est-il passé ? Comment reproduire le problème ? Quel résultat attendiez-vous ?"
                rows={6}
                required
                className="bg-blackwars-accent-dark border-blackwars-border-dark text-white resize-none"
              />
            </div>

            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsCreateDialogOpen(false)}
                className="flex-1 border-blackwars-border-dark text-white hover:bg-blackwars-accent-dark"
              >
                Annuler
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-blackwars-gold hover:bg-blackwars-gold/90 text-blackwars-dark"
              >
                Créer le ticket
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}