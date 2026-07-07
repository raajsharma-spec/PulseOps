import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Toasts } from './components/Toasts';
import { TopBar } from './components/TopBar';
import { AboutPage } from './pages/AboutPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { DashboardPage } from './pages/DashboardPage';
import { InsightsPage } from './pages/InsightsPage';
import { JourneyPage } from './pages/JourneyPage';
import { OperationsPage } from './pages/OperationsPage';
import { PlannerPage } from './pages/PlannerPage';
import { QueuePage } from './pages/QueuePage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';
import usePulseStore from './store/usePulseStore';

function AppContent() {
  const location = useLocation();
  const activeModule = usePulseStore((state) => state.activeModule);
  const setActiveModule = usePulseStore((state) => state.setActiveModule);
  const loadInitialData = usePulseStore((state) => state.loadInitialData);
  const advanceSimulation = usePulseStore((state) => state.advanceSimulation);
  const isHydrated = usePulseStore((state) => state.isHydrated);
  const isSimulationRunning = usePulseStore((state) => state.isSimulationRunning);
  const settings = usePulseStore((state) => state.settings);

  useEffect(() => {
    void loadInitialData();
  }, [loadInitialData]);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    const interval = window.setInterval(() => {
      if (isSimulationRunning) {
        void advanceSimulation();
      }
    }, 2500 / Math.max(settings.speed, 1));

    return () => window.clearInterval(interval);
  }, [advanceSimulation, isHydrated, isSimulationRunning, settings.speed]);

  useEffect(() => {
    const nextModule = location.pathname.replace('/', '') || 'dashboard';
    if (nextModule !== activeModule) {
      setActiveModule(nextModule);
    }
  }, [activeModule, location.pathname, setActiveModule]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.theme === 'dark');
    document.documentElement.style.colorScheme = settings.theme;
  }, [settings.theme]);

  return (
    <div className={`min-h-screen ${settings.theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1">
          <TopBar />
          <main className="p-4 sm:p-6">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/journey" element={<JourneyPage />} />
              <Route path="/operations" element={<OperationsPage />} />
              <Route path="/queue" element={<QueuePage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/insights" element={<InsightsPage />} />
              <Route path="/planner" element={<PlannerPage />} />
              <Route path="/reports" element={<ReportsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/about" element={<AboutPage />} />
            </Routes>
          </main>
        </div>
      </div>
      <Toasts />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
