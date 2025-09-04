import { useState } from "react";
import { Bug, Eye, MessageSquare, Check, X, AlertTriangle, Clock, Filter, Search } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { toast } from "sonner@2.0.3";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface BugReport {
  id: string;
  title: string;
  description: string;
  category: 'website' | 'game';
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  images: string[];
  playerName: string;
  email: string;
  createdAt: string;
  updatedAt: string;
  assignedTo?: string;
  adminNotes: string[];
}

export function AdminBugTracker() {
  const [reports, setReports] = useState<BugReport[]>([
    {
      id: '1',
      title: 'Problème de connexion au serveur',
      description: 'Impossible de se connecter après la dernière mise à jour. Le launcher reste bloqué sur "Connecting..." pendant plusieurs minutes avant d\'afficher une erreur.',
      category: 'game',
      priority: 'high',
      status: 'in-progress',
      images: [],
      playerName: 'Arthas_King',
      email: 'arthas@blackwars52.com',
      createdAt: '2025-01-15T10:30:00',
      updatedAt: '2025-01-15T14:20:00',
      assignedTo: 'Admin',
      adminNotes: [
        'Reproduit le problème - semble lié au serveur auth',
        'Patch en cours de déploiement'
      ]
    },
    {
      id: '2',
      title: 'Page boutique ne charge pas sur mobile',
      description: 'La page boutique reste blanche sur iPhone Safari. Testé sur iOS 17.2. Les autres pages fonctionnent correctement.',
      category: 'website',
      priority: 'medium',
      status: 'open',
      images: ['data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y4ZjlmYSIvPjx0ZXh0IHg9IjE1MCIgeT0iMTAwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM2YjczODAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIwLjM1ZW0iPkNhcHR1cmUgZCfDqWNyYW48L3RleHQ+PC9zdmc+'],
      playerName: 'Jaina_Mage',
      email: 'jaina@blackwars52.com',
      createdAt: '2025-01-14T16:45:00',
      updatedAt: '2025-01-14T16:45:00',
      adminNotes: []
    },
    {
      id: '3',
      title: 'Crash au lancement du jeu',
      description: 'Le jeu crash dès l\'écran de sélection du personnage. Message d\'erreur : "Memory could not be read at 0x00000000"',
      category: 'game',
      priority: 'critical',
      status: 'open',
      images: [],
      playerName: 'Thrall_Shaman',
      email: 'thrall@blackwars52.com',
      createdAt: '2025-01-13T09:15:00',
      updatedAt: '2025-01-13T09:15:00',
      adminNotes: []
    }
  ]);

  const [selectedReport, setSelectedReport] = useState<BugReport | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [adminResponse, setAdminResponse] = useState('');

  const priorities = [
    { value: 'low', label: 'Faible', color: 'bg-blue-900/20 text-blue-400' },
    { value: 'medium', label: 'Moyen', color: 'bg-yellow-900/20 text-yellow-400' },
    { value: 'high', label: 'Élevé', color: 'bg-orange-900/20 text-orange-400' },
    { value: 'critical', label: 'Critique', color: 'bg-red-900/20 text-red-400' }
  ];

  const statusOptions = [
    { value: 'open', label: 'Ouvert', color: 'bg-blue-900/20 text-blue-400' },
    { value: 'in-progress', label: 'En cours', color: 'bg-yellow-900/20 text-yellow-400' },
    { value: 'resolved', label: 'Résolu', color: 'bg-green-900/20 text-green-400' },
    { value: 'closed', label: 'Fermé', color: 'bg-gray-900/20 text-gray-400' }
  ];

  const categories = [
    { value: 'website', label: 'Site Web' },
    { value: 'game', label: 'Jeu' }
  ];

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.playerName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || report.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || report.category === categoryFilter;
    const matchesPriority = priorityFilter === 'all' || report.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesCategory && matchesPriority;
  });

  const updateReportStatus = (reportId: string, newStatus: string) => {
    setReports(reports.map(report => 
      report.id === reportId 
        ? { ...report, status: newStatus as any, updatedAt: new Date().toISOString() }
        : report
    ));
    toast.success("Statut mis à jour");
  };

  const updateReportPriority = (reportId: string, newPriority: string) => {
    setReports(reports.map(report => 
      report.id === reportId 
        ? { ...report, priority: newPriority as any, updatedAt: new Date().toISOString() }
        : report
    ));
    toast.success("Priorité mise à jour");
  };

  const addAdminNote = (reportId: string, note: string) => {
    if (!note.trim()) return;

    setReports(reports.map(report => 
      report.id === reportId 
        ? { 
            ...report, 
            adminNotes: [...report.adminNotes, note],
            updatedAt: new Date().toISOString()
          }
        : report
    ));
    setAdminResponse('');
    toast.success("Note ajoutée");
  };

  const getPriorityInfo = (priority: string) => {
    return priorities.find(p => p.value === priority) || priorities[0];
  };

  const getStatusInfo = (status: string) => {
    return statusOptions.find(s => s.value === status) || statusOptions[0];
  };

  const getCategoryLabel = (category: string) => {
    return categories.find(c => c.value === category)?.label || category;
  };

  const getReportsByStatus = () => {
    const counts = {
      open: reports.filter(r => r.status === 'open').length,
      inProgress: reports.filter(r => r.status === 'in-progress').length,
      resolved: reports.filter(r => r.status === 'resolved').length,
      closed: reports.filter(r => r.status === 'closed').length
    };
    return counts;
  };

  const statusCounts = getReportsByStatus();

  return (
    <div className="space-y-6">
      <Card className="glass-card border-blackwars-border-dark">
        <CardHeader>
          <CardTitle className="text-blackwars-gold">Gestion des Rapports de Bug</CardTitle>
          <CardDescription className="text-blackwars-ice-blue">
            Gérez et suivez les rapports de problèmes soumis par les joueurs
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Statistiques */}
          <div className="grid gap-4 md:grid-cols-4 mb-6">
            <Card className="glass-card border-blackwars-border-dark">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-blue-400" />
                  <div>
                    <p className="text-2xl font-bold text-white">{statusCounts.open}</p>
                    <p className="text-sm text-blue-400">Nouveaux</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-blackwars-border-dark">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-yellow-400" />
                  <div>
                    <p className="text-2xl font-bold text-white">{statusCounts.inProgress}</p>
                    <p className="text-sm text-yellow-400">En cours</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-blackwars-border-dark">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-400" />
                  <div>
                    <p className="text-2xl font-bold text-white">{statusCounts.resolved}</p>
                    <p className="text-sm text-green-400">Résolus</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-blackwars-border-dark">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <X className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-2xl font-bold text-white">{statusCounts.closed}</p>
                    <p className="text-sm text-gray-400">Fermés</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filtres */}
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-gray-400" />
              <Input
                placeholder="Rechercher..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-blackwars-accent-dark border-blackwars-border-dark text-white w-64"
              />
            </div>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40 bg-blackwars-accent-dark border-blackwars-border-dark text-white">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent className="bg-blackwars-card-dark border-blackwars-border-dark">
                <SelectItem value="all" className="text-white hover:bg-blackwars-accent-dark">
                  Tous les statuts
                </SelectItem>
                {statusOptions.map(status => (
                  <SelectItem key={status.value} value={status.value} className="text-white hover:bg-blackwars-accent-dark">
                    {status.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-40 bg-blackwars-accent-dark border-blackwars-border-dark text-white">
                <SelectValue placeholder="Catégorie" />
              </SelectTrigger>
              <SelectContent className="bg-blackwars-card-dark border-blackwars-border-dark">
                <SelectItem value="all" className="text-white hover:bg-blackwars-accent-dark">
                  Toutes les catégories
                </SelectItem>
                {categories.map(cat => (
                  <SelectItem key={cat.value} value={cat.value} className="text-white hover:bg-blackwars-accent-dark">
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-40 bg-blackwars-accent-dark border-blackwars-border-dark text-white">
                <SelectValue placeholder="Priorité" />
              </SelectTrigger>
              <SelectContent className="bg-blackwars-card-dark border-blackwars-border-dark">
                <SelectItem value="all" className="text-white hover:bg-blackwars-accent-dark">
                  Toutes les priorités
                </SelectItem>
                {priorities.map(priority => (
                  <SelectItem key={priority.value} value={priority.value} className="text-white hover:bg-blackwars-accent-dark">
                    {priority.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Table des rapports */}
          <Table>
            <TableHeader>
              <TableRow className="border-blackwars-border-dark">
                <TableHead className="text-blackwars-gold">ID</TableHead>
                <TableHead className="text-blackwars-gold">Titre</TableHead>
                <TableHead className="text-blackwars-gold">Joueur</TableHead>
                <TableHead className="text-blackwars-gold">Catégorie</TableHead>
                <TableHead className="text-blackwars-gold">Priorité</TableHead>
                <TableHead className="text-blackwars-gold">Statut</TableHead>
                <TableHead className="text-blackwars-gold">Date</TableHead>
                <TableHead className="text-blackwars-gold">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReports.map((report) => {
                const priorityInfo = getPriorityInfo(report.priority);
                const statusInfo = getStatusInfo(report.status);
                
                return (
                  <TableRow key={report.id} className="border-blackwars-border-dark">
                    <TableCell className="text-white">#{report.id}</TableCell>
                    <TableCell>
                      <div className="max-w-xs">
                        <div className="text-white font-medium truncate">{report.title}</div>
                        <div className="text-sm text-gray-400 truncate">{report.description}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-white">{report.playerName}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="bg-blackwars-ice-blue/20 text-blackwars-ice-blue">
                        {getCategoryLabel(report.category)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Select value={report.priority} onValueChange={(value) => updateReportPriority(report.id, value)}>
                        <SelectTrigger className="w-auto bg-transparent border-none p-0">
                          <Badge variant="secondary" className={priorityInfo.color}>
                            {priorityInfo.label}
                          </Badge>
                        </SelectTrigger>
                        <SelectContent className="bg-blackwars-card-dark border-blackwars-border-dark">
                          {priorities.map(priority => (
                            <SelectItem key={priority.value} value={priority.value} className="text-white hover:bg-blackwars-accent-dark">
                              <Badge variant="secondary" className={priority.color}>
                                {priority.label}
                              </Badge>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <Select value={report.status} onValueChange={(value) => updateReportStatus(report.id, value)}>
                        <SelectTrigger className="w-auto bg-transparent border-none p-0">
                          <Badge variant="secondary" className={statusInfo.color}>
                            {statusInfo.label}
                          </Badge>
                        </SelectTrigger>
                        <SelectContent className="bg-blackwars-card-dark border-blackwars-border-dark">
                          {statusOptions.map(status => (
                            <SelectItem key={status.value} value={status.value} className="text-white hover:bg-blackwars-accent-dark">
                              <Badge variant="secondary" className={status.color}>
                                {status.label}
                              </Badge>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell className="text-blackwars-ice-blue">
                      {new Date(report.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedReport(report)}
                            className="text-blackwars-ice-blue hover:text-white hover:bg-blackwars-accent-dark"
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            Voir
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="glass-card border-blackwars-border-dark max-w-4xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="text-blackwars-gold">Rapport #{report.id}</DialogTitle>
                            <DialogDescription className="text-blackwars-ice-blue">
                              Détails du rapport de bug
                            </DialogDescription>
                          </DialogHeader>
                          
                          {selectedReport && (
                            <div className="space-y-6">
                              {/* Informations de base */}
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label className="text-white">Joueur</Label>
                                  <p className="text-blackwars-ice-blue">{selectedReport.playerName}</p>
                                  {selectedReport.email && (
                                    <p className="text-sm text-gray-400">{selectedReport.email}</p>
                                  )}
                                </div>
                                <div>
                                  <Label className="text-white">Date de création</Label>
                                  <p className="text-blackwars-ice-blue">
                                    {new Date(selectedReport.createdAt).toLocaleString()}
                                  </p>
                                </div>
                              </div>

                              {/* Titre et description */}
                              <div>
                                <Label className="text-white">Titre</Label>
                                <p className="text-white font-medium">{selectedReport.title}</p>
                              </div>

                              <div>
                                <Label className="text-white">Description</Label>
                                <p className="text-gray-300 whitespace-pre-wrap">{selectedReport.description}</p>
                              </div>

                              {/* Images */}
                              {selectedReport.images.length > 0 && (
                                <div>
                                  <Label className="text-white">Captures d'écran</Label>
                                  <div className="grid grid-cols-2 gap-4 mt-2">
                                    {selectedReport.images.map((image, index) => (
                                      <ImageWithFallback
                                        key={index}
                                        src={image}
                                        alt={`Capture ${index + 1}`}
                                        className="w-full h-48 object-cover rounded-lg border border-blackwars-border-dark"
                                      />
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Notes admin */}
                              {selectedReport.adminNotes.length > 0 && (
                                <div>
                                  <Label className="text-white">Notes administrateur</Label>
                                  <div className="space-y-2 mt-2">
                                    {selectedReport.adminNotes.map((note, index) => (
                                      <div key={index} className="p-3 bg-blackwars-accent-dark rounded-lg border border-blackwars-border-dark">
                                        <p className="text-gray-300">{note}</p>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Ajouter une note */}
                              <div>
                                <Label htmlFor="adminNote" className="text-white">Ajouter une note</Label>
                                <Textarea
                                  id="adminNote"
                                  value={adminResponse}
                                  onChange={(e) => setAdminResponse(e.target.value)}
                                  className="bg-blackwars-accent-dark border-blackwars-border-dark text-white mt-2"
                                  placeholder="Ajouter une note pour ce rapport..."
                                />
                                <Button
                                  onClick={() => addAdminNote(selectedReport.id, adminResponse)}
                                  disabled={!adminResponse.trim()}
                                  className="bg-blackwars-gold text-blackwars-dark hover:bg-blackwars-gold/90 mt-2"
                                >
                                  <MessageSquare className="w-4 h-4 mr-2" />
                                  Ajouter la note
                                </Button>
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>

          {filteredReports.length === 0 && (
            <div className="text-center py-8">
              <Bug className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-400">Aucun rapport trouvé avec ces filtres</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}