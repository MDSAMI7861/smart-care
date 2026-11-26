import React from 'react';
import { AlertCircle, X, ChevronRight, Siren } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const EmergencyAlertBanner = () => {
  const { emergencyAlert, setEmergencyAlert, setActiveTab } = useApp();

  if (!emergencyAlert) return null;

  return (
    <div className="bg-red-500 text-white px-6 py-3 shadow-soft flex items-center justify-between border-b border-red-600 animate-pulse">
      <div className="flex items-center gap-3">
        <div className="p-1.5 bg-white/20 rounded-lg">
          <Siren className="w-5 h-5 text-white animate-bounce" />
        </div>
        <div>
          <div className="font-extrabold text-xs tracking-wider uppercase flex items-center gap-2">
            <span>{emergencyAlert.title}</span>
            <span className="bg-white text-red-700 px-2 py-0.5 rounded text-[10px] font-bold">
              CRITICAL URGENCY - IMMEDIATE
            </span>
          </div>
          <p className="text-xs text-red-100 font-medium">
            {emergencyAlert.message}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => {
            setActiveTab('queue');
            setEmergencyAlert(null);
          }}
          className="px-3 py-1.5 bg-white text-red-700 hover:bg-red-50 rounded-lg font-bold text-xs flex items-center gap-1 transition shadow-sm"
        >
          <span>View Queue</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => setEmergencyAlert(null)}
          className="p-1 hover:bg-white/20 rounded-md transition"
          aria-label="Dismiss Alert"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
