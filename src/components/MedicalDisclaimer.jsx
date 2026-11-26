import React, { useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';

export const MedicalDisclaimer = () => {
  const [collapsed, setCollapsed] = useState(false);

  if (collapsed) {
    return (
      <button 
        onClick={() => setCollapsed(false)}
        className="fixed bottom-4 right-4 z-40 bg-card border border-border text-navy px-3 py-1.5 rounded-full text-xs font-semibold shadow-soft-md hover:bg-amber-50 flex items-center gap-1.5 transition"
      >
        <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
        <span>Educational Disclaimer</span>
      </button>
    );
  }

  return (
    <div className="bg-amber-50 border-y border-amber-200/80 px-6 py-2.5 text-xs text-amber-950 flex items-center justify-between">
      <div className="flex items-center gap-2.5">
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
        <span className="font-medium">
          <strong className="font-bold">EDUCATIONAL PROTOTYPE:</strong> SmartCare is an illustrative emergency management web application. It does not diagnose medical conditions or replace qualified healthcare professionals. Triage decisions must be made by licensed clinicians.
        </span>
      </div>
      <button
        onClick={() => setCollapsed(true)}
        className="text-amber-700 hover:text-amber-950 p-1 rounded transition ml-4 shrink-0"
        title="Minimize notice"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
