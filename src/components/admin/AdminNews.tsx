import { useState } from "react";
import { Plus, Edit, Trash2, Save, X, Image, Calendar, Tag, Eye } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Switch } from "../ui/switch";
import { toast } from "sonner@2.0.3";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface NewsArticle {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  imageUrl: string;
  category: string;
  author: string;
  date: string;
  published: boolean;
  featured: boolean;
}

export function AdminNews() {
  const [articles, setArticles] = useState<NewsArticle[]>([
    {
      id: '1',
      title: 'Mise à jour 3.3.5a disponible',
      content: 'Une nouvelle mise à jour majeure est maintenant disponible...',
      excerpt: 'Découvrez les nouvelles fonctionnalités et corrections de bugs.',
      imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400',
      category: 'update',
      author: 'Admin',
      date: '2025-01-15',
      published: true,
      featured: true
    },
    {
      id: '2',
      title: 'Événement PvP ce week-end',
      content: 'Rejoignez-nous pour un événement PvP exceptionnel...',
      excerpt: 'Récompenses exclusives et combats épiques vous attendent.',
      imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400',
      category: 'event',
      author: 'GameMaster',
      date: '2025-01-10',
      published: true,
      featured: false
    }
  ]);

  const [editingArticle, setEditingArticle] = useState<NewsArticle | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const categories = [
    { value: 'update', label: 'Mise à jour', color: 'blue' },
    { value: 'event', label: 'Événement', color: 'purple' },
    { value: 'news', label: 'Actualité', color: 'green' },
    { value: 'maintenance', label: 'Maintenance', color: 'orange' },
    { value: 'announcement', label: 'Annonce', color: 'yellow' }
  ];

  const handleSave = (article: NewsArticle) => {
    if (article.id === 'new') {
      const newArticle = { 
        ...article, 
        id: Date.now().toString(),
        date: new Date().toISOString().split('T')[0]
      };
      setArticles([newArticle, ...articles]);
      toast.success("Article créé avec succès");
    } else {
      setArticles(articles.map(art => art.id === article.id ? article : art));
      toast.success("Article mis à jour");
    }
    setEditingArticle(null);
    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    setArticles(articles.filter(article => article.id !== id));
    toast.success("Article supprimé");
  };

  const togglePublished = (id: string) => {
    setArticles(articles.map(article => 
      article.id === id ? { ...article, published: !article.published } : article
    ));
    toast.success("Statut de publication mis à jour");
  };

  const toggleFeatured = (id: string) => {
    setArticles(articles.map(article => 
      article.id === id ? { ...article, featured: !article.featured } : article
    ));
    toast.success("Statut mis en avant mis à jour");
  };

  const getCategoryInfo = (category: string) => {
    return categories.find(cat => cat.value === category) || categories[0];
  };

  return (
    <div className="space-y-6">
      <Card className="glass-card border-blackwars-border-dark">
        <CardHeader>
          <CardTitle className="text-blackwars-gold">Gestion des Actualités</CardTitle>
          <CardDescription className="text-blackwars-ice-blue">
            Créez, modifiez et gérez les articles d'actualités du site
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-4">
              <h3 className="text-lg font-medium text-white">Articles ({articles.length})</h3>
              <div className="flex gap-2">
                <Badge variant="secondary" className="bg-green-900/20 text-green-400">
                  {articles.filter(a => a.published).length} publiés
                </Badge>
                <Badge variant="secondary" className="bg-yellow-900/20 text-yellow-400">
                  {articles.filter(a => !a.published).length} brouillons
                </Badge>
              </div>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button 
                  onClick={() => setEditingArticle({
                    id: 'new',
                    title: '',
                    content: '',
                    excerpt: '',
                    imageUrl: '',
                    category: 'news',
                    author: 'Admin',
                    date: new Date().toISOString().split('T')[0],
                    published: false,
                    featured: false
                  })}
                  className="bg-blackwars-gold text-blackwars-dark hover:bg-blackwars-gold/90"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Nouvel article
                </Button>
              </DialogTrigger>
              <DialogContent className="glass-card border-blackwars-border-dark max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-blackwars-gold">
                    {editingArticle?.id === 'new' ? 'Créer un article' : 'Modifier l\'article'}
                  </DialogTitle>
                  <DialogDescription className="text-blackwars-ice-blue">
                    Rédigez et configurez votre article d'actualité
                  </DialogDescription>
                </DialogHeader>
                {editingArticle && <NewsForm article={editingArticle} onSave={handleSave} onCancel={() => setIsDialogOpen(false)} categories={categories} />}
              </DialogContent>
            </Dialog>
          </div>

          <Table>
            <TableHeader>
              <TableRow className="border-blackwars-border-dark">
                <TableHead className="text-blackwars-gold">Image</TableHead>
                <TableHead className="text-blackwars-gold">Titre</TableHead>
                <TableHead className="text-blackwars-gold">Catégorie</TableHead>
                <TableHead className="text-blackwars-gold">Date</TableHead>
                <TableHead className="text-blackwars-gold">Statut</TableHead>
                <TableHead className="text-blackwars-gold">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {articles.map((article) => {
                const categoryInfo = getCategoryInfo(article.category);
                return (
                  <TableRow key={article.id} className="border-blackwars-border-dark">
                    <TableCell>
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-blackwars-accent-dark">
                        {article.imageUrl ? (
                          <ImageWithFallback
                            src={article.imageUrl}
                            alt={article.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Image className="w-5 h-5 text-gray-400" />
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="text-white font-medium">{article.title}</div>
                        <div className="text-sm text-gray-400 max-w-xs truncate">{article.excerpt}</div>
                        {article.featured && (
                          <Badge variant="secondary" className="bg-blackwars-gold/20 text-blackwars-gold mt-1">
                            Mis en avant
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={`bg-${categoryInfo.color}-900/20 text-${categoryInfo.color}-400`}>
                        {categoryInfo.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-blackwars-ice-blue">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(article.date).toLocaleDateString()}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={article.published}
                          onCheckedChange={() => togglePublished(article.id)}
                        />
                        <span className={`text-sm ${article.published ? 'text-green-400' : 'text-yellow-400'}`}>
                          {article.published ? 'Publié' : 'Brouillon'}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleFeatured(article.id)}
                          className={`${article.featured ? 'text-blackwars-gold' : 'text-gray-400'} hover:text-blackwars-gold hover:bg-blackwars-accent-dark`}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setEditingArticle(article);
                            setIsDialogOpen(true);
                          }}
                          className="text-blackwars-ice-blue hover:text-white hover:bg-blackwars-accent-dark"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(article.id)}
                          className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

interface NewsFormProps {
  article: NewsArticle;
  onSave: (article: NewsArticle) => void;
  onCancel: () => void;
  categories: { value: string; label: string; color: string }[];
}

function NewsForm({ article, onSave, onCancel, categories }: NewsFormProps) {
  const [formData, setFormData] = useState(article);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.content || !formData.excerpt) {
      toast.error("Veuillez remplir tous les champs requis");
      return;
    }
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="title" className="text-white">Titre *</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="bg-blackwars-accent-dark border-blackwars-border-dark text-white"
            placeholder="Titre de l'article"
          />
        </div>
        <div>
          <Label htmlFor="category" className="text-white">Catégorie</Label>
          <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
            <SelectTrigger className="bg-blackwars-accent-dark border-blackwars-border-dark text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-blackwars-card-dark border-blackwars-border-dark">
              {categories.map((cat) => (
                <SelectItem key={cat.value} value={cat.value} className="text-white hover:bg-blackwars-accent-dark">
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="excerpt" className="text-white">Extrait *</Label>
        <Input
          id="excerpt"
          value={formData.excerpt}
          onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
          className="bg-blackwars-accent-dark border-blackwars-border-dark text-white"
          placeholder="Résumé court de l'article"
        />
      </div>

      <div>
        <Label htmlFor="imageUrl" className="text-white">URL de l'image</Label>
        <Input
          id="imageUrl"
          value={formData.imageUrl}
          onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
          className="bg-blackwars-accent-dark border-blackwars-border-dark text-white"
          placeholder="https://..."
        />
        {formData.imageUrl && (
          <div className="mt-2">
            <ImageWithFallback
              src={formData.imageUrl}
              alt="Aperçu"
              className="w-32 h-20 object-cover rounded-lg"
            />
          </div>
        )}
      </div>

      <div>
        <Label htmlFor="content" className="text-white">Contenu *</Label>
        <Textarea
          id="content"
          value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
          className="bg-blackwars-accent-dark border-blackwars-border-dark text-white min-h-[200px]"
          placeholder="Contenu complet de l'article..."
        />
      </div>

      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <Switch
            id="published"
            checked={formData.published}
            onCheckedChange={(checked) => setFormData({ ...formData, published: checked })}
          />
          <Label htmlFor="published" className="text-white">Publier immédiatement</Label>
        </div>
        <div className="flex items-center space-x-2">
          <Switch
            id="featured"
            checked={formData.featured}
            onCheckedChange={(checked) => setFormData({ ...formData, featured: checked })}
          />
          <Label htmlFor="featured" className="text-white">Mettre en avant</Label>
        </div>
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <Button
          type="button"
          variant="ghost"
          onClick={onCancel}
          className="text-blackwars-ice-blue hover:text-white hover:bg-blackwars-accent-dark"
        >
          <X className="w-4 h-4 mr-2" />
          Annuler
        </Button>
        <Button
          type="submit"
          className="bg-blackwars-gold text-blackwars-dark hover:bg-blackwars-gold/90"
        >
          <Save className="w-4 h-4 mr-2" />
          Sauvegarder
        </Button>
      </div>
    </form>
  );
}