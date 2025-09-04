import { Separator } from "./ui/separator";
import { ExternalLink, Crown, Shield, Users, Mail, MessageCircle } from "lucide-react";
import blackwarsLogo from "figma:asset/5959ff490321cac2403c0b6eceaa57f7d54ce060.png";

interface FooterProps {
  onTermsClick?: () => void;
  onPrivacyClick?: () => void;
  onLegalClick?: () => void;
}

export function Footer({ onTermsClick, onPrivacyClick, onLegalClick }: FooterProps) {
  const quickLinks = [
    { label: "Accueil", href: "#", icon: Shield },
    { label: "Boutique", href: "#shop" },
    { label: "Actualités", href: "#news" },
    { label: "Discord", href: "#discord", external: true }
  ];

  const supportLinks = [
    { label: "FAQ", href: "#faq" },
    { label: "Support", href: "#support", icon: Mail },
    { label: "Guides", href: "#guides" },
    { label: "Communauté", href: "#community", icon: Users }
  ];

  const legalLinks = [
    { label: "Conditions d'utilisation", href: "#terms", onClick: onTermsClick },
    { label: "Politique de confidentialité", href: "#privacy", onClick: onPrivacyClick },
    { label: "Mentions légales", href: "#legal", onClick: onLegalClick }
  ];

  return (
    <footer className="relative bg-gradient-to-b from-blackwars-dark to-black text-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(76, 201, 240, 0.2) 1px, transparent 0)',
          backgroundSize: '25px 25px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-16 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <img 
                src={blackwarsLogo} 
                alt="Blackwars52" 
                className="h-12 w-auto object-contain"
              />
              <div>
                <p className="text-blackwars-ice-blue text-xs font-medium tracking-wider">
                  WRATH OF THE LICH KING
                </p>
              </div>
            </div>
            <p className="text-white/70 mb-6 leading-relaxed">
              Rejoignez la communauté de Blackwars52 et vivez l'expérience ultime de Wrath of the Lich King avec des milliers d'autres joueurs.
            </p>
            <div className="flex space-x-4">
              <a href="#discord" className="group">
                <div className="w-10 h-10 bg-blackwars-ice-blue/20 hover:bg-blackwars-ice-blue/30 rounded-lg flex items-center justify-center transition-all duration-300 glow-ice-box">
                  <MessageCircle className="w-5 h-5 text-blackwars-ice-blue" />
                </div>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-blackwars-gold mb-6 glow-gold">
              Navigation
            </h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href}
                    className="group flex items-center text-white/70 hover:text-blackwars-ice-blue transition-colors duration-200"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-200">
                      {link.label}
                    </span>
                    {link.external && <ExternalLink className="w-3 h-3 ml-2 opacity-60" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-bold text-blackwars-gold mb-6 glow-gold">
              Support
            </h4>
            <ul className="space-y-4">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href}
                    className="group flex items-center text-white/70 hover:text-blackwars-ice-blue transition-colors duration-200"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-200">
                      {link.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Stats */}
          <div>
            <h4 className="text-lg font-bold text-blackwars-gold mb-6 glow-gold">
              Informations
            </h4>
            
            {/* Server Stats */}
            <div className="mb-6 space-y-3">
              <div className="glass-card p-3 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-white/70 text-sm">Joueurs en ligne</span>
                  <span className="text-blackwars-ice-blue font-bold">2,547</span>
                </div>
              </div>
              <div className="glass-card p-3 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-white/70 text-sm">Uptime serveur</span>
                  <span className="text-green-400 font-bold">99.8%</span>
                </div>
              </div>
            </div>

            <ul className="space-y-3 text-sm">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href}
                    onClick={(e) => {
                      if (link.onClick) {
                        e.preventDefault();
                        link.onClick();
                      }
                    }}
                    className="text-white/60 hover:text-blackwars-ice-blue transition-colors duration-200 cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-white/10" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="text-center md:text-left">
            <p className="text-white/60 text-sm mb-1">
              © 2025 Blackwars52 – Serveur World of Warcraft non-officiel
            </p>
            <p className="text-white/40 text-xs">
              World of Warcraft est une marque déposée de Blizzard Entertainment, Inc.
            </p>
          </div>
          
          <div className="flex items-center space-x-4 text-xs text-white/60">
            <span>Version 3.3.5a</span>
            <div className="w-px h-4 bg-white/20"></div>
            <span>Rates x1</span>
            <div className="w-px h-4 bg-white/20"></div>
            <span>Blizzlike</span>
          </div>
        </div>
      </div>
    </footer>
  );
}