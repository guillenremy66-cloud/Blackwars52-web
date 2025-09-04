import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { ArrowLeft, Shield, Eye, Database, Lock, UserCheck, AlertTriangle, Globe, Mail } from "lucide-react";
import { Separator } from "./ui/separator";
import blackwarsLogo from "figma:asset/5959ff490321cac2403c0b6eceaa57f7d54ce060.png";

interface PrivacyPolicyPageProps {
  onBackClick?: () => void;
}

export function PrivacyPolicyPage({ onBackClick }: PrivacyPolicyPageProps) {
  const sections = [
    {
      id: "introduction",
      title: "1. Introduction",
      icon: Eye,
      content: [
        "Cette politique de confidentialité décrit comment Blackwars52 collecte, utilise, stocke et protège vos informations personnelles.",
        "En utilisant notre serveur, vous consentez aux pratiques décrites dans cette politique.",
        "Nous nous engageons à protéger votre vie privée et à traiter vos données de manière transparente et sécurisée.",
        "Cette politique s'applique à tous les utilisateurs du serveur Blackwars52, qu'ils soient inscrits ou visiteurs."
      ]
    },
    {
      id: "data-collection",
      title: "2. Données Collectées",
      icon: Database,
      content: [
        "Nous collectons les types de données suivants :",
        "• **Informations d'inscription** : Nom d'utilisateur, adresse e-mail, mot de passe (crypté)",
        "• **Données de jeu** : Personnages, progression, statistiques de jeu, objets virtuels",
        "• **Données techniques** : Adresse IP, type de navigateur, données de connexion, logs de serveur",
        "• **Données de communication** : Messages sur le chat du jeu, tickets de support",
        "• **Données de navigation** : Pages visitées, temps passé sur le site, clics et interactions",
        "• **Warcoins et transactions** : Historique des achats virtuels, donations, échanges",
        "Nous ne collectons JAMAIS : Numéro de carte bancaire, informations bancaires, documents d'identité"
      ]
    },
    {
      id: "data-usage",
      title: "3. Utilisation des Données",
      icon: UserCheck,
      content: [
        "Vos données sont utilisées uniquement pour :",
        "• **Fonctionnement du serveur** : Authentification, sauvegarde de progression, anti-triche",
        "• **Support technique** : Résolution de problèmes, assistance aux joueurs",
        "• **Communication** : Annonces importantes, réponses aux demandes de support",
        "• **Sécurité** : Détection de fraudes, prévention d'abus, modération",
        "• **Amélioration du service** : Statistiques anonymisées, optimisation des performances",
        "Nous ne vendons, ne louons, ni ne partageons vos données personnelles avec des tiers à des fins commerciales."
      ]
    },
    {
      id: "data-storage",
      title: "4. Stockage et Sécurité",
      icon: Lock,
      content: [
        "**Localisation** : Vos données sont stockées sur des serveurs sécurisés en France.",
        "**Cryptage** : Les mots de passe sont cryptés avec des algorithmes de hachage sécurisés.",
        "**Accès restreint** : Seuls les administrateurs autorisés peuvent accéder aux données personnelles.",
        "**Sauvegardes** : Des sauvegardes régulières sont effectuées pour prévenir la perte de données.",
        "**Durée de conservation** : Les données sont conservées tant que votre compte est actif plus 30 jours après suppression.",
        "**Mesures de sécurité** : Pare-feu, surveillance 24/7, mises à jour de sécurité régulières.",
        "Malgré nos efforts, aucun système n'est 100% sécurisé. Vous utilisez le service à vos risques."
      ]
    },
    {
      id: "cookies",
      title: "5. Cookies et Technologies Similaires",
      icon: Globe,
      content: [
        "Nous utilisons des cookies pour améliorer votre expérience :",
        "• **Cookies essentiels** : Nécessaires au fonctionnement du site (connexion, préférences)",
        "• **Cookies de performance** : Statistiques anonymes d'utilisation du site",
        "• **Cookies de préférences** : Sauvegarde de vos paramètres (langue, thème)",
        "Vous pouvez désactiver les cookies dans votre navigateur, mais cela peut affecter le fonctionnement du site.",
        "Les cookies sont automatiquement supprimés après 30 jours d'inactivité."
      ]
    },
    {
      id: "third-parties",
      title: "6. Partage avec des Tiers",
      icon: Shield,
      content: [
        "Nous ne partageons vos données personnelles qu'en cas de :",
        "• **Obligation légale** : Demande d'autorité judiciaire ou administrative française",
        "• **Protection des droits** : Défense contre une action en justice ou violation grave des conditions",
        "• **Consentement explicite** : Avec votre autorisation préalable écrite",
        "• **Prestataires techniques** : Hébergeurs sous contrat de confidentialité strict",
        "Aucune donnée n'est partagée à des fins commerciales ou publicitaires.",
        "En cas de vente ou transfert du serveur, vous serez notifiés 30 jours à l'avance."
      ]
    },
    {
      id: "user-rights",
      title: "7. Vos Droits (RGPD)",
      icon: UserCheck,
      content: [
        "Conformément au RGPD, vous disposez des droits suivants :",
        "• **Droit d'accès** : Obtenir une copie de vos données personnelles",
        "• **Droit de rectification** : Corriger des données inexactes ou incomplètes",
        "• **Droit à l'effacement** : Supprimer vos données (sous conditions)",
        "• **Droit à la portabilité** : Récupérer vos données dans un format standard",
        "• **Droit d'opposition** : Vous opposer au traitement de vos données",
        "• **Droit de limitation** : Limiter le traitement de vos données",
        "Pour exercer ces droits, contactez-nous par e-mail avec une pièce d'identité.",
        "Nous répondrons dans un délai de 30 jours maximum."
      ]
    },
    {
      id: "minors",
      title: "8. Protection des Mineurs",
      icon: Shield,
      content: [
        "**Âge minimum** : Le serveur est destiné aux personnes de 13 ans et plus.",
        "**Autorisation parentale** : Les mineurs de 13-16 ans doivent avoir l'accord de leurs parents.",
        "**Données des mineurs** : Nous appliquons des protections renforcées pour les données des mineurs.",
        "**Signalement** : Si vous apprenez qu'un mineur de moins de 13 ans s'est inscrit, contactez-nous immédiatement.",
        "**Suppression automatique** : Les comptes de mineurs non autorisés seront supprimés sans préavis."
      ]
    },
    {
      id: "data-breach",
      title: "9. Violation de Données",
      icon: AlertTriangle,
      content: [
        "En cas de violation de sécurité affectant vos données personnelles :",
        "• **Notification rapide** : Vous serez informés dans les 72 heures maximum",
        "• **Détails fournis** : Nature de la violation, données concernées, mesures prises",
        "• **Recommandations** : Actions recommandées pour protéger votre compte",
        "• **Autorités compétentes** : La CNIL sera notifiée si requis par la loi",
        "• **Transparence totale** : Aucune dissimulation de violation de données"
      ]
    },
    {
      id: "international",
      title: "10. Transferts Internationaux",
      icon: Globe,
      content: [
        "**Principe** : Vos données restent en France et dans l'Union Européenne.",
        "**Exceptions limitées** : Transferts possibles uniquement pour :",
        "  - Services techniques essentiels (sauvegarde, sécurité)",
        "  - Prestataires avec garanties de protection équivalentes au RGPD",
        "**Aucun transfert** vers des pays sans protection adéquate des données.",
        "**Notification** : Vous serez informés de tout changement de localisation des données."
      ]
    },
    {
      id: "updates",
      title: "11. Modifications de la Politique",
      icon: Eye,
      content: [
        "Cette politique peut être modifiée pour s'adapter aux évolutions légales ou techniques.",
        "**Notification des changements** : Vous serez informés par e-mail ou notification sur le site.",
        "**Délai de préavis** : 30 jours minimum avant l'entrée en vigueur des modifications importantes.",
        "**Droit de refus** : Vous pouvez supprimer votre compte si vous n'acceptez pas les modifications.",
        "**Version actuelle** : Consultez toujours la version la plus récente sur notre site."
      ]
    },
    {
      id: "contact",
      title: "12. Contact et Réclamations",
      icon: Mail,
      content: [
        "**Délégué à la protection des données** : privacy@blackwars52.fr",
        "**Demandes RGPD** : Envoyez votre demande avec pièce d'identité",
        "**Réclamations** : Vous pouvez déposer une plainte auprès de la CNIL (www.cnil.fr)",
        "**Support général** : Utilisez notre système de tickets pour les questions techniques",
        "**Délai de réponse** : 30 jours maximum pour les demandes relatives à vos données"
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
            Politique de Confidentialité
          </h1>
          <p className="text-xl text-blackwars-ice-blue glow-ice max-w-3xl mx-auto mb-8">
            Protection de vos données personnelles sur le serveur Blackwars52
          </p>
          
          {/* RGPD Notice */}
          <Card className="glass-card border-green-500/50 glow-ice-box max-w-4xl mx-auto mb-8">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 text-green-400 mb-4">
                <Shield className="w-8 h-8 flex-shrink-0" />
                <h3 className="text-xl font-bold">CONFORMITÉ RGPD</h3>
              </div>
              <p className="text-gray-300 text-left">
                Cette politique est conforme au Règlement Général sur la Protection des Données (RGPD). 
                Vos droits sont respectés et vous disposez d'un contrôle total sur vos données personnelles. 
                Nous ne collectons que les données strictement nécessaires au fonctionnement du serveur.
              </p>
            </CardContent>
          </Card>

          <p className="text-sm text-gray-400 mb-8">
            Dernière mise à jour : 2 Septembre 2025 | Entrée en vigueur : 2 Septembre 2025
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

        {/* Privacy Sections */}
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
                      {paragraph.includes('•') ? (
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

        {/* Contact Section */}
        <div className="mt-16 text-center">
          <Card className="glass-card border-blackwars-gold/50 glow-gold-box max-w-4xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl text-blackwars-gold glow-gold">
                Protection de vos Données
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-300">
                Vos données personnelles sont précieuses. Nous nous engageons à les protéger avec les plus hauts 
                standards de sécurité et de transparence.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="glass-card p-4 border-blackwars-border-dark">
                  <Shield className="w-8 h-8 text-green-400 mx-auto mb-2" />
                  <h4 className="font-bold text-white mb-2">Sécurisé</h4>
                  <p className="text-sm text-gray-400">Cryptage et protection maximale</p>
                </div>
                <div className="glass-card p-4 border-blackwars-border-dark">
                  <Eye className="w-8 h-8 text-blackwars-ice-blue mx-auto mb-2" />
                  <h4 className="font-bold text-white mb-2">Transparent</h4>
                  <p className="text-sm text-gray-400">Aucune utilisation cachée</p>
                </div>
                <div className="glass-card p-4 border-blackwars-border-dark">
                  <UserCheck className="w-8 h-8 text-blackwars-gold mx-auto mb-2" />
                  <h4 className="font-bold text-white mb-2">Contrôlé</h4>
                  <p className="text-sm text-gray-400">Vous gardez le contrôle</p>
                </div>
              </div>
              <Separator className="my-6 bg-blackwars-border-dark" />
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  variant="outline"
                  className="border-blackwars-ice-blue text-blackwars-ice-blue hover:bg-blackwars-ice-blue hover:text-blackwars-dark transition-all duration-300"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Contacter le DPO
                </Button>
                <Button 
                  variant="outline"
                  className="border-blackwars-gold text-blackwars-gold hover:bg-blackwars-gold hover:text-blackwars-dark transition-all duration-300"
                >
                  <Database className="w-4 h-4 mr-2" />
                  Gérer mes données
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-4">
                © 2025 Blackwars52. Cette politique respecte le RGPD et la loi Informatique et Libertés.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}