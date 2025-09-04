import { useState } from "react";
import { ArrowLeft, Shield, Settings, Newspaper, ShoppingCart, Server, Navigation, Coins, Bug } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { AdminNavbar } from "./admin/AdminNavbar";
import { AdminNews } from "./admin/AdminNews";
import { AdminShop } from "./admin/AdminShop";
import { AdminServer } from "./admin/AdminServer";
import { AdminWarcoins } from "./admin/AdminWarcoins";
import { AdminBugTracker } from "./admin/AdminBugTracker";

interface AdminPageProps {
  onBackClick: () => void;
}

export function AdminPage({ onBackClick }: AdminPageProps) {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-blackwars-border-dark bg-blackwars-card-dark/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBackClick}
              className="text-blackwars-ice-blue hover:text-white hover:bg-blackwars-accent-dark"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour au site
            </Button>
            
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-blackwars-gold glow-gold" />
              <div>
                <h1 className="text-2xl font-semibold text-white glow-gold">
                  Panneau d'Administration
                </h1>
                <p className="text-blackwars-ice-blue">
                  Blackwars52 - Wrath of the Lich King
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-7 mb-8 bg-blackwars-card-dark border-blackwars-border-dark">
            <TabsTrigger 
              value="overview" 
              className="flex items-center gap-2 data-[state=active]:bg-blackwars-gold data-[state=active]:text-blackwars-dark"
            >
              <Settings className="w-4 h-4" />
              Vue d'ensemble
            </TabsTrigger>
            <TabsTrigger 
              value="navbar"
              className="flex items-center gap-2 data-[state=active]:bg-blackwars-gold data-[state=active]:text-blackwars-dark"
            >
              <Navigation className="w-4 h-4" />
              Navigation
            </TabsTrigger>
            <TabsTrigger 
              value="news"
              className="flex items-center gap-2 data-[state=active]:bg-blackwars-gold data-[state=active]:text-blackwars-dark"
            >
              <Newspaper className="w-4 h-4" />
              Actualités
            </TabsTrigger>
            <TabsTrigger 
              value="shop"
              className="flex items-center gap-2 data-[state=active]:bg-blackwars-gold data-[state=active]:text-blackwars-dark"
            >
              <ShoppingCart className="w-4 h-4" />
              Boutique
            </TabsTrigger>
            <TabsTrigger 
              value="warcoins"
              className="flex items-center gap-2 data-[state=active]:bg-blackwars-gold data-[state=active]:text-blackwars-dark"
            >
              <Coins className="w-4 h-4" />
              Warcoins
            </TabsTrigger>
            <TabsTrigger 
              value="server"
              className="flex items-center gap-2 data-[state=active]:bg-blackwars-gold data-[state=active]:text-blackwars-dark"
            >
              <Server className="w-4 h-4" />
              Serveur
            </TabsTrigger>
            <TabsTrigger 
              value="bugtracker"
              className="flex items-center gap-2 data-[state=active]:bg-blackwars-gold data-[state=active]:text-blackwars-dark"
            >
              <Bug className="w-4 h-4" />
              Bug Tracker
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card className="glass-card border-blackwars-border-dark">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blackwars-gold">
                    <Server className="w-5 h-5" />
                    État du Serveur
                  </CardTitle>
                  <CardDescription className="text-blackwars-ice-blue">
                    Statut des services
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Auth Server</span>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm text-green-500">En ligne</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">World Server</span>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm text-green-500">En ligne</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Joueurs connectés</span>
                      <span className="text-sm text-white">247</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card border-blackwars-border-dark">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blackwars-gold">
                    <Newspaper className="w-5 h-5" />
                    Actualités
                  </CardTitle>
                  <CardDescription className="text-blackwars-ice-blue">
                    Articles publiés
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Total</span>
                      <span className="text-sm text-white">12</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Cette semaine</span>
                      <span className="text-sm text-white">3</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">En attente</span>
                      <span className="text-sm text-yellow-500">1</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card border-blackwars-border-dark">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blackwars-gold">
                    <ShoppingCart className="w-5 h-5" />
                    Boutique
                  </CardTitle>
                  <CardDescription className="text-blackwars-ice-blue">
                    Produits et ventes
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Produits actifs</span>
                      <span className="text-sm text-white">24</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Ventes ce mois</span>
                      <span className="text-sm text-green-500">1,247</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Revenue Warcoins</span>
                      <span className="text-sm text-blackwars-gold">45,230</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="navbar">
            <AdminNavbar />
          </TabsContent>

          <TabsContent value="news">
            <AdminNews />
          </TabsContent>

          <TabsContent value="shop">
            <AdminShop />
          </TabsContent>

          <TabsContent value="warcoins">
            <AdminWarcoins />
          </TabsContent>

          <TabsContent value="server">
            <AdminServer />
          </TabsContent>

          <TabsContent value="bugtracker">
            <AdminBugTracker />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}