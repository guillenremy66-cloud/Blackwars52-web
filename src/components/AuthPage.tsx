import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Eye, EyeOff, Shield, Swords, Crown, ArrowLeft } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { toast } from "sonner";
import blackwarsLogo from "figma:asset/5959ff490321cac2403c0b6eceaa57f7d54ce060.png";

interface AuthPageProps {
  onBackClick?: () => void;
  defaultTab?: 'login' | 'register';
}

export function AuthPage({ onBackClick, defaultTab = 'login' }: AuthPageProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({ 
    name: '', email: '', password: '', passwordConfirmation: '', referralCode: ''
  });
  const { login, register, signInWithGoogle, signInWithDiscord } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginData.email || !loginData.password) {
      toast.error('Veuillez remplir tous les champs');
      return;
    }

    setIsLoading(true);
    try {
      await login(loginData.email, loginData.password);
      onBackClick?.();
    } catch (error) {
      // L'erreur est déjà affichée par le hook useAuth
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!registerData.name || !registerData.email || !registerData.password || !registerData.passwordConfirmation) {
      toast.error('Veuillez remplir tous les champs requis');
      return;
    }

    if (registerData.password !== registerData.passwordConfirmation) {
      toast.error('Les mots de passe ne correspondent pas');
      return;
    }

    if (registerData.password.length < 8) {
      toast.error('Le mot de passe doit contenir au moins 8 caractères');
      return;
    }

    setIsLoading(true);
    try {
      await register(
        registerData.name, 
        registerData.email, 
        registerData.password, 
        registerData.passwordConfirmation,
        registerData.referralCode || undefined
      );
      onBackClick?.();
    } catch (error) {
      // L'erreur est déjà affichée par le hook useAuth
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden pt-20 pb-20">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blackwars-dark via-blackwars-accent-dark to-blackwars-dark opacity-95"></div>
      
      {/* Animated background elements */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-blackwars-ice-blue/5 rounded-full blur-xl animate-float"></div>
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-blackwars-gold/5 rounded-full blur-xl animate-float" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-blackwars-ice-blue/3 rounded-full blur-lg animate-float" style={{ animationDelay: '2s' }}></div>

      <Card className="w-full max-w-md glass-card border-blackwars-border-dark glow-ice-box relative z-10 animate-in fade-in-0 zoom-in-95 duration-500">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <img 
                src={blackwarsLogo} 
                alt="Blackwars52" 
                className="h-16 w-auto object-contain"
              />
              <Swords className="w-8 h-8 text-blackwars-ice-blue absolute -bottom-1 -right-1 glow-ice" />
            </div>
          </div>
          <CardDescription className="text-blackwars-ice-blue glow-ice">
            Rejoignez l'aventure dans les Terres Glacées
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue={defaultTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-blackwars-accent-dark border-blackwars-border-dark">
              <TabsTrigger 
                value="login" 
                className="data-[state=active]:bg-blackwars-gold data-[state=active]:text-blackwars-dark"
              >
                Connexion
              </TabsTrigger>
              <TabsTrigger 
                value="register" 
                className="data-[state=active]:bg-blackwars-ice-blue data-[state=active]:text-blackwars-dark"
              >
                Inscription
              </TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="space-y-6 mt-6">
              {/* Social Login Buttons */}
              <div className="space-y-4">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-blackwars-border-dark"></div>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-blackwars-card-dark px-4 text-gray-400">
                      Connexion rapide
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    className="bg-white hover:bg-gray-50 text-[rgba(9,239,124,0.89)] border-gray-300 transition-all duration-300 group"
                    onClick={signInWithGoogle}
                  >
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="currentColor"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    Google
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    className="bg-[#5865F2] hover:bg-[#4752C4] text-white border-[#5865F2] hover:border-[#4752C4] transition-all duration-300 group"
                    onClick={signInWithDiscord}
                  >
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
                    </svg>
                    Discord
                  </Button>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-blackwars-border-dark"></div>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-blackwars-card-dark px-4 text-gray-400">
                      Ou avec votre compte
                    </span>
                  </div>
                </div>
              </div>

              <form className="space-y-4" onSubmit={handleLogin}>
                <div className="space-y-2">
                  <Label htmlFor="login-email" className="text-white">
                    Email
                  </Label>
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="admin@blackwars52.com"
                    value={loginData.email}
                    onChange={(e) => setLoginData(prev => ({ ...prev, email: e.target.value }))}
                    className="bg-blackwars-accent-dark border-blackwars-border-dark text-white placeholder:text-gray-400 focus:border-blackwars-gold focus:ring-blackwars-gold/20"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="login-password" className="text-white">
                    Mot de passe
                  </Label>
                  <div className="relative">
                    <Input
                      id="login-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="AdminPass123!"
                      value={loginData.password}
                      onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                      className="bg-blackwars-accent-dark border-blackwars-border-dark text-white placeholder:text-gray-400 focus:border-blackwars-gold focus:ring-blackwars-gold/20 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blackwars-gold transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="remember" 
                      className="border-blackwars-border-dark data-[state=checked]:bg-blackwars-gold data-[state=checked]:border-blackwars-gold"
                    />
                    <Label htmlFor="remember" className="text-sm text-gray-300">
                      Se souvenir de moi
                    </Label>
                  </div>
                  <button
                    type="button"
                    className="text-sm text-blackwars-ice-blue hover:text-blackwars-ice-glow transition-colors"
                  >
                    Mot de passe oublié ?
                  </button>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-blackwars-gold hover:bg-blackwars-gold/90 disabled:opacity-50 text-blackwars-dark glow-gold-box transition-all duration-300"
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="w-4 h-4 border-2 border-blackwars-dark/30 border-t-blackwars-dark rounded-full animate-spin mr-2"></div>
                      Connexion...
                    </div>
                  ) : (
                    <>
                      <Shield className="w-4 h-4 mr-2" />
                      Se connecter
                    </>
                  )}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="register" className="space-y-6 mt-6">
              {/* Social Login Buttons */}
              <div className="space-y-4">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-blackwars-border-dark"></div>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-blackwars-card-dark px-4 text-gray-400">
                      Inscription rapide
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    className="bg-white hover:bg-gray-50 text-[rgba(9,239,124,0.89)] border-gray-300 transition-all duration-300 group"
                    onClick={signInWithGoogle}
                  >
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="currentColor"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    Google
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    className="bg-[#5865F2] hover:bg-[#4752C4] text-white border-[#5865F2] hover:border-[#4752C4] transition-all duration-300 group"
                    onClick={signInWithDiscord}
                  >
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
                    </svg>
                    Discord
                  </Button>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-blackwars-border-dark"></div>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-blackwars-card-dark px-4 text-gray-400">
                      Ou créer un compte classique
                    </span>
                  </div>
                </div>
              </div>

              <form className="space-y-4" onSubmit={handleRegister}>
                <div className="space-y-2">
                  <Label htmlFor="register-username" className="text-white">
                    Nom d'utilisateur
                  </Label>
                  <Input
                    id="register-username"
                    type="text"
                    placeholder="MonHéros"
                    value={registerData.name}
                    onChange={(e) => setRegisterData(prev => ({ ...prev, name: e.target.value }))}
                    className="bg-blackwars-accent-dark border-blackwars-border-dark text-white placeholder:text-gray-400 focus:border-blackwars-ice-blue focus:ring-blackwars-ice-blue/20"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="register-email" className="text-white">
                    Adresse email
                  </Label>
                  <Input
                    id="register-email"
                    type="email"
                    placeholder="hero@azeroth.com"
                    value={registerData.email}
                    onChange={(e) => setRegisterData(prev => ({ ...prev, email: e.target.value }))}
                    className="bg-blackwars-accent-dark border-blackwars-border-dark text-white placeholder:text-gray-400 focus:border-blackwars-ice-blue focus:ring-blackwars-ice-blue/20"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="register-password" className="text-white">
                    Mot de passe
                  </Label>
                  <div className="relative">
                    <Input
                      id="register-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={registerData.password}
                      onChange={(e) => setRegisterData(prev => ({ ...prev, password: e.target.value }))}
                      className="bg-blackwars-accent-dark border-blackwars-border-dark text-white placeholder:text-gray-400 focus:border-blackwars-ice-blue focus:ring-blackwars-ice-blue/20 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blackwars-ice-blue transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirm-password" className="text-white">
                    Confirmer le mot de passe
                  </Label>
                  <div className="relative">
                    <Input
                      id="confirm-password"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={registerData.passwordConfirmation}
                      onChange={(e) => setRegisterData(prev => ({ ...prev, passwordConfirmation: e.target.value }))}
                      className="bg-blackwars-accent-dark border-blackwars-border-dark text-white placeholder:text-gray-400 focus:border-blackwars-ice-blue focus:ring-blackwars-ice-blue/20 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blackwars-ice-blue transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="referral-code" className="text-white">
                    Code de parrainage (optionnel)
                  </Label>
                  <Input
                    id="referral-code"
                    type="text"
                    placeholder="ABC123XY"
                    value={registerData.referralCode}
                    onChange={(e) => setRegisterData(prev => ({ ...prev, referralCode: e.target.value }))}
                    className="bg-blackwars-accent-dark border-blackwars-border-dark text-white placeholder:text-gray-400 focus:border-blackwars-ice-blue focus:ring-blackwars-ice-blue/20"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-start space-x-2">
                    <Checkbox 
                      id="terms" 
                      className="border-blackwars-border-dark data-[state=checked]:bg-blackwars-ice-blue data-[state=checked]:border-blackwars-ice-blue mt-1"
                    />
                    <Label htmlFor="terms" className="text-sm text-gray-300 leading-relaxed">
                      J'accepte les{" "}
                      <button
                        type="button"
                        className="text-blackwars-ice-blue hover:text-blackwars-ice-glow underline transition-colors"
                      >
                        conditions d'utilisation
                      </button>{" "}
                      et la{" "}
                      <button
                        type="button"
                        className="text-blackwars-ice-blue hover:text-blackwars-ice-glow underline transition-colors"
                      >
                        politique de confidentialité
                      </button>
                    </Label>
                  </div>

                  <div className="flex items-start space-x-2">
                    <Checkbox 
                      id="newsletter" 
                      className="border-blackwars-border-dark data-[state=checked]:bg-blackwars-ice-blue data-[state=checked]:border-blackwars-ice-blue mt-1"
                    />
                    <Label htmlFor="newsletter" className="text-sm text-gray-300">
                      Recevoir les actualités et événements du serveur
                    </Label>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-blackwars-ice-blue hover:bg-blackwars-ice-blue/90 disabled:opacity-50 text-blackwars-dark glow-ice-box transition-all duration-300"
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="w-4 h-4 border-2 border-blackwars-dark/30 border-t-blackwars-dark rounded-full animate-spin mr-2"></div>
                      Création...
                    </div>
                  ) : (
                    <>
                      <Crown className="w-4 h-4 mr-2" />
                      Créer mon compte
                    </>
                  )}
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-400">
              Déjà membre de la guilde ?{" "}
              <button 
                onClick={onBackClick}
                className="text-blackwars-gold hover:text-blackwars-gold/80 transition-colors font-medium"
              >
                Retour à l'accueil
              </button>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}