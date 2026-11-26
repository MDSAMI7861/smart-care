import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { EmergencyAlertBanner } from './components/EmergencyAlertBanner';
import { MedicalDisclaimer } from './components/MedicalDisclaimer';

import { LandingPage } from './pages/LandingPage';
import { CommandCenter } from './pages/CommandCenter';
import { PatientRegistration } from './pages/PatientRegistration';
import { LiveQueue } from './pages/LiveQueue';
import { PatientRecords } from './pages/PatientRecords';
import { AnalyticsReports } from './pages/AnalyticsReports';
import { PatientJourneyAudit } from './pages/PatientJourneyAudit';

const MainLayout = () => {
  const { activeTab } = useApp();

  const renderActivePage = () => {
    switch (activeTab) {
      case 'home':
      case 'landing':
        return <LandingPage />;
      case 'dashboard':
      case 'command':
        return <CommandCenter />;
      case 'registration':
      case 'assessment':
        return <PatientRegistration />;
      case 'queue':
        return <LiveQueue />;
      case 'records':
        return <PatientRecords />;
      case 'analytics':
        return <AnalyticsReports />;
      case 'activity':
      case 'audit':
        return <PatientJourneyAudit />;
      default:
        return <CommandCenter />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-y-auto">
        <Header />
        <EmergencyAlertBanner />
        <MedicalDisclaimer />

        <main className="flex-1 p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {renderActivePage()}
        </main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
