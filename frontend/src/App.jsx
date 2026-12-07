import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/layout/Navbar';
import { HomePage } from './pages/HomePage';
import { DashboardPage } from './pages/DashboardPage';
import { CheckHealthPage } from './pages/CheckHealthPage';
import { checkBackendHealth } from './services/api';
import {
  getSessionHistory,
  addPredictionToHistory,
  clearSessionHistory,
} from './utils/storage';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [returnPage, setReturnPage] = useState('home');
  const [history, setHistory] = useState(() => getSessionHistory());
  const [prefillValues, setPrefillValues] = useState(null);
  const [prefillVersion, setPrefillVersion] = useState(0);
  const [backendStatus, setBackendStatus] = useState({
    isOnline: false,
    checking: true,
    error: null,
  });

  const refreshBackend = useCallback(async () => {
    setBackendStatus((prev) => ({ ...prev, checking: true }));
    const result = await checkBackendHealth();
    setBackendStatus({
      isOnline: result.ok,
      checking: false,
      error: result.error || null,
    });
  }, []);

  useEffect(() => {
    let active = true;

    const runHealthCheck = async () => {
      const result = await checkBackendHealth();
      if (!active) return;
      setBackendStatus({
        isOnline: result.ok,
        checking: false,
        error: result.error || null,
      });
    };

    runHealthCheck();
    const interval = setInterval(runHealthCheck, 30000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  const handleNavigate = (pageId) => {
    if (pageId === 'check' && activePage !== 'check') {
      setReturnPage(activePage);
    }
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartCheck = (fromPage) => {
    setReturnPage(fromPage || activePage);
    setPrefillValues(null);
    setPrefillVersion((v) => v + 1);
    setActivePage('check');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePredictionComplete = (entry) => {
    const updated = addPredictionToHistory(entry);
    setHistory(updated);
  };

  const handleRecheckMachine = (values) => {
    setReturnPage('dashboard');
    setPrefillValues(values);
    setPrefillVersion((v) => v + 1);
    setActivePage('check');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearPrefill = () => {
    setPrefillValues(null);
  };

  const handleClearHistory = () => {
    clearSessionHistory();
    setHistory([]);
  };

  const latestCheck = history.length > 0 ? history[0] : null;

  return (
    <div className="relative min-h-screen bg-[#F8F9F7] text-[#1E292B] flex flex-col overflow-x-hidden">
      {/* Subtle Ambient Background Orbs */}
      <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 left-1/4 w-[32rem] h-[32rem] rounded-full bg-sage-100/45 blur-3xl" />
        <div className="absolute top-1/3 -right-32 w-[28rem] h-[28rem] rounded-full bg-tealcalm-100/40 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 w-[26rem] h-[26rem] rounded-full bg-mistblue-100/40 blur-3xl" />
      </div>

      {/* Floating Minimal Navigation */}
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        backendStatus={backendStatus}
        onRefreshBackend={refreshBackend}
      />

      {/* Main Content */}
      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        {activePage === 'home' && (
          <HomePage
            latestCheck={latestCheck}
            backendStatus={backendStatus}
            onNavigateToCheck={() => handleStartCheck('home')}
            onNavigateToDashboard={() => handleNavigate('dashboard')}
          />
        )}

        {activePage === 'dashboard' && (
          <DashboardPage
            history={history}
            backendStatus={backendStatus}
            onNavigateToCheck={() => handleStartCheck('dashboard')}
            onRecheckMachine={handleRecheckMachine}
            onClearHistory={handleClearHistory}
          />
        )}

        {activePage === 'check' && (
          <CheckHealthPage
            onPredictionComplete={handlePredictionComplete}
            prefillValues={prefillValues}
            prefillVersion={prefillVersion}
            onClearPrefill={handleClearPrefill}
            onBack={() => handleNavigate(returnPage)}
            backLabel={returnPage === 'dashboard' ? 'Back to Dashboard' : 'Back to Home'}
          />
        )}
      </main>
    </div>
  );
}
