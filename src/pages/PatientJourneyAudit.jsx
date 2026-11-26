import React, { useState } from 'react';
import { 
  History, 
  Search, 
  Filter, 
  User, 
  CheckCircle2, 
  Clock, 
  FileText 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getUrgencyMeta } from '../services/urgencyService';

export const PatientJourneyAudit = () => {
  const { auditLogs, patients } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatientId, setSelectedPatientId] = useState(patients[0]?.id || '');
  const [filterAction, setFilterAction] = useState('ALL');

  const selectedPatient = patients.find(p => p.id === selectedPatientId) || patients[0];

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = 
      (log.patientName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (log.patientId || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (log.details || '').toLowerCase().includes(searchTerm.toLowerCase());

    const matchesAction = filterAction === 'ALL' || log.action === filterAction;
    return matchesSearch && matchesAction;
  });

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-navy">Activity History & Audit Trail</h1>
          <p className="text-xs text-charcoal mt-1">
            Complete transparent chronological activity log tracking all patient registrations, status updates, and care milestones.
          </p>
        </div>

        <div className="px-3.5 py-1.5 rounded-xl bg-card border border-border shadow-soft text-xs font-semibold text-navy flex items-center gap-2">
          <History className="w-4 h-4 text-primary" />
          <span>{auditLogs.length} Events Logged</span>
        </div>
      </div>

      {/* Selected Patient Timeline */}
      {selectedPatient && (
        <div className="bg-card rounded-2xl border border-border p-6 shadow-soft space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-4">
            <div>
              <h3 className="font-extrabold text-navy text-base flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                <span>Patient Lifecycle Timeline: {selectedPatient.name} ({selectedPatient.id})</span>
              </h3>
              <p className="text-xs text-charcoal mt-0.5">
                Current Status: <strong>{selectedPatient.status}</strong> • Urgency: <strong>{selectedPatient.urgency}</strong> • Contact: <strong>{selectedPatient.phone || 'N/A'}</strong>
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-navy">Select Patient:</span>
              <select
                value={selectedPatientId}
                onChange={(e) => setSelectedPatientId(e.target.value)}
                className="px-3 py-1.5 rounded-xl border border-border bg-background text-xs font-semibold text-navy focus:outline-none"
              >
                {patients.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.id})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Timeline Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {['Registration', 'Under Treatment', 'Completed'].map((stage, idx) => {
              const journeyEntry = selectedPatient.journey?.find(j => 
                j.step.toLowerCase().includes(stage.toLowerCase())
              );
              const isPassed = Boolean(journeyEntry) || 
                (stage === 'Registration') ||
                (stage === 'Under Treatment' && selectedPatient.status !== 'Waiting');

              return (
                <div 
                  key={stage}
                  className={`p-4 rounded-2xl border text-xs space-y-2 transition ${
                    isPassed ? 'bg-background border-primary/40 shadow-soft' : 'bg-background/40 border-border opacity-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="w-5 h-5 rounded-full bg-primary text-white text-[10px] font-extrabold flex items-center justify-center">
                      {idx + 1}
                    </span>
                    {isPassed && <CheckCircle2 className="w-4 h-4 text-primary" />}
                  </div>

                  <h5 className="font-extrabold text-navy text-sm">{stage}</h5>

                  {journeyEntry ? (
                    <div className="space-y-1 text-charcoal">
                      <span className="text-[10px] font-mono text-primary font-bold block">
                        {new Date(journeyEntry.time).toLocaleTimeString()}
                      </span>
                      <p className="text-[11px] leading-tight">{journeyEntry.note}</p>
                    </div>
                  ) : (
                    <p className="text-[11px] text-charcoal/60 italic">Pending Stage</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Master Activity Log Table */}
      <div className="bg-card rounded-2xl border border-border p-6 shadow-soft space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-4">
          <h3 className="font-bold text-navy text-sm flex items-center gap-2">
            <History className="w-4 h-4 text-primary" />
            <span>Hospital Operations Activity Log</span>
          </h3>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-charcoal/60 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search activity log..."
                className="pl-9 pr-3 py-1.5 rounded-xl border border-border bg-background text-xs text-navy focus:outline-none w-56"
              />
            </div>

            <select
              value={filterAction}
              onChange={(e) => setFilterAction(e.target.value)}
              className="px-2.5 py-1.5 rounded-xl border border-border bg-background text-xs font-semibold text-navy focus:outline-none"
            >
              <option value="ALL">All Event Types</option>
              <option value="PATIENT_REGISTERED">Registrations</option>
              <option value="STATUS_UPDATED">Status Transitions</option>
              <option value="TREATMENT_COMPLETED">Discharges</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-background border-b border-border text-[10px] uppercase font-bold text-charcoal">
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Event Type</th>
                <th className="py-3 px-4">Patient Name & ID</th>
                <th className="py-3 px-4">Staff Member</th>
                <th className="py-3 px-4">Activity Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredLogs.map(log => (
                <tr key={log.id} className="hover:bg-background/60 transition">
                  <td className="py-3.5 px-4 font-mono text-[11px] text-charcoal whitespace-nowrap">
                    {new Date(log.timestamp).toLocaleString([], { dateStyle: 'short', timeStyle: 'medium' })}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-navy">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-primary/10 text-primary-dark">
                      {log.action.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-navy">
                    {log.patientName || log.patientId}
                  </td>
                  <td className="py-3.5 px-4 text-charcoal">
                    {log.staff}
                  </td>
                  <td className="py-3.5 px-4 text-charcoal max-w-md">
                    {log.details}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
