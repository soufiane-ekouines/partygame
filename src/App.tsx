import { useEffect, useState } from 'react';
import { ActivationPage } from './components/ActivationPage';
import { AdminDashboard } from './components/AdminDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { EtsyGuidePage } from './components/EtsyGuidePage';
import { Header, type AppRoute } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { PlayerMobileView } from './components/PlayerMobileView';
import { TvHostView } from './components/TvHostView';
import { getStoredLicense, verifyStoredLicenseOnServer } from './lib/licenseClient';
import type { GameId, PublicLicenseInfo } from './types/partyplay';

export default function App() {
  const [route, setRoute] = useState<AppRoute>('home');
  const [joinPinFromUrl, setJoinPinFromUrl] = useState<string>('');
  const [quickGameId, setQuickGameId] = useState<GameId | null>(null);
  const [license, setLicense] = useState<PublicLicenseInfo | null>(() => getStoredLicense());

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const joinPin = params.get('join');
    if (joinPin && /^\d{6}$/.test(joinPin)) {
      setJoinPinFromUrl(joinPin);
      setRoute('join');
    } else if (window.location.pathname === '/admin') {
      setRoute('admin');
    }

    verifyStoredLicenseOnServer().then((verified) => {
      setLicense(verified);
    });
  }, []);

  function handleNavigate(nextRoute: AppRoute, sectionId?: string) {
    setRoute(nextRoute);
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleQuickHostGame(gameId: GameId) {
    setQuickGameId(gameId);
    if (license) {
      setRoute('host');
    } else {
      setRoute('activate');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const hideGlobalHeader = route === 'host' || route === 'join';

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#0B0718] text-slate-50">
        {!hideGlobalHeader && (
          <Header
            currentRoute={route}
            onNavigate={handleNavigate}
            hasLicense={Boolean(license)}
          />
        )}

        {route === 'home' && (
          <LandingPage
            onNavigate={handleNavigate}
            onQuickHostGame={handleQuickHostGame}
            license={license}
          />
        )}

        {route === 'activate' && (
          <ActivationPage
            license={license}
            onLicenseUpdated={(nextLic) => {
              setLicense(nextLic);
              if (nextLic && quickGameId) {
                setRoute('host');
              }
            }}
            onNavigate={handleNavigate}
          />
        )}

        {route === 'host' && (
          <TvHostView
            license={license}
            initialGameId={quickGameId}
            onNavigate={handleNavigate}
          />
        )}

        {route === 'join' && (
          <PlayerMobileView
            initialPin={joinPinFromUrl}
            onNavigate={handleNavigate}
          />
        )}

        {route === 'guide' && <EtsyGuidePage onNavigate={handleNavigate} />}

        {route === 'admin' && <AdminDashboard onNavigate={handleNavigate} />}
      </div>
    </ErrorBoundary>
  );
}
