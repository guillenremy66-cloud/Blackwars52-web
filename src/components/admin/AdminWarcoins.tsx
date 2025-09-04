import { useState } from "react";
import { Save, DollarSign, CreditCard, Users, TrendingUp, Settings } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Switch } from "../ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";
import { toast } from "sonner@2.0.3";

interface WarcoinPackage {
  id: string;
  amount: number;
  price: number;
  bonus: number;
  popular: boolean;
  enabled: boolean;
}

interface Transaction {
  id: string;
  userId: string;
  username: string;
  amount: number;
  price: number;
  method: string;
  status: 'completed' | 'pending' | 'failed';
  date: string;
}

export function AdminWarcoins() {
  const [packages, setPackages] = useState<WarcoinPackage[]>([
    { id: '1', amount: 100, price: 5, bonus: 0, popular: false, enabled: true },
    { id: '2', amount: 500, price: 20, bonus: 50, popular: true, enabled: true },
    { id: '3', amount: 1000, price: 35, bonus: 150, popular: false, enabled: true },
    { id: '4', amount: 2500, price: 80, bonus: 500, popular: false, enabled: true },
  ]);

  const [transactions] = useState<Transaction[]>([
    {
      id: '1',
      userId: 'user123',
      username: 'Arthas_King',
      amount: 500,
      price: 20,
      method: 'PayPal',
      status: 'completed',
      date: '2025-01-15'
    },
    {
      id: '2',
      userId: 'user456',
      username: 'Jaina_Mage',
      amount: 1000,
      price: 35,
      method: 'Carte bancaire',
      status: 'pending',
      date: '2025-01-15'
    }
  ]);

  const [settings, setSettings] = useState({
    paypalEnabled: true,
    stripeEnabled: true,
    minPurchase: 5,
    maxPurchase: 100,
    bonusThreshold: 500,
    bonusPercentage: 10
  });

  const handleSavePackage = (packageData: WarcoinPackage) => {
    setPackages(packages.map(pkg => 
      pkg.id === packageData.id ? packageData : pkg
    ));
    toast.success("Package mis à jour");
  };

  const handleSaveSettings = () => {
    toast.success("Paramètres sauvegardés");
  };

  const togglePackageStatus = (id: string) => {
    setPackages(packages.map(pkg => 
      pkg.id === id ? { ...pkg, enabled: !pkg.enabled } : pkg
    ));
    toast.success("Statut du package mis à jour");
  };

  const togglePackagePopular = (id: string) => {
    setPackages(packages.map(pkg => 
      pkg.id === id ? { ...pkg, popular: !pkg.popular } : pkg
    ));
    toast.success("Statut populaire mis à jour");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-900/20 text-green-400';
      case 'pending': return 'bg-yellow-900/20 text-yellow-400';
      case 'failed': return 'bg-red-900/20 text-red-400';
      default: return 'bg-gray-900/20 text-gray-400';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'completed': return 'Complété';
      case 'pending': return 'En attente';
      case 'failed': return 'Échoué';
      default: return status;
    }
  };

  return (
    <div className="space-y-6">
      <Card className="glass-card border-blackwars-border-dark">
        <CardHeader>
          <CardTitle className="text-blackwars-gold">Gestion des Warcoins</CardTitle>
          <CardDescription className="text-blackwars-ice-blue">
            Configurez les prix, packages et transactions des Warcoins
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="packages">
            <TabsList className="grid w-full grid-cols-4 mb-6 bg-blackwars-card-dark border-blackwars-border-dark">
              <TabsTrigger 
                value="packages"
                className="data-[state=active]:bg-blackwars-gold data-[state=active]:text-blackwars-dark"
              >
                Packages
              </TabsTrigger>
              <TabsTrigger 
                value="transactions"
                className="data-[state=active]:bg-blackwars-gold data-[state=active]:text-blackwars-dark"
              >
                Transactions
              </TabsTrigger>
              <TabsTrigger 
                value="analytics"
                className="data-[state=active]:bg-blackwars-gold data-[state=active]:text-blackwars-dark"
              >
                Analytiques
              </TabsTrigger>
              <TabsTrigger 
                value="settings"
                className="data-[state=active]:bg-blackwars-gold data-[state=active]:text-blackwars-dark"
              >
                Paramètres
              </TabsTrigger>
            </TabsList>

            <TabsContent value="packages">
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-white">Packages Warcoins</h3>
                
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  {packages.map((pkg) => (
                    <WarcoinPackageCard
                      key={pkg.id}
                      package={pkg}
                      onSave={handleSavePackage}
                      onToggleStatus={() => togglePackageStatus(pkg.id)}
                      onTogglePopular={() => togglePackagePopular(pkg.id)}
                    />
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="transactions">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-medium text-white">Transactions récentes</h3>
                  <Badge variant="secondary" className="bg-blackwars-gold/20 text-blackwars-gold">
                    {transactions.length} transactions
                  </Badge>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow className="border-blackwars-border-dark">
                      <TableHead className="text-blackwars-gold">Utilisateur</TableHead>
                      <TableHead className="text-blackwars-gold">Warcoins</TableHead>
                      <TableHead className="text-blackwars-gold">Prix</TableHead>
                      <TableHead className="text-blackwars-gold">Méthode</TableHead>
                      <TableHead className="text-blackwars-gold">Statut</TableHead>
                      <TableHead className="text-blackwars-gold">Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions.map((transaction) => (
                      <TableRow key={transaction.id} className="border-blackwars-border-dark">
                        <TableCell className="text-white">{transaction.username}</TableCell>
                        <TableCell className="text-blackwars-gold font-semibold">
                          {transaction.amount} Warcoins
                        </TableCell>
                        <TableCell className="text-white">{transaction.price}€</TableCell>
                        <TableCell className="text-blackwars-ice-blue">{transaction.method}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={getStatusColor(transaction.status)}>
                            {getStatusLabel(transaction.status)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-gray-400">
                          {new Date(transaction.date).toLocaleDateString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="analytics">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card className="glass-card border-blackwars-border-dark">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-blackwars-gold">
                      Revenus ce mois
                    </CardTitle>
                    <DollarSign className="h-4 w-4 text-blackwars-gold" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-white">1,247€</div>
                    <p className="text-xs text-gray-400">
                      +20.1% par rapport au mois dernier
                    </p>
                  </CardContent>
                </Card>

                <Card className="glass-card border-blackwars-border-dark">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-blackwars-gold">
                      Warcoins vendus
                    </CardTitle>
                    <TrendingUp className="h-4 w-4 text-blackwars-gold" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-white">45,230</div>
                    <p className="text-xs text-gray-400">
                      +15.2% par rapport au mois dernier
                    </p>
                  </CardContent>
                </Card>

                <Card className="glass-card border-blackwars-border-dark">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-blackwars-gold">
                      Achats uniques
                    </CardTitle>
                    <Users className="h-4 w-4 text-blackwars-gold" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-white">89</div>
                    <p className="text-xs text-gray-400">
                      +7% par rapport au mois dernier
                    </p>
                  </CardContent>
                </Card>

                <Card className="glass-card border-blackwars-border-dark">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-blackwars-gold">
                      Panier moyen
                    </CardTitle>
                    <CreditCard className="h-4 w-4 text-blackwars-gold" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-white">14€</div>
                    <p className="text-xs text-gray-400">
                      +5.1% par rapport au mois dernier
                    </p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="settings">
              <div className="space-y-6">
                <Card className="glass-card border-blackwars-border-dark">
                  <CardHeader>
                    <CardTitle className="text-blackwars-gold flex items-center gap-2">
                      <Settings className="w-5 h-5" />
                      Paramètres de paiement
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-white">PayPal activé</Label>
                        <p className="text-sm text-gray-400">Permettre les paiements via PayPal</p>
                      </div>
                      <Switch 
                        checked={settings.paypalEnabled}
                        onCheckedChange={(checked) => setSettings({...settings, paypalEnabled: checked})}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-white">Stripe activé</Label>
                        <p className="text-sm text-gray-400">Permettre les paiements par carte bancaire</p>
                      </div>
                      <Switch 
                        checked={settings.stripeEnabled}
                        onCheckedChange={(checked) => setSettings({...settings, stripeEnabled: checked})}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="minPurchase" className="text-white">Achat minimum (€)</Label>
                        <Input
                          id="minPurchase"
                          type="number"
                          value={settings.minPurchase}
                          onChange={(e) => setSettings({...settings, minPurchase: parseInt(e.target.value) || 0})}
                          className="bg-blackwars-accent-dark border-blackwars-border-dark text-white"
                        />
                      </div>
                      <div>
                        <Label htmlFor="maxPurchase" className="text-white">Achat maximum (€)</Label>
                        <Input
                          id="maxPurchase"
                          type="number"
                          value={settings.maxPurchase}
                          onChange={(e) => setSettings({...settings, maxPurchase: parseInt(e.target.value) || 0})}
                          className="bg-blackwars-accent-dark border-blackwars-border-dark text-white"
                        />
                      </div>
                    </div>

                    <Button 
                      onClick={handleSaveSettings}
                      className="bg-blackwars-gold text-blackwars-dark hover:bg-blackwars-gold/90"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Sauvegarder les paramètres
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

interface WarcoinPackageCardProps {
  package: WarcoinPackage;
  onSave: (pkg: WarcoinPackage) => void;
  onToggleStatus: () => void;
  onTogglePopular: () => void;
}

function WarcoinPackageCard({ package: pkg, onSave, onToggleStatus, onTogglePopular }: WarcoinPackageCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(pkg);

  const handleSave = () => {
    onSave(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(pkg);
    setIsEditing(false);
  };

  return (
    <Card className={`glass-card border-blackwars-border-dark ${pkg.popular ? 'ring-2 ring-blackwars-gold/50' : ''}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-blackwars-gold">
            {editData.amount} Warcoins
          </CardTitle>
          {pkg.popular && (
            <Badge className="bg-blackwars-gold text-blackwars-dark">Populaire</Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {isEditing ? (
          <>
            <div>
              <Label className="text-white text-sm">Warcoins</Label>
              <Input
                type="number"
                value={editData.amount}
                onChange={(e) => setEditData({...editData, amount: parseInt(e.target.value) || 0})}
                className="bg-blackwars-accent-dark border-blackwars-border-dark text-white h-8"
              />
            </div>
            <div>
              <Label className="text-white text-sm">Prix (€)</Label>
              <Input
                type="number"
                value={editData.price}
                onChange={(e) => setEditData({...editData, price: parseInt(e.target.value) || 0})}
                className="bg-blackwars-accent-dark border-blackwars-border-dark text-white h-8"
              />
            </div>
            <div>
              <Label className="text-white text-sm">Bonus</Label>
              <Input
                type="number"
                value={editData.bonus}
                onChange={(e) => setEditData({...editData, bonus: parseInt(e.target.value) || 0})}
                className="bg-blackwars-accent-dark border-blackwars-border-dark text-white h-8"
              />
            </div>
            <div className="flex gap-2">
              <Button size="sm" onClick={handleSave} className="bg-blackwars-gold text-blackwars-dark hover:bg-blackwars-gold/90 flex-1">
                Sauver
              </Button>
              <Button size="sm" variant="ghost" onClick={handleCancel} className="text-gray-400 hover:text-white flex-1">
                Annuler
              </Button>
            </div>
          </>
        ) : (
          <>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{pkg.price}€</div>
              {pkg.bonus > 0 && (
                <div className="text-sm text-blackwars-ice-blue">+{pkg.bonus} bonus</div>
              )}
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">Activé</span>
              <Switch checked={pkg.enabled} onCheckedChange={onToggleStatus} />
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">Populaire</span>
              <Switch checked={pkg.popular} onCheckedChange={onTogglePopular} />
            </div>
            
            <Button 
              size="sm" 
              variant="ghost" 
              onClick={() => setIsEditing(true)}
              className="w-full text-blackwars-ice-blue hover:text-white hover:bg-blackwars-accent-dark"
            >
              Modifier
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
}