import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  Download, 
  Trash2, 
  Eye, 
  Printer, 
  Plus, 
  CheckCircle2, 
  Clock, 
  Phone,
  X 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { URGENCY_CONFIG, getUrgencyMeta } from '../services/urgencyService';

export const PatientRecords = () => {
  const { patients, deletePatient, setActiveTab } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [urgencyFilter, setUrgencyFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [viewPatientModal, setViewPatientModal] = useState(null);
  const [printSummaryModal, setPrintSummaryModal] = useState(null);

  // Filter patients
  const filteredPatients = patients.filter(pt => {
    const matchesSearch = 
      pt.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pt.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (pt.phone && pt.phone.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (pt.mainSymptom && pt.mainSymptom.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesUrgency = urgencyFilter === 'ALL' || pt.urgency === urgencyFilter;
    const matchesStatus = statusFilter === 'ALL' || pt.status === statusFilter;

    return matchesSearch && matchesUrgency && matchesStatus;
  });

  // Export CSV
  const handleExportCSV = () => {
    const headers = ['ID', 'Name', 'Age', 'Gender', 'Phone', 'Urgency', 'Status', 'Registered At', 'Chief Complaint', 'HR', 'SpO2', 'BP_Sys', 'BP_Dia', 'Temp'];
    const rows = filteredPatients.map(p => [
      p.id,
      `"${p.name}"`,
      p.age,
      p.gender,
      `"${p.phone || ''}"`,
      p.urgency,
      p.status,
      `"${p.registeredAt}"`,
      `"${(p.mainSymptom || '').replace(/"/g, '""')}"`,
      p.vitals?.heartRate || '',
      p.vitals?.oxygenSat || '',
      p.vitals?.bloodPressureSys || '',
      p.vitals?.bloodPressureDia || '',
      p.vitals?.temperature || ''
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `SmartCare_Patients_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-navy">Hospital Patient Records</h1>
          <p className="text-xs text-charcoal mt-1">
            Search, review, filter, export, and manage all previously registered emergency patient records.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 rounded-xl border border-border bg-card hover:bg-background text-navy font-bold text-xs flex items-center gap-1.5 transition shadow-soft"
          >
            <Download className="w-4 h-4 text-primary" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => setActiveTab('registration')}
            className="px-4 py-2 bg-primary hover:bg-primary-dark text-white font-bold text-xs rounded-xl shadow-soft transition flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>+ Register Patient</span>
          </button>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-card rounded-2xl border border-border p-4 shadow-soft flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-charcoal/60 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search patients by name, ID, or phone..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-border bg-background text-xs text-navy focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto flex-wrap">
          <div className="flex items-center gap-1.5 text-xs text-charcoal">
            <Filter className="w-3.5 h-3.5 text-primary" />
            <span>Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-border bg-background text-xs text-navy font-semibold focus:outline-none"
            >
              <option value="ALL">All Statuses</option>
              <option value="Waiting">Waiting in Queue</option>
              <option value="Under Treatment">Under Treatment</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-charcoal">
            <span>Urgency:</span>
            <select
              value={urgencyFilter}
              onChange={(e) => setUrgencyFilter(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-border bg-background text-xs text-navy font-semibold focus:outline-none"
            >
              <option value="ALL">All Urgencies</option>
              <option value="Critical">Critical</option>
              <option value="High">High Urgency</option>
              <option value="Moderate">Moderate Urgency</option>
              <option value="Low">Low Urgency</option>
            </select>
          </div>
        </div>
      </div>

      {/* Patient Records Table */}
      <div className="bg-card rounded-2xl border border-border shadow-soft overflow-hidden">
        {filteredPatients.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-background border-b border-border text-[11px] uppercase font-bold text-charcoal">
                  <th className="py-3.5 px-4">Patient Name & ID</th>
                  <th className="py-3.5 px-4">Urgency Level</th>
                  <th className="py-3.5 px-4">Current Status</th>
                  <th className="py-3.5 px-4">Contact Phone</th>
                  <th className="py-3.5 px-4">Chief Complaint</th>
                  <th className="py-3.5 px-4">Registered Date</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredPatients.map(pt => {
                  const cfg = getUrgencyMeta(pt.urgency);
                  return (
                    <tr key={pt.id} className="hover:bg-background/60 transition">
                      {/* Name & ID */}
                      <td className="py-4 px-4">
                        <div className="font-bold text-navy text-sm">{pt.name}</div>
                        <div className="text-[11px] text-charcoal">{pt.id} • {pt.age} yrs • {pt.gender}</div>
                      </td>

                      {/* Urgency */}
                      <td className="py-4 px-4">
                        <span 
                          className="px-2.5 py-1 rounded-lg text-xs font-extrabold inline-block"
                          style={{ backgroundColor: cfg.lightBg, color: cfg.hex }}
                        >
                          {pt.urgency}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="py-4 px-4">
                        <span className={`px-2.5 py-0.5 rounded-full font-bold text-[11px] inline-block ${
                          pt.status === 'Waiting'
                            ? 'bg-amber-100 text-amber-800'
                            : pt.status === 'Under Treatment'
                            ? 'bg-primary-100 text-primary-dark'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {pt.status}
                        </span>
                      </td>

                      {/* Phone */}
                      <td className="py-4 px-4 font-mono text-[11px] text-charcoal">
                        {pt.phone || 'N/A'}
                      </td>

                      {/* Chief Complaint */}
                      <td className="py-4 px-4 max-w-xs">
                        <p className="font-medium text-navy truncate" title={pt.mainSymptom}>
                          {pt.mainSymptom}
                        </p>
                      </td>

                      {/* Registered Date */}
                      <td className="py-4 px-4 text-charcoal text-[11px]">
                        {new Date(pt.registeredAt).toLocaleDateString([], { month: 'short', day: 'numeric' })} at {new Date(pt.registeredAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-4 text-right space-x-1.5 whitespace-nowrap">
                        <button
                          onClick={() => setViewPatientModal(pt)}
                          className="p-1.5 rounded-lg border border-border text-navy hover:bg-background transition"
                          title="View Full Profile"
                        >
                          <Eye className="w-4 h-4 text-primary" />
                        </button>
                        <button
                          onClick={() => setPrintSummaryModal(pt)}
                          className="p-1.5 rounded-lg border border-border text-navy hover:bg-background transition"
                          title="Printable Triage Summary"
                        >
                          <Printer className="w-4 h-4 text-charcoal" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Are you sure you want to delete patient record ${pt.name} (${pt.id})?`)) {
                              deletePatient(pt.id);
                            }
                          }}
                          className="p-1.5 rounded-lg border border-border text-red-600 hover:bg-red-50 transition"
                          title="Delete Record"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center text-xs text-charcoal">
            No matching patient records found.
          </div>
        )}
      </div>

      {/* Patient Profile Modal */}
      {viewPatientModal && (
        <div className="fixed inset-0 z-50 bg-navy/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl border border-border max-w-2xl w-full p-6 shadow-soft-lg space-y-5 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <h3 className="font-extrabold text-navy text-lg">{viewPatientModal.name}</h3>
                <p className="text-xs text-charcoal">{viewPatientModal.id} • {viewPatientModal.age} years • {viewPatientModal.gender} • {viewPatientModal.phone}</p>
              </div>
              <button 
                onClick={() => setViewPatientModal(null)}
                className="p-1.5 hover:bg-background rounded-lg"
              >
                <X className="w-5 h-5 text-charcoal" />
              </button>
            </div>

            {/* Urgency & Status Card */}
            <div className="p-4 rounded-xl border flex items-center justify-between" style={{ backgroundColor: getUrgencyMeta(viewPatientModal.urgency).lightBg, borderColor: getUrgencyMeta(viewPatientModal.urgency).hex + '60' }}>
              <div>
                <span className="font-extrabold text-sm uppercase" style={{ color: getUrgencyMeta(viewPatientModal.urgency).hex }}>
                  {viewPatientModal.urgency} Urgency Level
                </span>
                <p className="text-xs text-charcoal mt-0.5">Target Response: {getUrgencyMeta(viewPatientModal.urgency).targetTime}</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-white text-navy shadow-sm">
                Status: {viewPatientModal.status}
              </span>
            </div>

            {/* Details */}
            <div className="space-y-2 text-xs">
              <p className="text-charcoal"><strong className="text-navy">Chief Presenting Complaint:</strong> {viewPatientModal.mainSymptom}</p>
              {viewPatientModal.symptoms && viewPatientModal.symptoms.length > 0 && (
                <div>
                  <strong className="text-navy">Recorded Symptoms:</strong>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {viewPatientModal.symptoms.map((s, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-lg bg-background border border-border text-charcoal text-[11px]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {viewPatientModal.notes && (
                <p className="text-charcoal"><strong className="text-navy">Clinical Notes:</strong> {viewPatientModal.notes}</p>
              )}
            </div>

            {/* Vitals Summary */}
            {viewPatientModal.vitals && (
              <div className="space-y-2">
                <h4 className="font-bold text-navy text-xs uppercase tracking-wider">Recorded Vital Signs</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                  <div className="p-2.5 bg-background rounded-xl border border-border text-center">
                    <span className="text-[10px] text-charcoal block">Heart Rate</span>
                    <span className="font-extrabold text-navy">{viewPatientModal.vitals.heartRate ? `${viewPatientModal.vitals.heartRate} bpm` : 'N/A'}</span>
                  </div>
                  <div className="p-2.5 bg-background rounded-xl border border-border text-center">
                    <span className="text-[10px] text-charcoal block">Oxygen Sat</span>
                    <span className="font-extrabold text-navy">{viewPatientModal.vitals.oxygenSat ? `${viewPatientModal.vitals.oxygenSat}%` : 'N/A'}</span>
                  </div>
                  <div className="p-2.5 bg-background rounded-xl border border-border text-center">
                    <span className="text-[10px] text-charcoal block">Blood Pressure</span>
                    <span className="font-extrabold text-navy">{viewPatientModal.vitals.bloodPressureSys ? `${viewPatientModal.vitals.bloodPressureSys}/${viewPatientModal.vitals.bloodPressureDia}` : 'N/A'}</span>
                  </div>
                  <div className="p-2.5 bg-background rounded-xl border border-border text-center">
                    <span className="text-[10px] text-charcoal block">Temperature</span>
                    <span className="font-extrabold text-navy">{viewPatientModal.vitals.temperature ? `${viewPatientModal.vitals.temperature}°C` : 'N/A'}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Journey history */}
            <div className="space-y-2">
              <h4 className="font-bold text-navy text-xs uppercase tracking-wider">Patient Care Timeline</h4>
              <div className="space-y-2 border-l-2 border-primary/30 pl-3">
                {viewPatientModal.journey?.map((j, i) => (
                  <div key={i} className="text-xs space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-navy">{j.step}</span>
                      <span className="text-[10px] font-mono text-charcoal/70">
                        {new Date(j.time).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                      </span>
                    </div>
                    <p className="text-charcoal text-[11px]">{j.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setViewPatientModal(null)}
                className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl"
              >
                Close Record
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Printable Triage Summary Modal */}
      {printSummaryModal && (
        <div className="fixed inset-0 z-50 bg-navy/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl border border-border max-w-lg w-full p-8 shadow-soft-lg space-y-6">
            <div className="border-b-2 border-navy pb-4 flex items-center justify-between">
              <div>
                <h2 className="font-extrabold text-navy text-xl">SMARTCARE EMERGENCY CARD</h2>
                <p className="text-xs text-charcoal">Official Emergency Intake Summary</p>
              </div>
              <div className="text-right">
                <span className="text-xs font-mono font-bold text-navy">{printSummaryModal.id}</span>
                <p className="text-[10px] text-charcoal">{new Date().toLocaleDateString()}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="text-charcoal">Patient Name:</p>
                <p className="font-bold text-navy text-base">{printSummaryModal.name}</p>
              </div>
              <div>
                <p className="text-charcoal">Age / Gender:</p>
                <p className="font-bold text-navy text-base">{printSummaryModal.age} yrs / {printSummaryModal.gender}</p>
              </div>
              <div>
                <p className="text-charcoal">Contact Phone:</p>
                <p className="font-bold text-navy">{printSummaryModal.phone || 'N/A'}</p>
              </div>
              <div>
                <p className="text-charcoal">Status:</p>
                <p className="font-bold text-navy">{printSummaryModal.status}</p>
              </div>
            </div>

            <div className="p-3 rounded-xl border bg-background" style={{ borderColor: getUrgencyMeta(printSummaryModal.urgency).hex }}>
              <span className="text-[10px] uppercase font-bold text-charcoal block">Assigned Urgency Tier</span>
              <span className="text-lg font-extrabold" style={{ color: getUrgencyMeta(printSummaryModal.urgency).hex }}>
                {printSummaryModal.urgency}
              </span>
              <p className="text-xs text-charcoal mt-1">
                Target Response Time: <strong>{getUrgencyMeta(printSummaryModal.urgency).targetTime}</strong>
              </p>
            </div>

            <div className="text-xs space-y-1">
              <p className="font-bold text-navy">Presenting Complaint:</p>
              <p className="text-charcoal bg-background p-2.5 rounded-lg border border-border">{printSummaryModal.mainSymptom}</p>
            </div>

            <div className="border-t border-border pt-4 text-[10px] text-charcoal flex justify-between items-center">
              <span>SmartCare – Emergency Management System</span>
              <button
                onClick={() => setPrintSummaryModal(null)}
                className="px-4 py-2 bg-primary text-white font-bold rounded-lg text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
