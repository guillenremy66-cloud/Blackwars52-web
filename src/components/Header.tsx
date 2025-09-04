import { Button } from "./ui/button";
import { Menu, X, Crown, Shield, LogIn, LogOut, ShoppingCart, Coins, Tag, ChevronDown, Bug, Globe, Package, User } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import blackwarsLogo from "figma:asset/5959ff490321cac2403c0b6eceaa57f7d54ce060.png";

interface HeaderProps {
  onAuthClick?: () => void;
  onPlayClick?: () => void;
  onShopClick?: () => void;
  onWarcoinsClick?: () => void;
  onHomeClick?: () => void;
  onNewsClick?: () => void;
  onAdminClick?: () => void;
  onBugTrackerClick?: () => void;
  onClientPanelClick?: () => void;
  onTermsClick?: () => void;
}

export function Header({ onAuthClick, onPlayClick, onShopClick, onWarcoinsClick, onHomeClick, onNewsClick, onAdminClick, onBugTrackerClick, onClientPanelClick, onTermsClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isResourcesMenuOpen, setIsResourcesMenuOpen] = useState(false);
  const { user, isAuthenticated, isAdmin, logout } = useAuth();

  const menuItems = [
    { label: "Accueil", href: "#", onClick: onHomeClick, icon: Shield },
    { label: "Actualités", href: "#", onClick: onNewsClick, icon: Tag },
    { label: "Ressources", href: "#", isDropdown: true, icon: Package },
    { label: "Discord", href: "#discord", icon: Globe },
    { label: "Boutique", href: "#", onClick: onShopClick, icon: ShoppingCart },
    { label: "Warcoins", href: "#", onClick: onWarcoinsClick, icon: Coins },
    { label: "Mon compte", href: "#", onClick: onClientPanelClick, icon: User },
  ];

  const resourcesSubMenu = [
    { label: "BugTracker", href: "#bugtracker", icon: Bug, onClick: onBugTrackerClick },
    { label: "Wowhead", href: "https://wowhead.com", icon: Globe, external: true },
    { label: "Addons", href: "#addons", icon: Package },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-blackwars-dark/30 backdrop-blur-md border-b border-blackwars-border-dark/30 select-none">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo */}
          <button 
            onClick={onHomeClick}
            className="flex items-center space-x-3 hover:opacity-80 transition-opacity duration-300 flex-shrink-0"
          >
            <img 
              src={blackwarsLogo} 
              alt="Blackwars52" 
              className="h-8 md:h-10 lg:h-12 w-auto object-contain"
            />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8 select-none px-[20px] py-[0px]">
            {menuItems.map((item) => (
              <div key={item.label}>
                {item.isDropdown ? (
                  <div 
                    className="relative"
                    onMouseEnter={() => setIsResourcesMenuOpen(true)}
                    onMouseLeave={() => setIsResourcesMenuOpen(false)}
                  >
                    <button className="relative group text-white/90 hover:text-white transition-all duration-300 font-medium flex items-center px-2 py-1">
                      <Package className="w-4 h-4 mr-2" />
                      <span>{item.label}</span>
                      <ChevronDown className={`w-3 h-3 ml-1 transition-transform duration-300 ${isResourcesMenuOpen ? 'rotate-180' : ''}`} />
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blackwars-gold to-blackwars-ice-blue group-hover:w-full transition-all duration-300"></span>
                    </button>
                    
                    {/* Custom Dropdown Menu with extended hover zone */}
                    {isResourcesMenuOpen && (
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 z-50">
                        {/* Invisible bridge to maintain hover */}
                        <div className="h-2 w-full"></div>
                        <div className="min-w-[220px] bg-blackwars-card-dark/95 backdrop-blur-md border border-blackwars-border-dark/80 rounded-lg shadow-2xl glow-ice-box overflow-hidden">
                          {resourcesSubMenu.map((subItem, subIndex) => {
                            const SubIcon = subItem.icon;
                            return (
                              <a
                                key={subIndex}
                                href={subItem.external ? subItem.href : "#"}
                                target={subItem.external ? "_blank" : undefined}
                                rel={subItem.external ? "noopener noreferrer" : undefined}
                                onClick={(e) => {
                                  if (!subItem.external && subItem.onClick) {
                                    e.preventDefault();
                                    subItem.onClick();
                                  }
                                }}
                                className="flex items-center px-4 py-3 text-white/90 hover:text-blackwars-gold hover:bg-blackwars-ice-blue/20 transition-all duration-300 cursor-pointer group/item border-b border-blackwars-border-dark/50 last:border-b-0"
                              >
                                <SubIcon className="w-4 h-4 mr-3 text-blackwars-ice-blue group-hover/item:text-blackwars-gold transition-colors duration-300" />
                                <span className="flex-1">{subItem.label}</span>
                                {subItem.external && (
                                  <svg className="w-3 h-3 text-white/40 group-hover/item:text-blackwars-ice-blue transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                  </svg>
                                )}
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    onClick={item.onClick}
                    className="relative group text-white/90 hover:text-white transition-all duration-300 font-medium flex items-center whitespace-nowrap"
                  >
                    {item.label === "Accueil" && (
                      <Shield className="w-4 h-4 mr-2" />
                    )}
                    {item.label === "Actualités" && (
                      <Tag className="w-4 h-4 mr-2" />
                    )}
                    {item.label === "Boutique" && (
                      <ShoppingCart className="w-4 h-4 mr-2" />
                    )}
                    {item.label === "Warcoins" && (
                      <Coins className="w-4 h-4 mr-2 text-blackwars-gold" />
                    )}
                    {item.label === "Mon compte" && (
                      <User className="w-4 h-4 mr-2 text-blackwars-ice-blue" />
                    )}
                    {item.label === "Discord" && (
                      <Globe className="w-4 h-4 mr-2" />
                    )}
                    <span>{item.label}</span>
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blackwars-gold to-blackwars-ice-blue group-hover:w-full transition-all duration-300"></span>
                  </button>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Buttons Desktop */}
          <div className="hidden md:flex items-center space-x-4 select-none flex-shrink-0">
            {!isAuthenticated ? (
              <>
                <Button 
                  variant="outline"
                  className="border-blackwars-ice-blue text-blackwars-ice-blue hover:bg-blackwars-ice-blue hover:text-blackwars-dark transition-all duration-300 bg-[rgba(42,47,65,0.66)]"
                  onClick={onAuthClick}
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  Connexion
                </Button>
                <Button 
                  onClick={onPlayClick}
                  className="relative overflow-hidden bg-gradient-to-r from-blackwars-gold to-yellow-500 hover:from-yellow-500 hover:to-blackwars-gold text-blackwars-dark font-bold px-6 py-2.5 text-sm glow-gold-box transition-all duration-300 group"
                >
                  <span className="relative z-10">Jouer maintenant</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                </Button>
              </>
            ) : (
              <>
                {/* Welcome message */}
                <div className="flex items-center space-x-2 glass-card px-3 py-2 rounded-lg">
                  <User className="w-4 h-4 text-blackwars-ice-blue" />
                  <span className="text-white text-sm">Bonjour, {user?.name}</span>
                </div>
                
                {/* Warcoin Balance */}
                <div className="flex items-center space-x-2 glass-card px-3 py-2 rounded-lg">
                  <Coins className="w-4 h-4 text-blackwars-gold glow-gold" />
                  <span className="text-blackwars-gold font-bold text-sm glow-gold">
                    {user?.warcoins?.amount || 0}
                  </span>
                </div>
                
                {/* Admin Access Button - Only for admins */}
                {isAdmin && (
                  <Button 
                    variant="outline"
                    className="border-red-500 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300 bg-[rgba(42,47,65,0.66)]"
                    onClick={onAdminClick}
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    Admin
                  </Button>
                )}
                
                <Button 
                  variant="outline"
                  className="border-blackwars-ice-blue text-blackwars-ice-blue hover:bg-blackwars-ice-blue hover:text-blackwars-dark transition-all duration-300 bg-[rgba(42,47,65,0.66)]"
                  onClick={logout}
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Déconnexion
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white/90 hover:text-white transition-colors p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-blackwars-border-dark/30 bg-blackwars-dark/20 backdrop-blur-sm">
            <nav className="flex flex-col space-y-4">
              {menuItems.map((item) => (
                <div key={item.label}>
                  {item.isDropdown ? (
                    <div>
                      <div className="text-white/90 hover:text-blackwars-gold transition-colors duration-200 py-2 font-medium text-left flex items-center space-x-2">
                        <Package className="w-4 h-4" />
                        <span>{item.label}</span>
                      </div>
                      <div className="ml-6 space-y-2">
                        {resourcesSubMenu.map((subItem, subIndex) => {
                          const SubIcon = subItem.icon;
                          return (
                            <a
                              key={subIndex}
                              href={subItem.external ? subItem.href : "#"}
                              target={subItem.external ? "_blank" : undefined}
                              rel={subItem.external ? "noopener noreferrer" : undefined}
                              onClick={(e) => {
                                if (!subItem.external && subItem.onClick) {
                                  e.preventDefault();
                                  subItem.onClick();
                                }
                                setIsMenuOpen(false);
                              }}
                              className="flex items-center space-x-2 text-white/80 hover:text-blackwars-ice-blue transition-colors duration-200 py-1 text-sm"
                            >
                              <SubIcon className="w-3 h-3 text-blackwars-ice-blue" />
                              <span>{subItem.label}</span>
                              {subItem.external && (
                                <svg className="w-3 h-3 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                              )}
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        if (item.onClick) {
                          item.onClick();
                        }
                        setIsMenuOpen(false);
                      }}
                      className="text-white/90 hover:text-blackwars-gold transition-colors duration-200 py-2 font-medium text-left flex items-center space-x-2"
                    >
                      {item.icon && <item.icon className="w-4 h-4" />}
                      <span>{item.label}</span>
                    </button>
                  )}
                </div>
              ))}
              <div className="flex flex-col space-y-3 mt-4">
                {!isAuthenticated ? (
                  <>
                    <Button 
                      variant="outline"
                      className="border-blackwars-ice-blue text-blackwars-ice-blue hover:bg-blackwars-ice-blue hover:text-blackwars-dark transition-all duration-300 w-full"
                      onClick={() => {
                        onAuthClick?.();
                        setIsMenuOpen(false);
                      }}
                    >
                      <LogIn className="w-4 h-4 mr-2" />
                      Connexion
                    </Button>
                    <Button 
                      onClick={() => {
                        onPlayClick?.();
                        setIsMenuOpen(false);
                      }}
                      className="bg-gradient-to-r from-blackwars-gold to-yellow-500 hover:from-yellow-500 hover:to-blackwars-gold text-blackwars-dark font-bold glow-gold-box w-full"
                    >
                      Jouer maintenant
                    </Button>
                  </>
                ) : (
                  <>
                    {/* User info mobile */}
                    <div className="flex items-center justify-between glass-card px-3 py-2 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4 text-blackwars-ice-blue" />
                        <span className="text-white text-sm">{user?.name}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Coins className="w-4 h-4 text-blackwars-gold" />
                        <span className="text-blackwars-gold font-bold text-sm">
                          {user?.warcoins?.amount || 0}
                        </span>
                      </div>
                    </div>
                    
                    {/* Admin button mobile - Only for admins */}
                    {isAdmin && (
                      <Button 
                        variant="outline"
                        className="border-red-500 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300 w-full"
                        onClick={() => {
                          onAdminClick?.();
                          setIsMenuOpen(false);
                        }}
                      >
                        <Shield className="w-4 h-4 mr-2" />
                        Admin
                      </Button>
                    )}
                    
                    <Button 
                      variant="outline"
                      className="border-blackwars-ice-blue text-blackwars-ice-blue hover:bg-blackwars-ice-blue hover:text-blackwars-dark transition-all duration-300 w-full"
                      onClick={() => {
                        logout();
                        setIsMenuOpen(false);
                      }}
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Déconnexion
                    </Button>
                  </>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}