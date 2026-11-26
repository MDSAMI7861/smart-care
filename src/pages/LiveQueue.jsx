import React, { useState } from 'react';
import { 
  Clock, 
  Search, 
  Filter, 
  CheckCircle2, 
  Phone, 
  Eye, 
  UserCheck, 
  Activity, 
  RotateCcw, 
  X,
  UserPlus
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { URGENCY_CONFIG, getUrgencyMeta } from '../services/urgencyService';

export const LiveQueue = () => {
  const { patients, updatePatientStatus, setActiveTab } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [urgencyFilter, setUrgencyFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [statusModalPatient, setStatusModalPatient] = useState(null);
  const [statusNote, setStatusNote] = useState('');
  const [targetStatus, setTargetStatus] = useState('Under Treatment');

  // Elapsed wait time calculator
  const getElapsedWait = (registeredAt) => {
    if (!registeredAt) return '0 mins';
    const diffMs = Date.now() - new Date(registeredAt).getTime();
    const mins = Math.max(0, Math.floor(diffMs / 60000));
    if (mins >= 60) {
      const hrs = Math.floor(mins / 60);
      const rem = mins % 60;
      return `${hrs}h ${rem}m`;
    }
    return `${mins} mins`;
  };

  // Filtered and sorted patients
  // Sorting:
  // 1. Waiting and Under Treatment first, Completed last
  // 2. By urgency level (1: Critical, 2: High, 3: Moderate, 4: Low)
  // 3. By arrival time (earlier first)
  const filteredPatients = patients.filter(pt => {
    const matchesSearch = 
      pt.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pt.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (pt.phone && pt.phone.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (pt.mainSymptom && pt.mainSymptom.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesUrgency = urgencyFilter === 'ALL' || pt.urgency === urgencyFilter;
    const matchesStatus = statusFilter === 'ALL' || pt.status === statusFilter;

    return matchesSearch && matchesUrgency && matchesStatus;
  }).sort((a, b) => {
    // Put completed at the bottom if viewing all
    if (a.status === 'Completed' && b.status !== 'Completed') return 1;
    if (b.status === 'Completed' && a.status !== 'Completed') return -1;

    // Then sort by urgencyLevel (1 first)
    if (a.urgencyLevel !== b.urgencyLevel) {
      return (a.urgencyLevel || 4) - (b.urgencyLevel || 4);
    }

    // Then chronological arrival
    return new Date(a.registeredAt).getTime() - new Date(b.registeredAt).getTime();
  });

  const waitingCount = patients.filter(p => p.status === 'Waiting').length;
  const inTreatmentCount = patients.filter(p => p.status === 'Under Treatment').length;

  const handleOpenStatusModal = (patient, defaultNext) => {
    setStatusModalPatient(patient);
    setTargetStatus(defaultNext);
    setStatusNote('');
  };

  const handleConfirmStatusUpdate = () => {
    if (!statusModalPatient) return;
    updatePatientStatus(statusModalPatient.id, targetStatus, statusNote);
    setStatusModalPatient(null);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-navy">Live Emergency Queue</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-primary/10 text-primary-dark">
              {waitingCount} Waiting • {inTreatmentCount} In Treatment
            </span>
          </div>
          <p className="text-xs text-charcoal mt-1">
            Organized live patient emergency queue prioritized by clinical urgency level and arrival timestamp.
          </p>
        </div>

        <button
          onClick={() => setActiveTab('registration')}
          className="px-4 py-2.5 bg-primary hover:bg-primary-dark text-white font-bold text-xs rounded-xl shadow-soft transition flex items-center gap-2 self-start md:self-auto"
        >
          <UserPlus className="w-4 h-4" />
          <span>+ Register New Patient</span>
        </button>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-card rounded-2xl border border-border p-4 shadow-soft flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-charcoal/60 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, ID, or phone..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-border bg-background text-xs text-navy focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
        </div>

        {/* Filter dropdowns */}
        <div className="flex items-center gap-3 w-full md:w-auto flex-wrap">
          <div className="flex items-center gap-1.5 text-xs text-charcoal">
            <Filter className="w-3.5 h-3.5 text-primary" />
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

          <div className="flex items-center gap-1.5 text-xs text-charcoal">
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
        </div>
      </div>

      {/* Queue Table */}
      <div className="bg-card rounded-2xl border border-border shadow-soft overflow-hidden">
        {filteredPatients.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-background border-b border-border text-[11px] uppercase font-bold text-charcoal">
                  <th className="py-3.5 px-4 w-12 text-center">#</th>
                  <th className="py-3.5 px-4">Patient Information</th>
                  <th className="py-3.5 px-4">Urgency Level</th>
                  <th className="py-3.5 px-4">Contact Phone</th>
                  <th className="py-3.5 px-4">Symptoms / Chief Complaint</th>
                  <th className="py-3.5 px-4">Wait Time</th>
                  <th className="py-3.5 px-4">Current Status</th>
                  <th className="py-3.5 px-4 text-right">Update Status / Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredPatients.map((patient, index) => {
                  const cfg = getUrgencyMeta(patient.urgency);
                  const isCritical = patient.urgency === 'Critical' && patient.status === 'Waiting';

                  return (
                    <tr 
                      key={patient.id} 
                      className={`hover:bg-background/60 transition ${isCritical ? 'bg-red-50/20' : ''}`}
                    >
                      {/* Index / Position */}
                      <td className="py-4 px-4 text-center font-bold text-navy">
                        {index + 1}
                      </td>

                      {/* Patient Details */}
                      <td className="py-4 px-4">
                        <div className="font-bold text-navy text-sm">{patient.name}</div>
                        <div className="text-[11px] text-charcoal">
                          {patient.id} • {patient.age} yrs • {patient.gender}
                        </div>
                      </td>

                      {/* Urgency Badge */}
                      <td className="py-4 px-4">
                        <span 
                          className="px-2.5 py-1 rounded-lg text-xs font-extrabold inline-block"
                          style={{ backgroundColor: cfg.lightBg, color: cfg.hex }}
                        >
                          {patient.urgency}
                        </span>
                        <span className="block text-[10px] text-charcoal/70 mt-0.5">
                          Target: {cfg.targetTime}
                        </span>
                      </td>

                      {/* Contact Phone */}
                      <td className="py-4 px-4 font-mono text-[11px] text-charcoal">
                        <div className="flex items-center gap-1.5">
                          <Phone className="w-3 h-3 text-primary shrink-0" />
                          <span>{patient.phone || 'N/A'}</span>
                        </div>
                      </td>

                      {/* Symptoms */}
                      <td className="py-4 px-4 max-w-xs">
                        <p className="font-semibold text-navy truncate" title={patient.mainSymptom}>
                          {patient.mainSymptom}
                        </p>
                        {patient.symptoms && patient.symptoms.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {patient.symptoms.slice(0, 2).map((s, i) => (
                              <span key={i} className="text-[10px] px-1.5 py-0.2 rounded bg-background border border-border text-charcoal">
                                {s}
                              </span>
                            ))}
                            {patient.symptoms.length > 2 && (
                              <span className="text-[10px] text-charcoal/70">+{patient.symptoms.length - 2} more</span>
                            )}
                          </div>
                        )}
                      </td>

                      {/* Wait Time */}
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-1.5 font-semibold text-navy">
                          <Clock className="w-3.5 h-3.5 text-primary" />
                          <span>{getElapsedWait(patient.registeredAt)}</span>
                        </div>
                        <span className="text-[10px] text-charcoal block mt-0.5">
                          Reg: {new Date(patient.registeredAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="py-4 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold inline-block ${
                          patient.status === 'Waiting'
                            ? 'bg-amber-100 text-amber-800'
                            : patient.status === 'Under Treatment'
                            ? 'bg-primary-100 text-primary-dark'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {patient.status}
                        </span>
                      </td>

                      {/* Quick Action Buttons */}
                      <td className="py-4 px-4 text-right space-x-1.5 whitespace-nowrap">
                        {patient.status === 'Waiting' && (
                          <button
                            onClick={() => handleOpenStatusModal(patient, 'Under Treatment')}
                            className="px-3 py-1.5 bg-primary hover:bg-primary-dark text-white rounded-lg font-bold text-xs shadow-soft transition"
                          >
                            Admit
                          </button>
                        )}

                        {patient.status === 'Under Treatment' && (
                          <button
                            onClick={() => handleOpenStatusModal(patient, 'Completed')}
                            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-xs shadow-soft transition"
                          >
                            Discharge
                          </button>
                        )}

                        <button
                          onClick={() => setSelectedPatient(patient)}
                          className="p-1.5 rounded-lg border border-border text-navy hover:bg-background transition"
                          title="View Patient Details"
                        >
                          <Eye className="w-4 h-4 text-primary" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-16 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-navy text-base">No Matching Patients Found</h3>
            <p className="text-xs text-charcoal max-w-sm mx-auto">
              There are no patient records matching your active search or filter selection.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setUrgencyFilter('ALL');
                setStatusFilter('ALL');
              }}
              className="px-4 py-2 bg-card border border-border text-navy font-bold text-xs rounded-xl shadow-soft transition"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      {/* Update Status Modal */}
      {statusModalPatient && (
        <div className="fixed inset-0 z-50 bg-navy/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl border border-border max-w-md w-full p-6 shadow-soft-lg space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="font-extrabold text-navy text-base flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-primary" />
                <span>Update Patient Status</span>
              </h3>
              <button 
                onClick={() => setStatusModalPatient(null)}
                className="p-1 hover:bg-background rounded-lg"
              >
                <X className="w-4 h-4 text-charcoal" />
              </button>
            </div>

            <div className="p-3 bg-background rounded-xl border border-border text-xs space-y-1">
              <p className="font-bold text-navy text-sm">{statusModalPatient.name}</p>
              <p className="text-charcoal">{statusModalPatient.id} • Urgency: <strong>{statusModalPatient.urgency}</strong></p>
              <p className="text-charcoal italic">{statusModalPatient.mainSymptom}</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-navy mb-1.5">Select New Status</label>
              <div className="grid grid-cols-3 gap-2">
                {['Waiting', 'Under Treatment', 'Completed'].map(st => (
                  <button
                    type="button"
                    key={st}
                    onClick={() => setTargetStatus(st)}
                    className={`py-2 px-2 rounded-xl text-xs font-bold transition border ${
                      targetStatus === st
                        ? 'bg-primary text-white border-primary shadow-soft'
                        : 'bg-background border-border text-charcoal hover:bg-card'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-navy mb-1">Status Transition Notes</label>
              <textarea
                rows={2}
                value={statusNote}
                onChange={(e) => setStatusNote(e.target.value)}
                placeholder="e.g. Admitted to cubicle, prescribed meds, stabilized..."
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-navy focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setStatusModalPatient(null)}
                className="px-4 py-2 text-xs font-bold rounded-xl border border-border text-charcoal hover:bg-background"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmStatusUpdate}
                className="px-5 py-2 text-xs font-bold rounded-xl bg-primary text-white hover:bg-primary-dark transition shadow-soft"
              >
                Apply Status Update
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Patient Details Modal */}
      {selectedPatient && (
        <div className="fixed inset-0 z-50 bg-navy/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl border border-border max-w-lg w-full p-6 shadow-soft-lg space-y-5 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <h3 className="font-extrabold text-navy text-lg">{selectedPatient.name}</h3>
                <p className="text-xs text-charcoal">{selectedPatient.id} • {selectedPatient.age} yrs • {selectedPatient.gender}</p>
              </div>
              <button 
                onClick={() => setSelectedPatient(null)}
                className="p-1 hover:bg-background rounded-lg"
              >
                <X className="w-5 h-5 text-charcoal" />
              </button>
            </div>

            {/* Urgency and Status pill */}
            <div className="p-3.5 rounded-xl border flex items-center justify-between" style={{ backgroundColor: getUrgencyMeta(selectedPatient.urgency).lightBg, borderColor: getUrgencyMeta(selectedPatient.urgency).hex + '60' }}>
              <div>
                <span className="font-extrabold text-sm" style={{ color: getUrgencyMeta(selectedPatient.urgency).hex }}>
                  {selectedPatient.urgency} Urgency
                </span>
                <p className="text-xs text-charcoal mt-0.5">Target Response: {getUrgencyMeta(selectedPatient.urgency).targetTime}</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-white text-navy shadow-sm">
                Status: {selectedPatient.status}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <p className="text-charcoal"><strong className="text-navy">Phone Contact:</strong> {selectedPatient.phone || 'N/A'}</p>
              <p className="text-charcoal"><strong className="text-navy">Chief Complaint:</strong> {selectedPatient.mainSymptom}</p>
              {selectedPatient.notes && (
                <p className="text-charcoal"><strong className="text-navy">Clinical Notes:</strong> {selectedPatient.notes}</p>
              )}
            </div>

            {/* Vitals Summary */}
            {selectedPatient.vitals && (
              <div className="space-y-2">
                <h4 className="font-bold text-navy text-xs uppercase tracking-wider">Recorded Vital Signs</h4>
                <div className="grid grid-cols-4 gap-2 text-xs">
                  <div className="p-2 bg-background rounded-xl border border-border text-center">
                    <span className="text-[10px] text-charcoal block">Heart Rate</span>
                    <span className="font-bold text-navy">{selectedPatient.vitals.heartRate ? `${selectedPatient.vitals.heartRate} bpm` : 'N/A'}</span>
                  </div>
                  <div className="p-2 bg-background rounded-xl border border-border text-center">
                    <span className="text-[10px] text-charcoal block">SpO₂</span>
                    <span className="font-bold text-navy">{selectedPatient.vitals.oxygenSat ? `${selectedPatient.vitals.oxygenSat}%` : 'N/A'}</span>
                  </div>
                  <div className="p-2 bg-background rounded-xl border border-border text-center">
                    <span className="text-[10px] text-charcoal block">BP</span>
                    <span className="font-bold text-navy">{selectedPatient.vitals.bloodPressureSys ? `${selectedPatient.vitals.bloodPressureSys}/${selectedPatient.vitals.bloodPressureDia}` : 'N/A'}</span>
                  </div>
                  <div className="p-2 bg-background rounded-xl border border-border text-center">
                    <span className="text-[10px] text-charcoal block">Temp</span>
                    <span className="font-bold text-navy">{selectedPatient.vitals.temperature ? `${selectedPatient.vitals.temperature}°C` : 'N/A'}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Journey Timeline */}
            <div className="space-y-2">
              <h4 className="font-bold text-navy text-xs uppercase tracking-wider">Patient Timeline</h4>
              <div className="space-y-2 border-l-2 border-primary/30 pl-3">
                {selectedPatient.journey?.map((j, i) => (
                  <div key={i} className="text-xs space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-navy">{j.step}</span>
                      <span className="text-[10px] font-mono text-charcoal/70">
                        {new Date(j.time).toLocaleTimeString()}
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
                onClick={() => setSelectedPatient(null)}
                className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl"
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
