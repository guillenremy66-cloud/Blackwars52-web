import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { ArrowLeft, Building, Server, User, Scale, Copyright, Mail, Globe, FileText } from "lucide-react";
import { Separator } from "./ui/separator";
import blackwarsLogo from "figma:asset/5959ff490321cac2403c0b6eceaa57f7d54ce060.png";

interface LegalNoticePageProps {
  onBackClick?: () => void;
}

export function LegalNoticePage({ onBackClick }: LegalNoticePageProps) {
  const sections = [
    {
      id: "publisher",
      title: "1. Éditeur du Site",
      icon: Building,
      content: [
        "**Nom :** Blackwars52",
        "**Statut :** Association de fait - Serveur privé non commercial",
        "**Activité :** Serveur privé World of Warcraft - Wrath of the Lich King",
        "**Pays :** France",
        "**Contact :** contact@blackwars52.fr",
        "**Discord :** Serveur Discord Blackwars52",
        "",
        "**Important :** Blackwars52 est un projet communautaire à but non lucratif. Nous ne sommes pas une société commerciale et n'avons aucune affiliation avec Blizzard Entertainment."
      ]
    },
    {
      id: "publication-director",
      title: "2. Directeur de Publication",
      icon: User,
      content: [
        "**Directeur de publication :** Administration Blackwars52",
        "**Responsable éditorial :** Équipe administrative Blackwars52",
        "**Contact :** admin@blackwars52.fr",
        "",
        "Le directeur de publication est responsable du contenu éditorial du site conformément à la loi sur la liberté de la presse du 29 juillet 1881."
      ]
    },
    {
      id: "hosting",
      title: "3. Hébergement",
      icon: Server,
      content: [
        "**Hébergeur web :** [Nom de l'hébergeur]",
        "**Adresse :** [Adresse de l'hébergeur]",
        "**Téléphone :** [Numéro de l'hébergeur]",
        "**Site web :** [Site de l'hébergeur]",
        "",
        "**Serveurs de jeu :**",
        "**Localisation :** France",
        "**Infrastructure :** Serveurs dédiés sécurisés",
        "**Nom de domaine :** blackwars52.fr",
        "",
        "Conformément à l'article 6-III-2 de la loi 2004-575 du 21 juin 2004, l'hébergeur conserve les données de connexion pendant une durée d'un an."
      ]
    },
    {
      id: "intellectual-property",
      title: "4. Propriété Intellectuelle",
      icon: Copyright,
      content: [
        "**World of Warcraft© :**",
        "Tous les éléments relatifs à World of Warcraft (graphismes, sons, musiques, textes, personnages, lieux, etc.) sont la propriété exclusive de Blizzard Entertainment, Inc.",
        "",
        "**Contenu du site Blackwars52 :**",
        "• **Design et interface :** © 2025 Blackwars52 - Tous droits réservés",
        "• **Textes originaux :** © 2025 Blackwars52 - Tous droits réservés",
        "• **Logo Blackwars52 :** © 2025 Blackwars52 - Tous droits réservés",
        "",
        "**Utilisation autorisée :**",
        "• Consultation personnelle et non commerciale du site",
        "• Utilisation des guides et informations à des fins personnelles",
        "",
        "**Utilisation interdite :**",
        "• Reproduction, distribution ou modification du contenu sans autorisation",
        "• Utilisation commerciale des éléments du site",
        "• Extraction automatisée de données (scraping)"
      ]
    },
    {
      id: "disclaimer",
      title: "5. Avertissements et Responsabilité",
      icon: Scale,
      content: [
        "**Statut du serveur :**",
        "Blackwars52 est un serveur privé NON OFFICIEL qui n'est en aucun cas affilié, approuvé, sponsorisé ou autorisé par Blizzard Entertainment.",
        "",
        "**Limitation de responsabilité :**",
        "• **Disponibilité :** Nous ne garantissons pas la disponibilité continue du serveur",
        "• **Données de jeu :** Nous ne sommes pas responsables de la perte de personnages ou d'objets",
        "• **Dommages :** Nous déclinons toute responsabilité pour les dommages directs ou indirects",
        "• **Contenu utilisateurs :** Nous ne sommes pas responsables du contenu généré par les utilisateurs",
        "",
        "**Utilisation à vos risques :**",
        "L'utilisation du serveur Blackwars52 se fait entièrement à vos propres risques et périls.",
        "",
        "**Modération :**",
        "Nous nous réservons le droit de modérer, suspendre ou bannir tout compte ne respectant pas nos règles."
      ]
    },
    {
      id: "applicable-law",
      title: "6. Droit Applicable et Juridiction",
      icon: Scale,
      content: [
        "**Droit applicable :**",
        "Les présentes mentions légales et l'utilisation du site sont régies par le droit français.",
        "",
        "**Juridiction compétente :**",
        "En cas de litige, les tribunaux français seront seuls compétents.",
        "",
        "**Résolution des litiges :**",
        "• **1ère étape :** Contact direct avec l'administration via contact@blackwars52.fr",
        "• **2ème étape :** Médiation amiable si nécessaire",
        "• **3ème étape :** Recours aux tribunaux compétents français",
        "",
        "**Conformité :**",
        "Le site respecte la législation française, notamment :",
        "• Loi Informatique et Libertés",
        "• Code de la consommation",
        "• Loi pour la confiance dans l'économie numérique (LCEN)"
      ]
    },
    {
      id: "cnil",
      title: "7. CNIL et Protection des Données",
      icon: FileText,
      content: [
        "**Déclaration CNIL :**",
        "Conformément à la loi Informatique et Libertés du 6 janvier 1978 modifiée et au RGPD, vous disposez de droits sur vos données personnelles.",
        "",
        "**Droits des utilisateurs :**",
        "• Droit d'accès, de rectification et de suppression",
        "• Droit à la portabilité et à la limitation du traitement",
        "• Droit d'opposition",
        "",
        "**Exercice des droits :**",
        "Contactez : dpo@blackwars52.fr avec une pièce d'identité",
        "",
        "**Réclamation :**",
        "Vous pouvez déposer une plainte auprès de la CNIL (www.cnil.fr)"
      ]
    },
    {
      id: "cookies",
      title: "8. Cookies et Traceurs",
      icon: Globe,
      content: [
        "**Utilisation des cookies :**",
        "Le site utilise des cookies pour améliorer votre expérience utilisateur.",
        "",
        "**Types de cookies :**",
        "• **Cookies essentiels :** Nécessaires au fonctionnement du site",
        "• **Cookies de préférences :** Sauvegarde de vos paramètres",
        "• **Cookies de performance :** Statistiques anonymes d'utilisation",
        "",
        "**Gestion des cookies :**",
        "Vous pouvez paramétrer votre navigateur pour refuser les cookies.",
        "",
        "**Durée de conservation :**",
        "Les cookies sont supprimés automatiquement après 30 jours d'inactivité."
      ]
    },
    {
      id: "credits",
      title: "9. Crédits et Remerciements",
      icon: User,
      content: [
        "**Développement :**",
        "• **Interface web :** Équipe de développement Blackwars52",
        "• **Serveur de jeu :** Basé sur AzerothCore",
        "• **Base de données :** TDB (AzerothCore Database)",
        "",
        "**Design et graphismes :**",
        "• **Thème visuel :** Équipe créative Blackwars52",
        "• **Polices :** Google Fonts (Montserrat, Cinzel)",
        "• **Icônes :** Lucide React",
        "",
        "**Communauté :**",
        "Merci à tous les joueurs, modérateurs et contributeurs qui rendent possible l'aventure Blackwars52.",
        "",
        "**Technologies utilisées :**",
        "• **Frontend :** React, TypeScript, Tailwind CSS",
        "• **Serveur :** Debian Linux, MySQL",
        "• **Communication :** Discord"
      ]
    },
    {
      id: "modifications",
      title: "10. Modifications",
      icon: FileText,
      content: [
        "**Évolution des mentions légales :**",
        "Ces mentions légales peuvent être modifiées à tout moment pour s'adapter aux évolutions légales ou techniques.",
        "",
        "**Notification des changements :**",
        "Les modifications importantes seront notifiées sur le site et/ou par Discord.",
        "",
        "**Date d'entrée en vigueur :**",
        "Les modifications prennent effet dès leur publication sur le site.",
        "",
        "**Consultation régulière :**",
        "Il est recommandé de consulter régulièrement cette page pour prendre connaissance des éventuelles modifications."
      ]
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden pt-16 pb-20">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blackwars-dark via-blackwars-accent-dark to-blackwars-dark"></div>
      
      {/* Animated background elements */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-blackwars-ice-blue/5 rounded-full blur-xl animate-float"></div>
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-blackwars-gold/5 rounded-full blur-xl animate-float" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-blackwars-ice-blue/3 rounded-full blur-lg animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="relative z-10 container mx-auto px-4 lg:px-8 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <img 
              src={blackwarsLogo} 
              alt="Blackwars52" 
              className="h-20 w-auto object-contain"
            />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white glow-gold animate-glow mb-4">
            Mentions Légales
          </h1>
          <p className="text-xl text-blackwars-ice-blue glow-ice max-w-3xl mx-auto mb-8">
            Informations légales obligatoires du serveur Blackwars52
          </p>
          
          {/* Legal Notice */}
          <Card className="glass-card border-blue-500/50 glow-ice-box max-w-4xl mx-auto mb-8">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 text-blue-400 mb-4">
                <Scale className="w-8 h-8 flex-shrink-0" />
                <h3 className="text-xl font-bold">CONFORMITÉ LÉGALE</h3>
              </div>
              <p className="text-gray-300 text-left">
                Ces mentions légales sont conformes à la loi française, notamment la LCEN (Loi pour la 
                Confiance dans l'Économie Numérique) et respectent les obligations d'information du public. 
                Blackwars52 est un serveur privé non commercial à but communautaire.
              </p>
            </CardContent>
          </Card>

          <p className="text-sm text-gray-400 mb-8">
            Dernière mise à jour : 2 Septembre 2025 | Conformément à la loi française
          </p>
        </div>

        {/* Back Button */}
        <div className="flex justify-center mb-8">
          <Button 
            onClick={onBackClick}
            variant="outline"
            className="border-blackwars-ice-blue text-blackwars-ice-blue hover:bg-blackwars-ice-blue hover:text-blackwars-dark transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour à l'accueil
          </Button>
        </div>

        {/* Legal Sections */}
        <div className="max-w-4xl mx-auto space-y-8">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <Card 
                key={section.id}
                className="glass-card border-blackwars-border-dark glow-ice-box animate-in fade-in-0 zoom-in-95"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Icon className="w-8 h-8 text-blackwars-ice-blue glow-ice" />
                      <div className="absolute inset-0 bg-blackwars-ice-blue/20 rounded-full blur-lg"></div>
                    </div>
                    <CardTitle className="text-2xl text-white">
                      {section.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {section.content.map((paragraph, pIndex) => (
                    <div key={pIndex} className="text-gray-300 text-left leading-relaxed">
                      {paragraph === "" ? (
                        <div className="h-2" />
                      ) : paragraph.includes('•') || paragraph.includes('**') ? (
                        <div dangerouslySetInnerHTML={{ 
                          __html: paragraph.replace(/\*\*(.*?)\*\*/g, '<strong class="text-blackwars-gold">$1</strong>') 
                        }} />
                      ) : (
                        <p dangerouslySetInnerHTML={{ 
                          __html: paragraph.replace(/\*\*(.*?)\*\*/g, '<strong class="text-blackwars-gold">$1</strong>') 
                        }} />
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Contact Information */}
        <div className="mt-16 text-center">
          <Card className="glass-card border-blackwars-gold/50 glow-gold-box max-w-4xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl text-blackwars-gold glow-gold">
                Informations de Contact
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-6 border-blackwars-border-dark">
                  <Mail className="w-8 h-8 text-blackwars-ice-blue mx-auto mb-3" />
                  <h4 className="font-bold text-white mb-2">Contact Général</h4>
                  <p className="text-sm text-gray-400">contact@blackwars52.fr</p>
                </div>
                <div className="glass-card p-6 border-blackwars-border-dark">
                  <User className="w-8 h-8 text-blackwars-gold mx-auto mb-3" />
                  <h4 className="font-bold text-white mb-2">Administration</h4>
                  <p className="text-sm text-gray-400">admin@blackwars52.fr</p>
                </div>
                <div className="glass-card p-6 border-blackwars-border-dark">
                  <FileText className="w-8 h-8 text-green-400 mx-auto mb-3" />
                  <h4 className="font-bold text-white mb-2">Protection des Données</h4>
                  <p className="text-sm text-gray-400">dpo@blackwars52.fr</p>
                </div>
              </div>
              
              <Separator className="my-6 bg-blackwars-border-dark" />
              
              <div className="text-center space-y-2">
                <p className="text-gray-300">
                  Pour toute question juridique ou réclamation, contactez-nous par e-mail.
                </p>
                <p className="text-xs text-gray-500">
                  © 2025 Blackwars52. Serveur privé non officiel. World of Warcraft© est une marque déposée de Blizzard Entertainment.
                </p>
                <p className="text-xs text-gray-500">
                  Site conforme à la LCEN, au RGPD et à la loi Informatique et Libertés.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}