import { useState } from "react";
import { ArrowLeft, User, Users, ShoppingBag, Vote, UserPlus, Headphones, Settings, Trophy, LayoutDashboard, LogOut } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";
import { ClientDashboard } from "./client/ClientDashboard";
import { ClientCharacters } from "./client/ClientCharacters";
import { ClientShop } from "./client/ClientShop";
import { ClientVotes } from "./client/ClientVotes";
import { ClientReferral } from "./client/ClientReferral";
import { ClientSupport } from "./client/ClientSupport";
import { ClientSettings } from "./client/ClientSettings";
import { ClientProfile } from "./client/ClientProfile";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ClientPanelPageProps {
  onBackClick?: () => void;
}

type PanelSection = 'dashboard' | 'characters' | 'shop' | 'votes' | 'referral' | 'support' | 'settings' | 'profile';

export function ClientPanelPage({ onBackClick }: ClientPanelPageProps) {
  const [activeSection, setActiveSection] = useState<PanelSection>('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Mock user data
  const userInfo = {
    username: "Arthas52",
    avatar: "https://images.unsplash.com/photo-1642229838022-768129b454cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwZGFzaGJvYXJkJTIwZ2FtaW5nJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc1Njg0Mjc5NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    warcoins: 2840,
    votePoints: 125,
    status: "En ligne" as const,
    lastLogin: "Il y a 5 minutes"
  };

  const navigationItems = [
    {
      id: 'dashboard' as PanelSection,
      title: 'Dashboard',
      icon: LayoutDashboard,
      description: 'Vue d\'ensemble',
      badge: null
    },
    {
      id: 'characters' as PanelSection,
      title: 'Personnages',
      icon: Users,
      description: 'Gérer vos héros',
      badge: '3'
    },
    {
      id: 'shop' as PanelSection,
      title: 'Boutique',
      icon: ShoppingBag,
      description: 'Achats & items',
      badge: null
    },
    {
      id: 'votes' as PanelSection,
      title: 'Votes',
      icon: Vote,
      description: 'Gagner des points',
      badge: '2'
    },
    {
      id: 'referral' as PanelSection,
      title: 'Parrainage',
      icon: UserPlus,
      description: 'Inviter des amis',
      badge: null
    },
    {
      id: 'support' as PanelSection,
      title: 'Support',
      icon: Headphones,
      description: 'Tickets & aide',
      badge: '1'
    },
    {
      id: 'settings' as PanelSection,
      title: 'Paramètres',
      icon: Settings,
      description: 'Compte & sécurité',
      badge: null
    },
    {
      id: 'profile' as PanelSection,
      title: 'Profil Public',
      icon: Trophy,
      description: 'Votre présence',
      badge: null
    }
  ];

  const getSectionTitle = (section: PanelSection) => {
    const item = navigationItems.find(item => item.id === section);
    return item?.title || 'Dashboard';
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <ClientDashboard userInfo={userInfo} />;
      case 'characters':
        return <ClientCharacters />;
      case 'shop':
        return <ClientShop />;
      case 'votes':
        return <ClientVotes />;
      case 'referral':
        return <ClientReferral />;
      case 'support':
        return <ClientSupport />;
      case 'settings':
        return <ClientSettings userInfo={userInfo} />;
      case 'profile':
        return <ClientProfile userInfo={userInfo} />;
      default:
        return <ClientDashboard userInfo={userInfo} />;
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden pt-16">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blackwars-dark via-blackwars-accent-dark to-blackwars-dark"></div>
      
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1642229838022-768129b454cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwZGFzaGJvYXJkJTIwZ2FtaW5nJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc1Njg0Mjc5NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Gaming Dashboard Background"
          className="w-full h-full object-cover opacity-5"
        />
      </div>

      <div className="relative z-10 flex h-screen pt-16">
        {/* Sidebar */}
        <div className={`${isSidebarCollapsed ? 'w-20' : 'w-80'} transition-all duration-300 border-r border-blackwars-border-dark bg-blackwars-card-dark/90 backdrop-blur-xl flex flex-col`}>
          {/* Header Sidebar */}
          <div className="p-6 border-b border-blackwars-border-dark">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={onBackClick}
                className="text-blackwars-ice-blue hover:text-white hover:bg-blackwars-accent-dark"
              >
                <ArrowLeft className="w-4 h-4" />
                {!isSidebarCollapsed && <span className="ml-2">Retour</span>}
              </Button>
              
              {!isSidebarCollapsed && (
                <div className="flex-1">
                  <h1 className="text-lg font-semibold text-white">Panel Client</h1>
                  <p className="text-sm text-blackwars-ice-blue">Blackwars52</p>
                </div>
              )}
            </div>
          </div>

          {/* User Info */}
          <div className="p-6 border-b border-blackwars-border-dark">
            <div className="flex items-center gap-3">
              <div className="relative">
                <ImageWithFallback
                  src={userInfo.avatar}
                  alt={userInfo.username}
                  className="w-12 h-12 rounded-full border-2 border-blackwars-gold object-cover"
                />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-blackwars-card-dark rounded-full"></div>
              </div>
              
              {!isSidebarCollapsed && (
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-white truncate">{userInfo.username}</h3>
                  <p className="text-sm text-blackwars-ice-blue">{userInfo.status}</p>
                  <div className="flex gap-4 mt-1">
                    <span className="text-xs text-blackwars-gold">{userInfo.warcoins} WC</span>
                    <span className="text-xs text-blackwars-ice-blue">{userInfo.votePoints} VP</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto p-4">
            <nav className="space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                
                return (
                  <Button
                    key={item.id}
                    variant="ghost"
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full justify-start h-auto p-3 text-left transition-all duration-200 ${
                      isActive 
                        ? 'bg-blackwars-gold/10 text-blackwars-gold border border-blackwars-gold/30 glow-gold-box' 
                        : 'text-gray-300 hover:text-white hover:bg-blackwars-accent-dark'
                    }`}
                  >
                    <div className="flex items-center gap-3 w-full">
                      <Icon className={`w-5 h-5 ${isActive ? 'text-blackwars-gold' : ''}`} />
                      
                      {!isSidebarCollapsed && (
                        <>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <span className="font-medium truncate">{item.title}</span>
                              {item.badge && (
                                <Badge className="bg-blackwars-ice-blue text-blackwars-dark text-xs">
                                  {item.badge}
                                </Badge>
                              )}
                            </div>
                            <p className="text-xs opacity-70 truncate">{item.description}</p>
                          </div>
                        </>
                      )}
                    </div>
                  </Button>
                );
              })}
            </nav>
          </div>

          {/* Footer Sidebar */}
          <div className="p-4 border-t border-blackwars-border-dark">
            <Button
              variant="ghost"
              className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-500/10"
            >
              <LogOut className="w-4 h-4" />
              {!isSidebarCollapsed && <span className="ml-3">Déconnexion</span>}
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-hidden">
          <div className="h-full overflow-y-auto">
            {/* Content Header */}
            <div className="border-b border-blackwars-border-dark bg-blackwars-card-dark/80 backdrop-blur-xl">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold text-white glow-gold">
                      {getSectionTitle(activeSection)}
                    </h1>
                    <p className="text-blackwars-ice-blue mt-1">
                      Gérez votre compte et vos personnages Blackwars52
                    </p>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                    className="text-blackwars-ice-blue hover:text-white hover:bg-blackwars-accent-dark lg:hidden"
                  >
                    {isSidebarCollapsed ? '→' : '←'}
                  </Button>
                </div>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-6">
              {renderContent()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}