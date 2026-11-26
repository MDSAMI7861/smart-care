import React from 'react';
import { 
  Home, 
  LayoutDashboard, 
  UserPlus, 
  Clock, 
  FolderHeart, 
  BarChart3, 
  History, 
  RotateCcw, 
  ShieldCheck, 
  Activity,
  AlertTriangle
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Sidebar = () => {
  const { activeTab, setActiveTab, patients, resetDemoData } = useApp();

  const waitingCount = patients.filter(p => p.status === 'Waiting').length;
  const criticalCount = patients.filter(p => p.urgency === 'Critical' && p.status === 'Waiting').length;

  const navigationItems = [
    { id: 'home', label: 'Overview & Home', icon: Home },
    { 
      id: 'dashboard', 
      label: 'Emergency Dashboard', 
      icon: LayoutDashboard,
      badge: criticalCount > 0 ? `${criticalCount} Alert` : null,
      badgeColor: 'bg-red-100 text-red-700'
    },
    { id: 'registration', label: 'Patient Registration', icon: UserPlus },
    { 
      id: 'queue', 
      label: 'Emergency Queue', 
      icon: Clock,
      badge: waitingCount,
      badgeColor: 'bg-primary-100 text-primary-dark'
    },
    { id: 'records', label: 'Patient Records', icon: FolderHeart },
    { id: 'analytics', label: 'Hospital Analytics', icon: BarChart3 },
    { id: 'activity', label: 'Activity & Audit Log', icon: History },
  ];

  return (
    <aside className="w-72 bg-card border-r border-border flex flex-col justify-between shrink-0 h-screen sticky top-0 overflow-y-auto">
      <div>
        {/* Brand Header */}
        <div className="p-5 border-b border-border flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-soft font-bold text-xl">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-navy text-lg tracking-tight">SmartCare</span>
              <span className="px-1.5 py-0.5 text-[10px] font-bold bg-primary/15 text-primary-dark rounded">EMS</span>
            </div>
            <p className="text-[11px] text-charcoal font-medium">Emergency Management System</p>
          </div>
        </div>

        {/* Safety pill badge */}
        <div className="mx-4 my-3 p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-[11px] flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          <span className="font-medium">Educational Simulation & Management Prototype</span>
        </div>

        {/* Navigation list */}
        <nav className="px-3 py-3 space-y-1.5">
          <div className="px-3 text-[10px] uppercase font-bold tracking-wider text-charcoal/60 mb-2">
            Main Management
          </div>
          {navigationItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-primary text-white shadow-soft'
                    : 'text-charcoal hover:bg-background hover:text-navy'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-charcoal'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge !== null && (
                  <span className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${isActive ? 'bg-white/20 text-white' : item.badgeColor}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Controls */}
      <div className="p-4 border-t border-border space-y-2.5 bg-background/50">
        <button
          onClick={resetDemoData}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-border text-xs font-semibold text-charcoal hover:text-navy hover:bg-card transition shadow-sm"
          title="Reset demonstration records"
        >
          <RotateCcw className="w-3.5 h-3.5 text-primary" />
          <span>Reset Sample Records</span>
        </button>
        <div className="flex items-center justify-between text-[11px] text-charcoal/70 px-1">
          <span className="flex items-center gap-1 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-primary" /> Unified Console
          </span>
          <span className="font-mono text-[10px]">SmartCare v3.0</span>
        </div>
      </div>
    </aside>
  );
};
