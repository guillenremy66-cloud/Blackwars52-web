import { useState } from "react";
import { Plus, Edit, Trash2, Save, X, Image, Package, Star } from "lucide-react";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { toast } from "sonner@2.0.3";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface ShopProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  category: string;
  inStock: boolean;
  featured: boolean;
  popular: boolean;
  type: 'character' | 'mount' | 'item' | 'service';
}

export function AdminShop() {
  const [products, setProducts] = useState<ShopProduct[]>([
    {
      id: '1',
      name: 'Destrier de guerre Nain',
      description: 'Une monture robuste et fiable, parfaite pour les aventuriers courageux.',
      price: 150,
      originalPrice: 200,
      imageUrl: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400',
      category: 'Montures',
      inStock: true,
      featured: true,
      popular: true,
      type: 'mount'
    },
    {
      id: '2',
      name: 'Boost Niveau 70',
      description: 'Passez instantanément au niveau 70 et commencez votre aventure en Outreterre.',
      price: 300,
      imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400',
      category: 'Services',
      inStock: true,
      featured: false,
      popular: true,
      type: 'service'
    }
  ]);

  const [categories, setCategories] = useState([
    'Montures', 'Services', 'Équipements', 'Consommables', 'Familiers'
  ]);

  const [editingProduct, setEditingProduct] = useState<ShopProduct | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("products");

  const handleSaveProduct = (product: ShopProduct) => {
    if (product.id === 'new') {
      const newProduct = { ...product, id: Date.now().toString() };
      setProducts([...products, newProduct]);
      toast.success("Produit ajouté avec succès");
    } else {
      setProducts(products.map(prod => prod.id === product.id ? product : prod));
      toast.success("Produit mis à jour");
    }
    setEditingProduct(null);
    setIsDialogOpen(false);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter(product => product.id !== id));
    toast.success("Produit supprimé");
  };

  const toggleProductStatus = (id: string, field: keyof ShopProduct) => {
    setProducts(products.map(product => 
      product.id === id ? { ...product, [field]: !product[field] } : product
    ));
    toast.success("Statut mis à jour");
  };

  const addCategory = (newCategory: string) => {
    if (newCategory && !categories.includes(newCategory)) {
      setCategories([...categories, newCategory]);
      toast.success("Catégorie ajoutée");
    }
  };

  const removeCategory = (category: string) => {
    setCategories(categories.filter(cat => cat !== category));
    toast.success("Catégorie supprimée");
  };

  return (
    <div className="space-y-6">
      <Card className="glass-card border-blackwars-border-dark">
        <CardHeader>
          <CardTitle className="text-blackwars-gold">Gestion de la Boutique</CardTitle>
          <CardDescription className="text-blackwars-ice-blue">
            Gérez les produits, catégories et paramètres de votre boutique
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3 mb-6 bg-blackwars-card-dark border-blackwars-border-dark">
              <TabsTrigger 
                value="products"
                className="data-[state=active]:bg-blackwars-gold data-[state=active]:text-blackwars-dark"
              >
                Produits
              </TabsTrigger>
              <TabsTrigger 
                value="categories"
                className="data-[state=active]:bg-blackwars-gold data-[state=active]:text-blackwars-dark"
              >
                Catégories
              </TabsTrigger>
              <TabsTrigger 
                value="settings"
                className="data-[state=active]:bg-blackwars-gold data-[state=active]:text-blackwars-dark"
              >
                Paramètres
              </TabsTrigger>
            </TabsList>

            <TabsContent value="products">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <h3 className="text-lg font-medium text-white">Produits ({products.length})</h3>
                    <div className="flex gap-2">
                      <Badge variant="secondary" className="bg-green-900/20 text-green-400">
                        {products.filter(p => p.inStock).length} en stock
                      </Badge>
                      <Badge variant="secondary" className="bg-blackwars-gold/20 text-blackwars-gold">
                        {products.filter(p => p.featured).length} mis en avant
                      </Badge>
                    </div>
                  </div>
                  <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button 
                        onClick={() => setEditingProduct({
                          id: 'new',
                          name: '',
                          description: '',
                          price: 0,
                          imageUrl: '',
                          category: categories[0] || '',
                          inStock: true,
                          featured: false,
                          popular: false,
                          type: 'item'
                        })}
                        className="bg-blackwars-gold text-blackwars-dark hover:bg-blackwars-gold/90"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Nouveau produit
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="glass-card border-blackwars-border-dark max-w-4xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="text-blackwars-gold">
                          {editingProduct?.id === 'new' ? 'Ajouter un produit' : 'Modifier le produit'}
                        </DialogTitle>
                        <DialogDescription className="text-blackwars-ice-blue">
                          Configurez les détails de votre produit
                        </DialogDescription>
                      </DialogHeader>
                      {editingProduct && 
                        <ProductForm 
                          product={editingProduct} 
                          onSave={handleSaveProduct} 
                          onCancel={() => setIsDialogOpen(false)} 
                          categories={categories}
                        />
                      }
                    </DialogContent>
                  </Dialog>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow className="border-blackwars-border-dark">
                      <TableHead className="text-blackwars-gold">Image</TableHead>
                      <TableHead className="text-blackwars-gold">Produit</TableHead>
                      <TableHead className="text-blackwars-gold">Catégorie</TableHead>
                      <TableHead className="text-blackwars-gold">Prix</TableHead>
                      <TableHead className="text-blackwars-gold">Statut</TableHead>
                      <TableHead className="text-blackwars-gold">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products.map((product) => (
                      <TableRow key={product.id} className="border-blackwars-border-dark">
                        <TableCell>
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-blackwars-accent-dark">
                            {product.imageUrl ? (
                              <ImageWithFallback
                                src={product.imageUrl}
                                alt={product.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <Package className="w-5 h-5 text-gray-400" />
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="text-white font-medium flex items-center gap-2">
                              {product.name}
                              {product.featured && <Star className="w-4 h-4 text-blackwars-gold" />}
                              {product.popular && <Badge variant="secondary" className="bg-purple-900/20 text-purple-400">Populaire</Badge>}
                            </div>
                            <div className="text-sm text-gray-400 max-w-xs truncate">{product.description}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="bg-blackwars-ice-blue/20 text-blackwars-ice-blue">
                            {product.category}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="text-blackwars-gold font-semibold flex items-center gap-1">
                            {product.originalPrice && (
                              <span className="text-sm text-gray-400 line-through">{product.originalPrice}</span>
                            )}
                            {product.price} Warcoins
                          </div>
                        </TableCell>
                        <TableCell>
                          <Switch
                            checked={product.inStock}
                            onCheckedChange={() => toggleProductStatus(product.id, 'inStock')}
                          />
                          <span className={`text-sm ml-2 ${product.inStock ? 'text-green-400' : 'text-red-400'}`}>
                            {product.inStock ? 'En stock' : 'Épuisé'}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => toggleProductStatus(product.id, 'featured')}
                              className={`${product.featured ? 'text-blackwars-gold' : 'text-gray-400'} hover:text-blackwars-gold hover:bg-blackwars-accent-dark`}
                            >
                              <Star className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setEditingProduct(product);
                                setIsDialogOpen(true);
                              }}
                              className="text-blackwars-ice-blue hover:text-white hover:bg-blackwars-accent-dark"
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteProduct(product.id)}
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
              </div>
            </TabsContent>

            <TabsContent value="categories">
              <CategoriesManager 
                categories={categories}
                onAddCategory={addCategory}
                onRemoveCategory={removeCategory}
              />
            </TabsContent>

            <TabsContent value="settings">
              <ShopSettings />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

interface ProductFormProps {
  product: ShopProduct;
  onSave: (product: ShopProduct) => void;
  onCancel: () => void;
  categories: string[];
}

function ProductForm({ product, onSave, onCancel, categories }: ProductFormProps) {
  const [formData, setFormData] = useState(product);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.description || formData.price <= 0) {
      toast.error("Veuillez remplir tous les champs requis");
      return;
    }
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name" className="text-white">Nom du produit *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="bg-blackwars-accent-dark border-blackwars-border-dark text-white"
            placeholder="Nom du produit"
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
                <SelectItem key={cat} value={cat} className="text-white hover:bg-blackwars-accent-dark">
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="description" className="text-white">Description *</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="bg-blackwars-accent-dark border-blackwars-border-dark text-white"
          placeholder="Description du produit"
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <Label htmlFor="price" className="text-white">Prix (Warcoins) *</Label>
          <Input
            id="price"
            type="number"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) || 0 })}
            className="bg-blackwars-accent-dark border-blackwars-border-dark text-white"
            placeholder="Prix"
          />
        </div>
        <div>
          <Label htmlFor="originalPrice" className="text-white">Prix original</Label>
          <Input
            id="originalPrice"
            type="number"
            value={formData.originalPrice || ''}
            onChange={(e) => setFormData({ ...formData, originalPrice: parseInt(e.target.value) || undefined })}
            className="bg-blackwars-accent-dark border-blackwars-border-dark text-white"
            placeholder="Prix barré"
          />
        </div>
        <div>
          <Label htmlFor="type" className="text-white">Type</Label>
          <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value as any })}>
            <SelectTrigger className="bg-blackwars-accent-dark border-blackwars-border-dark text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-blackwars-card-dark border-blackwars-border-dark">
              <SelectItem value="character" className="text-white hover:bg-blackwars-accent-dark">Personnage</SelectItem>
              <SelectItem value="mount" className="text-white hover:bg-blackwars-accent-dark">Monture</SelectItem>
              <SelectItem value="item" className="text-white hover:bg-blackwars-accent-dark">Objet</SelectItem>
              <SelectItem value="service" className="text-white hover:bg-blackwars-accent-dark">Service</SelectItem>
            </SelectContent>
          </Select>
        </div>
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

      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <Switch
            id="inStock"
            checked={formData.inStock}
            onCheckedChange={(checked) => setFormData({ ...formData, inStock: checked })}
          />
          <Label htmlFor="inStock" className="text-white">En stock</Label>
        </div>
        <div className="flex items-center space-x-2">
          <Switch
            id="featured"
            checked={formData.featured}
            onCheckedChange={(checked) => setFormData({ ...formData, featured: checked })}
          />
          <Label htmlFor="featured" className="text-white">Mis en avant</Label>
        </div>
        <div className="flex items-center space-x-2">
          <Switch
            id="popular"
            checked={formData.popular}
            onCheckedChange={(checked) => setFormData({ ...formData, popular: checked })}
          />
          <Label htmlFor="popular" className="text-white">Populaire</Label>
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

interface CategoriesManagerProps {
  categories: string[];
  onAddCategory: (category: string) => void;
  onRemoveCategory: (category: string) => void;
}

function CategoriesManager({ categories, onAddCategory, onRemoveCategory }: CategoriesManagerProps) {
  const [newCategory, setNewCategory] = useState('');

  const handleAdd = () => {
    if (newCategory.trim()) {
      onAddCategory(newCategory.trim());
      setNewCategory('');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          placeholder="Nouvelle catégorie"
          className="bg-blackwars-accent-dark border-blackwars-border-dark text-white"
          onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
        />
        <Button onClick={handleAdd} className="bg-blackwars-gold text-blackwars-dark hover:bg-blackwars-gold/90">
          <Plus className="w-4 h-4 mr-2" />
          Ajouter
        </Button>
      </div>
      
      <div className="space-y-2">
        {categories.map((category) => (
          <div key={category} className="flex items-center justify-between p-3 bg-blackwars-accent-dark rounded-lg border border-blackwars-border-dark">
            <span className="text-white">{category}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onRemoveCategory(category)}
              className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ShopSettings() {
  return (
    <div className="space-y-6">
      <Card className="glass-card border-blackwars-border-dark">
        <CardHeader>
          <CardTitle className="text-blackwars-gold">Paramètres généraux</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-white">Boutique activée</Label>
              <p className="text-sm text-gray-400">Activer ou désactiver la boutique sur le site</p>
            </div>
            <Switch defaultChecked />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-white">Notifications d'achat</Label>
              <p className="text-sm text-gray-400">Recevoir des notifications pour chaque achat</p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}