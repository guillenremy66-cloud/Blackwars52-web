import { useState } from "react";
import { Plus, Edit, Trash2, Save, X } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Switch } from "../ui/switch";
import { toast } from "sonner@2.0.3";

interface NavItem {
  id: string;
  label: string;
  href: string;
  order: number;
  visible: boolean;
}

export function AdminNavbar() {
  const [navItems, setNavItems] = useState<NavItem[]>([
    { id: '1', label: 'Accueil', href: '/', order: 1, visible: true },
    { id: '2', label: 'Comment jouer', href: '/how-to-play', order: 2, visible: true },
    { id: '3', label: 'Boutique', href: '/shop', order: 3, visible: true },
    { id: '4', label: 'Warcoins', href: '/warcoins', order: 4, visible: true },
    { id: '5', label: 'Actualités', href: '/news', order: 5, visible: true },
  ]);

  const [editingItem, setEditingItem] = useState<NavItem | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSave = (item: NavItem) => {
    if (item.id === 'new') {
      const newItem = { ...item, id: Date.now().toString() };
      setNavItems([...navItems, newItem].sort((a, b) => a.order - b.order));
      toast.success("Élément de navigation ajouté avec succès");
    } else {
      setNavItems(navItems.map(nav => nav.id === item.id ? item : nav).sort((a, b) => a.order - b.order));
      toast.success("Élément de navigation mis à jour");
    }
    setEditingItem(null);
    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    setNavItems(navItems.filter(item => item.id !== id));
    toast.success("Élément de navigation supprimé");
  };

  const toggleVisibility = (id: string) => {
    setNavItems(navItems.map(item => 
      item.id === id ? { ...item, visible: !item.visible } : item
    ));
    toast.success("Visibilité mise à jour");
  };

  return (
    <div className="space-y-6">
      <Card className="glass-card border-blackwars-border-dark">
        <CardHeader>
          <CardTitle className="text-blackwars-gold">Gestion de la Navigation</CardTitle>
          <CardDescription className="text-blackwars-ice-blue">
            Gérez les éléments de la barre de navigation du site
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-medium text-white">Éléments de navigation</h3>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button 
                  onClick={() => setEditingItem({ id: 'new', label: '', href: '', order: navItems.length + 1, visible: true })}
                  className="bg-blackwars-gold text-blackwars-dark hover:bg-blackwars-gold/90"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Ajouter un élément
                </Button>
              </DialogTrigger>
              <DialogContent className="glass-card border-blackwars-border-dark">
                <DialogHeader>
                  <DialogTitle className="text-blackwars-gold">
                    {editingItem?.id === 'new' ? 'Ajouter un élément' : 'Modifier l\'élément'}
                  </DialogTitle>
                  <DialogDescription className="text-blackwars-ice-blue">
                    Configurez les propriétés de l'élément de navigation
                  </DialogDescription>
                </DialogHeader>
                {editingItem && <NavItemForm item={editingItem} onSave={handleSave} onCancel={() => setIsDialogOpen(false)} />}
              </DialogContent>
            </Dialog>
          </div>

          <Table>
            <TableHeader>
              <TableRow className="border-blackwars-border-dark">
                <TableHead className="text-blackwars-gold">Ordre</TableHead>
                <TableHead className="text-blackwars-gold">Label</TableHead>
                <TableHead className="text-blackwars-gold">Lien</TableHead>
                <TableHead className="text-blackwars-gold">Visible</TableHead>
                <TableHead className="text-blackwars-gold">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {navItems.map((item) => (
                <TableRow key={item.id} className="border-blackwars-border-dark">
                  <TableCell className="text-white">{item.order}</TableCell>
                  <TableCell className="text-white">{item.label}</TableCell>
                  <TableCell className="text-blackwars-ice-blue">{item.href}</TableCell>
                  <TableCell>
                    <Switch
                      checked={item.visible}
                      onCheckedChange={() => toggleVisibility(item.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setEditingItem(item);
                          setIsDialogOpen(true);
                        }}
                        className="text-blackwars-ice-blue hover:text-white hover:bg-blackwars-accent-dark"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(item.id)}
                        className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

interface NavItemFormProps {
  item: NavItem;
  onSave: (item: NavItem) => void;
  onCancel: () => void;
}

function NavItemForm({ item, onSave, onCancel }: NavItemFormProps) {
  const [formData, setFormData] = useState(item);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.label || !formData.href) {
      toast.error("Veuillez remplir tous les champs requis");
      return;
    }
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="label" className="text-white">Label *</Label>
          <Input
            id="label"
            value={formData.label}
            onChange={(e) => setFormData({ ...formData, label: e.target.value })}
            className="bg-blackwars-accent-dark border-blackwars-border-dark text-white"
            placeholder="Ex: Accueil"
          />
        </div>
        <div>
          <Label htmlFor="order" className="text-white">Ordre</Label>
          <Input
            id="order"
            type="number"
            value={formData.order}
            onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 1 })}
            className="bg-blackwars-accent-dark border-blackwars-border-dark text-white"
          />
        </div>
      </div>
      
      <div>
        <Label htmlFor="href" className="text-white">Lien *</Label>
        <Input
          id="href"
          value={formData.href}
          onChange={(e) => setFormData({ ...formData, href: e.target.value })}
          className="bg-blackwars-accent-dark border-blackwars-border-dark text-white"
          placeholder="Ex: /page"
        />
      </div>

      <div className="flex items-center space-x-2">
        <Switch
          id="visible"
          checked={formData.visible}
          onCheckedChange={(checked) => setFormData({ ...formData, visible: checked })}
        />
        <Label htmlFor="visible" className="text-white">Visible</Label>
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