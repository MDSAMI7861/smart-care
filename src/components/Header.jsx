import React from 'react';
import { Clock, UserPlus, Shield, HeartPulse } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Header = () => {
  const { activeTab, setActiveTab, patients } = useApp();
  const waitingPatients = patients.filter(p => p.status === 'Waiting');
  const critical = waitingPatients.filter(p => p.urgency === 'Critical').length;

  const getPageTitle = () => {
    switch (activeTab) {
      case 'home': return 'SmartCare – Hospital Emergency Overview';
      case 'dashboard': return 'Emergency Management Dashboard';
      case 'registration': return 'Patient Intake & Registration';
      case 'queue': return 'Live Emergency Queue';
      case 'records': return 'Hospital Patient Records';
      case 'analytics': return 'Emergency Operations Analytics';
      case 'activity': return 'Recent Patient Activity & Audit Trail';
      default: return 'SmartCare – Emergency Management System';
    }
  };

  return (
    <header className="h-16 border-b border-border bg-card px-6 flex items-center justify-between sticky top-0 z-30 shadow-soft">
      {/* Page Title & Status Badge */}
      <div className="flex items-center gap-3">
        <h2 className="text-lg font-bold text-navy">{getPageTitle()}</h2>
        <span className="hidden md:inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sage-50 text-sage-dark border border-sage/40">
          Live Operational System
        </span>
      </div>

      {/* Quick Status Bar */}
      <div className="flex items-center gap-4">
        {/* Waiting queue quick pill */}
        <div 
          onClick={() => setActiveTab('queue')}
          className="cursor-pointer flex items-center gap-2 px-3 py-1.5 rounded-full bg-background border border-border hover:border-primary/50 transition text-xs font-medium text-navy shadow-sm"
        >
          <Clock className="w-3.5 h-3.5 text-primary" />
          <span>Waiting: <strong>{waitingPatients.length}</strong></span>
          {critical > 0 && (
            <span className="px-1.5 py-0.2 rounded-full bg-red-100 text-red-700 font-bold text-[10px] animate-pulse">
              {critical} Critical
            </span>
          )}
        </div>

        {/* Rapid Patient Registration CTA */}
        <button
          onClick={() => setActiveTab('registration')}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary hover:bg-primary-dark text-white font-semibold text-xs shadow-soft transition"
        >
          <UserPlus className="w-4 h-4" />
          <span>+ Register Patient</span>
        </button>
      </div>
    </header>
  );
};
