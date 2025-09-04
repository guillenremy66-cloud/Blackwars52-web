import { useState } from "react";
import { ArrowLeft, Bug, Camera, Send, AlertTriangle, Monitor, Gamepad2, Upload, X, CheckCircle, Shield, Zap, Clock, Eye, MessageSquare } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { toast } from "sonner@2.0.3";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface BugTrackerPageProps {
  onBackClick?: () => void;
}

interface BugReport {
  id: number;
  title: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  date: string;
  author: string;
  description: string;
  responses?: number;
}

export function BugTrackerPage({ onBackClick }: BugTrackerPageProps) {
  const [activeTab, setActiveTab] = useState<'report' | 'list'>('report');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  // Données mock pour les rapports de bugs
  const mockBugReports: BugReport[] = [
    {
      id: 1,
      title: "Problème de connexion au serveur",
      category: "Connexion",
      priority: "high",
      status: "in-progress",
      date: "2025-01-13",
      author: "Arthas52",
      description: "Impossible de se connecter depuis ce matin",
      responses: 3
    },
    {
      id: 2,
      title: "Bug d'affichage des talents",
      category: "Interface",
      priority: "medium",
      status: "open",
      date: "2025-01-12",
      author: "Jaina_Mage",
      description: "Les talents ne s'affichent pas correctement",
      responses: 1
    },
    {
      id: 3,
      title: "Quête introuvable à Dalaran",
      category: "Quêtes",
      priority: "low",
      status: "resolved",
      date: "2025-01-11",
      author: "Thrall_Chief",
      description: "La quête 'Champion de la Lumière' ne s'affiche pas",
      responses: 5
    }
  ];

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setSelectedFiles(prev => [...prev, ...files].slice(0, 3)); // Max 3 fichiers
    }
  };

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulation d'envoi
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast.success("Rapport de bug envoyé avec succès !");
    setIsSubmitting(false);
    setSelectedFiles([]);
    
    // Reset form
    (e.target as HTMLFormElement).reset();
  };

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

  return (
    <div className="min-h-screen relative overflow-hidden pt-16 pb-20">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blackwars-dark via-blackwars-accent-dark to-blackwars-dark"></div>
      
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1735458726645-40b94d3c282a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwaWNlJTIwY3J5c3RhbCUyMGJ1ZyUyMGRlYnVnJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTY4NDIyMTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Crystal Bug Background"
          className="w-full h-full object-cover opacity-5"
        />
      </div>
      
      {/* Animated background elements */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-blackwars-ice-blue/5 rounded-full blur-xl animate-float"></div>
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-blackwars-gold/5 rounded-full blur-xl animate-float" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-blackwars-ice-blue/3 rounded-full blur-lg animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="relative z-10 container mx-auto px-4 lg:px-8 py-20">
        {/* Header */}
        <div className="flex items-center gap-6 mb-12">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBackClick}
            className="text-blackwars-ice-blue hover:text-white hover:bg-blackwars-accent-dark glow-ice-box transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>

          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-blackwars-gold/20 rounded-full blur-xl"></div>
              <div className="relative p-4 bg-gradient-to-br from-blackwars-gold/20 to-blackwars-ice-blue/20 rounded-xl border border-blackwars-gold/30 glow-gold-box">
                <Bug className="w-10 h-10 text-blackwars-gold glow-gold" />
              </div>
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white glow-gold animate-glow">
                BugTracker
              </h1>
              <p className="text-xl text-blackwars-ice-blue glow-ice">
                Signalez des problèmes et suivez leur résolution
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'report' | 'list')} className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-blackwars-accent-dark border-blackwars-border-dark max-w-md mx-auto mb-12">
            <TabsTrigger 
              value="report" 
              className="data-[state=active]:bg-blackwars-gold data-[state=active]:text-blackwars-dark transition-all duration-300"
            >
              <Bug className="w-4 h-4 mr-2" />
              Signaler un bug
            </TabsTrigger>
            <TabsTrigger 
              value="list" 
              className="data-[state=active]:bg-blackwars-ice-blue data-[state=active]:text-blackwars-dark transition-all duration-300"
            >
              <Shield className="w-4 h-4 mr-2" />
              Rapports existants
            </TabsTrigger>
          </TabsList>

          {/* Report Bug Tab */}
          <TabsContent value="report">
            <Card className="glass-card border-blackwars-border-dark glow-ice-box max-w-4xl mx-auto animate-in fade-in-0 zoom-in-95 duration-500">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl text-blackwars-gold glow-gold flex items-center justify-center gap-3">
                  <Bug className="w-6 h-6" />
                  Signaler un problème
                </CardTitle>
                <CardDescription className="text-blackwars-ice-blue">
                  Aidez-nous à améliorer votre expérience de jeu en signalant les bugs rencontrés
                </CardDescription>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="title" className="text-white">Titre du problème *</Label>
                      <Input
                        id="title"
                        placeholder="Ex: Problème de connexion au serveur"
                        required
                        className="bg-blackwars-accent-dark border-blackwars-border-dark text-white placeholder:text-gray-400 focus:border-blackwars-gold focus:ring-blackwars-gold/20"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="category" className="text-white">Catégorie *</Label>
                      <Select required>
                        <SelectTrigger className="bg-blackwars-accent-dark border-blackwars-border-dark text-white focus:border-blackwars-gold focus:ring-blackwars-gold/20">
                          <SelectValue placeholder="Sélectionner une catégorie" />
                        </SelectTrigger>
                        <SelectContent className="bg-blackwars-card-dark border-blackwars-border-dark">
                          <SelectItem value="connexion" className="text-white hover:bg-blackwars-accent-dark">
                            <Monitor className="w-4 h-4 mr-2 inline" />
                            Connexion
                          </SelectItem>
                          <SelectItem value="gameplay" className="text-white hover:bg-blackwars-accent-dark">
                            <Gamepad2 className="w-4 h-4 mr-2 inline" />
                            Gameplay
                          </SelectItem>
                          <SelectItem value="interface" className="text-white hover:bg-blackwars-accent-dark">
                            <Eye className="w-4 h-4 mr-2 inline" />
                            Interface
                          </SelectItem>
                          <SelectItem value="quetes" className="text-white hover:bg-blackwars-accent-dark">
                            <MessageSquare className="w-4 h-4 mr-2 inline" />
                            Quêtes
                          </SelectItem>
                          <SelectItem value="autre" className="text-white hover:bg-blackwars-accent-dark">
                            <AlertTriangle className="w-4 h-4 mr-2 inline" />
                            Autre
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="priority" className="text-white">Priorité *</Label>
                    <Select required>
                      <SelectTrigger className="bg-blackwars-accent-dark border-blackwars-border-dark text-white focus:border-blackwars-gold focus:ring-blackwars-gold/20">
                        <SelectValue placeholder="Sélectionner la priorité" />
                      </SelectTrigger>
                      <SelectContent className="bg-blackwars-card-dark border-blackwars-border-dark">
                        <SelectItem value="low" className="text-white hover:bg-blackwars-accent-dark">
                          <span className="w-2 h-2 bg-green-500 rounded-full inline-block mr-2"></span>
                          Faible - Problème mineur
                        </SelectItem>
                        <SelectItem value="medium" className="text-white hover:bg-blackwars-accent-dark">
                          <span className="w-2 h-2 bg-yellow-500 rounded-full inline-block mr-2"></span>
                          Moyenne - Gêne modérée
                        </SelectItem>
                        <SelectItem value="high" className="text-white hover:bg-blackwars-accent-dark">
                          <span className="w-2 h-2 bg-orange-500 rounded-full inline-block mr-2"></span>
                          Élevée - Problème important
                        </SelectItem>
                        <SelectItem value="critical" className="text-white hover:bg-blackwars-accent-dark">
                          <span className="w-2 h-2 bg-red-500 rounded-full inline-block mr-2"></span>
                          Critique - Bloque le jeu
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-white">Description détaillée *</Label>
                    <Textarea
                      id="description"
                      placeholder="Décrivez le problème rencontré en détail : que s'est-il passé ? Comment reproduire le bug ? Quel comportement attendiez-vous ?"
                      rows={6}
                      required
                      className="bg-blackwars-accent-dark border-blackwars-border-dark text-white placeholder:text-gray-400 focus:border-blackwars-gold focus:ring-blackwars-gold/20 resize-none"
                    />
                  </div>

                  {/* File Upload */}
                  <div className="space-y-4">
                    <Label className="text-white">Captures d'écran (optionnel)</Label>
                    <div className="border-2 border-dashed border-blackwars-border-dark rounded-lg p-6 text-center bg-blackwars-accent-dark/50">
                      <input
                        type="file"
                        id="file-upload"
                        multiple
                        accept="image/*"
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                      <label
                        htmlFor="file-upload"
                        className="cursor-pointer flex flex-col items-center gap-3"
                      >
                        <div className="p-3 bg-blackwars-gold/20 rounded-full">
                          <Camera className="w-6 h-6 text-blackwars-gold" />
                        </div>
                        <div>
                          <p className="text-white">Cliquez pour ajouter des captures</p>
                          <p className="text-sm text-gray-400">PNG, JPG jusqu'à 5MB (max 3 fichiers)</p>
                        </div>
                      </label>
                    </div>

                    {selectedFiles.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {selectedFiles.map((file, index) => (
                          <div key={index} className="relative bg-blackwars-accent-dark rounded-lg p-3 border border-blackwars-border-dark">
                            <div className="flex items-center gap-3">
                              <Camera className="w-5 h-5 text-blackwars-ice-blue" />
                              <span className="text-sm text-white truncate flex-1">{file.name}</span>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => removeFile(index)}
                                className="h-6 w-6 p-0 text-red-400 hover:text-red-300 hover:bg-red-500/20"
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <Alert className="border-blackwars-ice-blue/30 bg-blackwars-ice-blue/10">
                    <AlertTriangle className="h-4 w-4 text-blackwars-ice-blue" />
                    <AlertTitle className="text-blackwars-ice-blue">Information importante</AlertTitle>
                    <AlertDescription className="text-gray-300">
                      Plus votre rapport est détaillé, plus nous pourrons résoudre le problème rapidement. 
                      N'hésitez pas à inclure des captures d'écran si cela peut aider.
                    </AlertDescription>
                  </Alert>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-blackwars-gold hover:bg-blackwars-gold/90 disabled:opacity-50 text-blackwars-dark glow-gold-box transition-all duration-300"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center">
                        <div className="w-4 h-4 border-2 border-blackwars-dark/30 border-t-blackwars-dark rounded-full animate-spin mr-2"></div>
                        Envoi en cours...
                      </div>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Envoyer le rapport
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bug Reports List Tab */}
          <TabsContent value="list">
            <div className="max-w-6xl mx-auto animate-in fade-in-0 zoom-in-95 duration-500">
              <Card className="glass-card border-blackwars-border-dark glow-ice-box mb-8">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl text-blackwars-ice-blue glow-ice flex items-center justify-center gap-3">
                    <Shield className="w-6 h-6" />
                    Rapports de bugs récents
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    Suivez l'état d'avancement des problèmes signalés par la communauté
                  </CardDescription>
                </CardHeader>
              </Card>

              <div className="space-y-4">
                {mockBugReports.map((report, index) => (
                  <Card 
                    key={report.id} 
                    className="glass-card border-blackwars-border-dark glow-ice-box hover:scale-[1.02] transition-all duration-300 animate-in fade-in-0 slide-in-from-left-5"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <CardContent className="p-6">
                      <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                        <div className="flex-1 space-y-3">
                          <div className="flex items-start gap-3">
                            <div className="p-2 bg-blackwars-accent-dark rounded-lg border border-blackwars-border-dark">
                              <Bug className="w-5 h-5 text-blackwars-gold" />
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-semibold text-white hover:text-blackwars-gold transition-colors cursor-pointer">
                                {report.title}
                              </h3>
                              <p className="text-gray-400 text-sm">
                                {report.description}
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex flex-wrap gap-3 text-sm">
                            <div className="flex items-center gap-2 text-gray-300">
                              <Monitor className="w-4 h-4" />
                              {report.category}
                            </div>
                            <div className="flex items-center gap-2 text-gray-300">
                              <Clock className="w-4 h-4" />
                              {new Date(report.date).toLocaleDateString('fr-FR')}
                            </div>
                            <div className="flex items-center gap-2 text-gray-300">
                              <MessageSquare className="w-4 h-4" />
                              {report.responses} réponse{report.responses > 1 ? 's' : ''}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col lg:items-end gap-3">
                          <div className="flex gap-2">
                            <Badge className={`border ${getPriorityColor(report.priority)}`}>
                              {report.priority === 'low' && 'Faible'}
                              {report.priority === 'medium' && 'Moyenne'}
                              {report.priority === 'high' && 'Élevée'}
                              {report.priority === 'critical' && 'Critique'}
                            </Badge>
                            <Badge className={`border ${getStatusColor(report.status)}`}>
                              {getStatusText(report.status)}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-400">
                            Par {report.author}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Empty state si pas de rapports */}
              {mockBugReports.length === 0 && (
                <Card className="glass-card border-blackwars-border-dark text-center py-12">
                  <CardContent>
                    <Bug className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                    <h3 className="text-xl text-white mb-2">Aucun rapport de bug</h3>
                    <p className="text-gray-400 mb-6">
                      Il n'y a actuellement aucun rapport de bug. C'est une excellente nouvelle !
                    </p>
                    <Button
                      onClick={() => setActiveTab('report')}
                      className="bg-blackwars-gold hover:bg-blackwars-gold/90 text-blackwars-dark"
                    >
                      Signaler un problème
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}