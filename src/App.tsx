import React, { useState } from "react";
import { AppProvider } from "./contexts/AppProvider";
import { useAuth } from "./hooks/useAuth";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ServerStatus } from "./components/ServerStatus";
import { NewsSection } from "./components/NewsSection";
import { ExclusiveContentSection } from "./components/ExclusiveContentSection";
import { Footer } from "./components/Footer";
import { AuthPage } from "./components/AuthPage";
import { HowToPlayPage } from "./components/HowToPlayPage";
import { ShopPage } from "./components/ShopPage";
import { WarcoinPage } from "./components/WarcoinPage";
import { NewsPage } from "./components/NewsPage";
import { AdminPage } from "./components/AdminPage";
import { BugTrackerPage } from "./components/BugTrackerPage";
import { ClientPanelPage } from "./components/ClientPanelPage";
import { TermsOfServicePage } from "./components/TermsOfServicePage";
import { PrivacyPolicyPage } from "./components/PrivacyPolicyPage";
import { LegalNoticePage } from "./components/LegalNoticePage";
import { ParticleConnector } from "./components/ParticleConnector";

function AppContent() {
  const [currentPage, setCurrentPage] = useState<'home' | 'auth' | 'how-to-play' | 'shop' | 'warcoins' | 'news' | 'admin' | 'bugtracker' | 'client-panel' | 'terms' | 'privacy' | 'legal'>('home');
  const [authDefaultTab, setAuthDefaultTab] = useState<'login' | 'register'>('login');
  const { isAuthenticated, isAdmin } = useAuth();

  const handleAuthClick = () => {
    if (isAuthenticated) {
      // Si déjà connecté, aller au client panel
      setCurrentPage('client-panel');
    } else {
      setAuthDefaultTab('login');
      setCurrentPage('auth');
    }
  };

  const handleCreateAccountClick = () => {
    setAuthDefaultTab('register');
    setCurrentPage('auth');
  };

  const handleLegalPageNavigation = (page: 'terms' | 'privacy' | 'legal') => {
    setCurrentPage(page);
    // Scroll to top smoothly when navigating to legal pages
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    // Scroll to top when returning to home
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'auth':
        return (
          <AuthPage 
            onBackClick={() => setCurrentPage('home')} 
            defaultTab={authDefaultTab}
          />
        );
      case 'how-to-play':
        return (
          <HowToPlayPage 
            onBackClick={() => setCurrentPage('home')}
            onCreateAccountClick={handleCreateAccountClick}
          />
        );
      case 'shop':
        if (!isAuthenticated) {
          // Rediriger vers l'authentification si pas connecté
          setAuthDefaultTab('login');
          setCurrentPage('auth');
          return (
            <AuthPage 
              onBackClick={() => setCurrentPage('home')} 
              defaultTab="login"
            />
          );
        }
        return (
          <ShopPage 
            onBackClick={() => setCurrentPage('home')}
          />
        );
      case 'warcoins':
        if (!isAuthenticated) {
          // Rediriger vers l'authentification si pas connecté
          setAuthDefaultTab('login');
          setCurrentPage('auth');
          return (
            <AuthPage 
              onBackClick={() => setCurrentPage('home')} 
              defaultTab="login"
            />
          );
        }
        return (
          <WarcoinPage 
            onBackClick={() => setCurrentPage('home')}
          />
        );
      case 'news':
        return (
          <NewsPage 
            onBackClick={() => setCurrentPage('home')}
          />
        );
      case 'admin':
        if (!isAdmin) {
          // Rediriger vers l'accueil si pas admin
          setCurrentPage('home');
          return (
            <main>
              <HeroSection onPlayClick={() => setCurrentPage('how-to-play')} />
              <ParticleConnector className="relative z-5" />
              <NewsSection onAllNewsClick={() => setCurrentPage('news')} />
              <ParticleConnector className="relative z-5" />
              <ExclusiveContentSection />
              <ParticleConnector className="relative z-5" />
              <ServerStatus />
            </main>
          );
        }
        return (
          <AdminPage 
            onBackClick={() => setCurrentPage('home')}
          />
        );
      case 'bugtracker':
        return (
          <BugTrackerPage 
            onBackClick={() => setCurrentPage('home')}
          />
        );
      case 'client-panel':
        if (!isAuthenticated) {
          // Rediriger vers l'authentification si pas connecté
          setCurrentPage('auth');
          return (
            <AuthPage 
              onBackClick={() => setCurrentPage('home')} 
              defaultTab="login"
            />
          );
        }
        return (
          <ClientPanelPage 
            onBackClick={() => setCurrentPage('home')}
          />
        );
      case 'terms':
        return (
          <TermsOfServicePage 
            onBackClick={handleBackToHome}
          />
        );
      case 'privacy':
        return (
          <PrivacyPolicyPage 
            onBackClick={handleBackToHome}
          />
        );
      case 'legal':
        return (
          <LegalNoticePage 
            onBackClick={handleBackToHome}
          />
        );
      case 'home':
      default:
        return (
          <main>
            <HeroSection onPlayClick={() => setCurrentPage('how-to-play')} />
            <ParticleConnector className="relative z-5" />
            <NewsSection onAllNewsClick={() => setCurrentPage('news')} />
            <ParticleConnector className="relative z-5" />
            <ExclusiveContentSection />
            <ParticleConnector className="relative z-5" />
            <ServerStatus />
          </main>
        );
    }
  };

  return (
    <div className="dark min-h-screen">
      <Header 
        onAuthClick={handleAuthClick}
        onPlayClick={() => setCurrentPage('how-to-play')}
        onShopClick={() => setCurrentPage('shop')}
        onWarcoinsClick={() => setCurrentPage('warcoins')}
        onHomeClick={() => setCurrentPage('home')}
        onNewsClick={() => setCurrentPage('news')}
        onAdminClick={() => setCurrentPage('admin')}
        onBugTrackerClick={() => setCurrentPage('bugtracker')}
        onClientPanelClick={() => setCurrentPage('client-panel')}
        onTermsClick={() => handleLegalPageNavigation('terms')}
        onPrivacyClick={() => handleLegalPageNavigation('privacy')}
        onLegalClick={() => handleLegalPageNavigation('legal')}
      />
      {renderPage()}
      <Footer 
        onTermsClick={() => handleLegalPageNavigation('terms')} 
        onPrivacyClick={() => handleLegalPageNavigation('privacy')} 
        onLegalClick={() => handleLegalPageNavigation('legal')} 
      />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}