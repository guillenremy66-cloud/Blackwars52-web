import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { ArrowLeft, Shield, AlertTriangle, FileText, Scale } from "lucide-react";
import { Separator } from "./ui/separator";
import blackwarsLogo from "figma:asset/5959ff490321cac2403c0b6eceaa57f7d54ce060.png";

interface TermsOfServicePageProps {
  onBackClick?: () => void;
}

export function TermsOfServicePage({ onBackClick }: TermsOfServicePageProps) {
  const sections = [
    {
      id: "acceptance",
      title: "1. Acceptation des Conditions",
      icon: FileText,
      content: [
        "En accédant et en utilisant le serveur privé Blackwars52, vous acceptez inconditionnellement les présentes conditions d'utilisation.",
        "Si vous n'acceptez pas ces conditions, vous devez immédiatement cesser toute utilisation du serveur.",
        "L'utilisation continue du serveur constitue votre acceptation de toutes les modifications apportées aux présentes conditions."
      ]
    },
    {
      id: "disclaimer",
      title: "2. Avertissements et Limitations de Responsabilité",
      icon: AlertTriangle,
      content: [
        "Blackwars52 est un serveur privé NON OFFICIEL et n'est pas affilié, approuvé ou autorisé par Blizzard Entertainment.",
        "Nous ne garantissons aucune continuité de service et pouvons fermer le serveur à tout moment sans préavis.",
        "L'UTILISATION DU SERVEUR SE FAIT À VOS PROPRES RISQUES. Nous déclinons toute responsabilité pour les dommages directs, indirects, accessoires ou consécutifs.",
        "Nous ne sommes pas responsables de la perte de personnages, d'objets virtuels, de progression ou de données.",
        "Aucune garantie n'est fournie concernant la disponibilité, la performance ou la sécurité du serveur."
      ]
    },
    {
      id: "intellectual-property",
      title: "3. Propriété Intellectuelle",
      icon: Scale,
      content: [
        "World of Warcraft© est une marque déposée de Blizzard Entertainment. Tous les droits appartiennent à Blizzard Entertainment.",
        "Nous ne revendiquons aucun droit sur le contenu de World of Warcraft, y compris mais sans s'y limiter : graphismes, sons, musiques, textes, et éléments de gameplay.",
        "Ce serveur est fourni à des fins éducatives et de divertissement uniquement.",
        "Vous ne pouvez pas utiliser notre service à des fins commerciales sans autorisation écrite préalable.",
        "Toute violation des droits de propriété intellectuelle entraînera la fermeture immédiate de votre compte."
      ]
    },
    {
      id: "user-conduct",
      title: "4. Conduite des Utilisateurs",
      icon: Shield,
      content: [
        "Vous vous engagez à respecter les règles de comportement suivantes :",
        "• Interdiction de tricher, exploiter des bugs ou utiliser des programmes tiers non autorisés",
        "• Interdiction de harcèlement, discrimination, menaces ou comportement toxique",
        "• Interdiction de partage de contenu inapproprié, illégal ou offensant",
        "• Interdiction de vente ou d'échange d'objets virtuels contre de l'argent réel",
        "• Interdiction de usurpation d'identité ou de création de faux comptes",
        "• Interdiction de spam, publicité non sollicitée ou activités commerciales",
        "La violation de ces règles peut entraîner un bannissement permanent sans avertissement."
      ]
    },
    {
      id: "account-security",
      title: "5. Sécurité des Comptes",
      icon: Shield,
      content: [
        "Vous êtes entièrement responsable de la sécurité de votre compte et de vos identifiants de connexion.",
        "Nous ne sommes pas responsables des accès non autorisés à votre compte résultant de négligence de votre part.",
        "Vous devez immédiatement nous signaler tout accès non autorisé suspecté.",
        "Le partage de compte est interdit et peut entraîner la fermeture définitive du compte.",
        "Nous nous réservons le droit de suspendre ou supprimer tout compte à notre discrétion."
      ]
    },
    {
      id: "virtual-items",
      title: "6. Objets Virtuels et Warcoins",
      icon: FileText,
      content: [
        "Tous les objets virtuels, personnages, Warcoins et progression dans le jeu n'ont AUCUNE valeur monétaire réelle.",
        "Vous reconnaissez que les Warcoins et objets virtuels peuvent être modifiés, supprimés ou perdus sans compensation.",
        "Aucun remboursement ne sera accordé pour les achats virtuels ou donations.",
        "Nous nous réservons le droit de modifier l'économie du jeu, les prix et la disponibilité des objets à tout moment.",
        "Les donations sont considérées comme des contributions volontaires pour le maintien du serveur, sans contrepartie garantie."
      ]
    },
    {
      id: "data-protection",
      title: "7. Protection des Données",
      icon: Shield,
      content: [
        "Nous collectons uniquement les données nécessaires au fonctionnement du serveur (email, nom d'utilisateur, adresse IP).",
        "Vos données personnelles ne seront jamais vendues, louées ou partagées avec des tiers sans votre consentement.",
        "Nous prenons des mesures raisonnables pour protéger vos données, mais ne garantissons pas une sécurité absolue.",
        "Vous pouvez demander la suppression de vos données en nous contactant directement.",
        "En cas de violation de données, nous nous efforcerons de vous en informer dans un délai raisonnable."
      ]
    },
    {
      id: "service-modifications",
      title: "8. Modifications du Service",
      icon: AlertTriangle,
      content: [
        "Nous nous réservons le droit de modifier, suspendre ou interrompre tout aspect du serveur à tout moment.",
        "Les présentes conditions peuvent être modifiées sans préavis. Il est de votre responsabilité de vérifier régulièrement les mises à jour.",
        "Nous pouvons effectuer des maintenances, des remises à zéro (wipe) ou des changements de contenu sans compensation.",
        "Aucun préavis n'est requis pour les modifications d'urgence ou de sécurité."
      ]
    },
    {
      id: "termination",
      title: "9. Résiliation",
      icon: AlertTriangle,
      content: [
        "Nous pouvons résilier votre accès au serveur à tout moment, avec ou sans motif, avec ou sans préavis.",
        "Vous pouvez cesser d'utiliser le serveur à tout moment en supprimant votre compte.",
        "En cas de résiliation, vous perdez immédiatement tous les droits d'accès au serveur et à vos données de jeu.",
        "Les clauses relatives à la limitation de responsabilité et à la propriété intellectuelle survivent à la résiliation."
      ]
    },
    {
      id: "legal-jurisdiction",
      title: "10. Juridiction et Droit Applicable",
      icon: Scale,
      content: [
        "Les présentes conditions sont régies par le droit français.",
        "Tout litige relatif à l'utilisation du serveur sera soumis à la juridiction exclusive des tribunaux français.",
        "Si une clause de ces conditions est déclarée invalide, les autres clauses restent en vigueur.",
        "Ces conditions constituent l'intégralité de l'accord entre vous et Blackwars52."
      ]
    },
    {
      id: "contact",
      title: "11. Contact",
      icon: FileText,
      content: [
        "Pour toute question concernant ces conditions d'utilisation, contactez-nous via Discord ou notre système de support.",
        "Les demandes légales doivent être adressées par écrit à l'administration du serveur.",
        "Nous nous réservons le droit de ne pas répondre aux demandes abusives ou répétitives."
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
            Conditions d'Utilisation
          </h1>
          <p className="text-xl text-blackwars-ice-blue glow-ice max-w-3xl mx-auto mb-8">
            Veuillez lire attentivement ces conditions avant d'utiliser le serveur Blackwars52
          </p>
          
          {/* Important Notice */}
          <Card className="glass-card border-red-500/50 glow-ice-box max-w-4xl mx-auto mb-8">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 text-red-400 mb-4">
                <AlertTriangle className="w-8 h-8 flex-shrink-0" />
                <h3 className="text-xl font-bold">AVERTISSEMENT IMPORTANT</h3>
              </div>
              <p className="text-gray-300 text-left">
                Blackwars52 est un serveur privé NON OFFICIEL de World of Warcraft. En utilisant ce serveur, 
                vous acceptez tous les risques associés et reconnaissez que nous ne pouvons garantir aucune 
                continuité de service. L'utilisation se fait entièrement à vos risques et périls.
              </p>
            </CardContent>
          </Card>

          <p className="text-sm text-gray-400 mb-8">
            Dernière mise à jour : 2 Septembre 2025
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

        {/* Terms Sections */}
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
                    <p key={pIndex} className="text-gray-300 text-left leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Final Notice */}
        <div className="mt-16 text-center">
          <Card className="glass-card border-blackwars-gold/50 glow-gold-box max-w-4xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl text-blackwars-gold glow-gold">
                Acceptation des Conditions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-300">
                En continuant à utiliser le serveur Blackwars52, vous confirmez avoir lu, compris et accepté 
                l'intégralité de ces conditions d'utilisation.
              </p>
              <p className="text-sm text-gray-400">
                Ces conditions sont susceptibles d'être modifiées à tout moment. Il est de votre responsabilité 
                de vérifier régulièrement les mises à jour.
              </p>
              <Separator className="my-6 bg-blackwars-border-dark" />
              <p className="text-xs text-gray-500">
                © 2025 Blackwars52. Serveur privé non officiel. World of Warcraft© est une marque déposée de Blizzard Entertainment.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}