import React from 'react';
import { 
  Users, 
  AlertCircle, 
  Activity, 
  Clock, 
  CheckCircle2, 
  ArrowUpRight, 
  HeartPulse, 
  Phone,
  Bed,
  UserPlus
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip 
} from 'recharts';
import { useApp } from '../context/AppContext';
import { URGENCY_CONFIG, getUrgencyMeta } from '../services/urgencyService';

export const CommandCenter = () => {
  const { patients, auditLogs, setActiveTab, updatePatientStatus } = useApp();

  const totalPatients = patients.length;
  const waitingPatients = patients.filter(p => p.status === 'Waiting');
  const underTreatment = patients.filter(p => p.status === 'Under Treatment');
  const completed = patients.filter(p => p.status === 'Completed');

  const criticalCount = waitingPatients.filter(p => p.urgency === 'Critical').length;
  const highCount = waitingPatients.filter(p => p.urgency === 'High').length;
  const emergencyTotal = patients.filter(p => (p.urgency === 'Critical' || p.urgency === 'High') && p.status !== 'Completed').length;

  const totalBeds = 24;
  const occupiedBeds = underTreatment.length;
  const availableBeds = Math.max(0, totalBeds - occupiedBeds);

  // Urgency distribution of active queue
  const urgencyDistribution = [
    { name: 'Critical', count: waitingPatients.filter(p => p.urgency === 'Critical').length, color: '#EF4444' },
    { name: 'High', count: waitingPatients.filter(p => p.urgency === 'High').length, color: '#F97316' },
    { name: 'Moderate', count: waitingPatients.filter(p => p.urgency === 'Moderate').length, color: '#F59E0B' },
    { name: 'Low', count: waitingPatients.filter(p => p.urgency === 'Low').length, color: '#10B981' },
  ].filter(item => item.count > 0);

  // Status breakdown
  const statusDistribution = [
    { name: 'Waiting in Queue', count: waitingPatients.length, fill: '#3A9D91' },
    { name: 'Under Treatment', count: underTreatment.length, fill: '#F59E0B' },
    { name: 'Completed & Discharged', count: completed.length, fill: '#10B981' },
  ];

  // Highest priority patient to attend first:
  // Sort by urgencyLevel (1: Critical, 2: High, 3: Moderate, 4: Low), then by registration time
  const sortedWaiting = [...waitingPatients].sort((a, b) => {
    if (a.urgencyLevel !== b.urgencyLevel) {
      return (a.urgencyLevel || 3) - (b.urgencyLevel || 3);
    }
    return new Date(a.registeredAt).getTime() - new Date(b.registeredAt).getTime();
  });

  const nextPatient = sortedWaiting[0] || null;

  return (
    <div className="space-y-8 pb-12">
      {/* Top Banner KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {/* Total Registered */}
        <div className="bg-card p-5 rounded-2xl border border-border shadow-soft">
          <span className="text-xs font-semibold text-charcoal">Total Registered</span>
          <p className="text-3xl font-extrabold text-navy mt-1.5">{totalPatients}</p>
          <span className="text-[11px] text-primary font-bold block mt-0.5">All Intake Records</span>
        </div>

        {/* Emergency Cases */}
        <div className="bg-card p-5 rounded-2xl border border-red-200 bg-red-50/20 shadow-soft">
          <span className="text-xs font-semibold text-red-800">Emergency Patients</span>
          <p className="text-3xl font-extrabold text-red-600 mt-1.5">{emergencyTotal}</p>
          <span className="text-[11px] text-red-600 font-bold block mt-0.5">
            {criticalCount} Critical • {highCount} High
          </span>
        </div>

        {/* Waiting in Queue */}
        <div className="bg-card p-5 rounded-2xl border border-border shadow-soft">
          <span className="text-xs font-semibold text-charcoal">Currently Waiting</span>
          <p className="text-3xl font-extrabold text-amber-600 mt-1.5">{waitingPatients.length}</p>
          <span className="text-[11px] text-amber-700 font-bold block mt-0.5">Awaiting Medical Care</span>
        </div>

        {/* Completed Cases */}
        <div className="bg-card p-5 rounded-2xl border border-border shadow-soft">
          <span className="text-xs font-semibold text-charcoal">Completed Cases</span>
          <p className="text-3xl font-extrabold text-emerald-700 mt-1.5">{completed.length}</p>
          <span className="text-[11px] text-emerald-700 font-bold block mt-0.5">Treated & Discharged</span>
        </div>

        {/* Available Beds */}
        <div className="bg-card p-5 rounded-2xl border border-border shadow-soft col-span-2 md:col-span-1">
          <span className="text-xs font-semibold text-charcoal">Available Emergency Beds</span>
          <p className="text-3xl font-extrabold text-navy mt-1.5">
            {availableBeds} <span className="text-sm font-normal text-charcoal">/ {totalBeds}</span>
          </p>
          <span className="text-[11px] text-primary font-bold block mt-0.5">
            {occupiedBeds} In Treatment
          </span>
        </div>
      </div>

      {/* Main Grid: Charts & Next Patient */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Urgency Distribution Chart */}
        <div className="bg-card rounded-2xl border border-border p-6 shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-navy text-sm flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary" />
              <span>Waiting Queue Urgency Mix</span>
            </h3>
            <span className="text-xs font-semibold text-charcoal">{waitingPatients.length} Active</span>
          </div>

          <div className="h-56">
            {urgencyDistribution.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={urgencyDistribution}
                    dataKey="count"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                  >
                    {urgencyDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#EAE6DE', borderRadius: '12px', fontSize: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-charcoal">
                No patients currently waiting.
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border/80">
            {Object.entries(URGENCY_CONFIG).map(([key, cfg]) => {
              const count = waitingPatients.filter(p => p.urgency === key).length;
              return (
                <div key={key} className="flex items-center justify-between text-xs p-1.5 rounded-lg bg-background">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cfg.hex }} />
                    <span className="font-medium text-navy">{key}</span>
                  </div>
                  <span className="font-bold">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Case Status Distribution Bar Chart */}
        <div className="bg-card rounded-2xl border border-border p-6 shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-navy text-sm flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              <span>Patient Flow Pipeline</span>
            </h3>
            <button
              onClick={() => setActiveTab('analytics')}
              className="text-xs text-primary font-bold hover:underline"
            >
              Full Analytics
            </button>
          </div>

          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusDistribution} layout="vertical" margin={{ left: 10, right: 20, top: 10, bottom: 10 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fill: '#59666A' }} width={125} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#EAE6DE', borderRadius: '12px', fontSize: '12px' }}
                />
                <Bar dataKey="count" radius={[0, 8, 8, 0]}>
                  {statusDistribution.map((entry, index) => (
                    <Cell key={`bar-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="p-3 bg-sage-50/60 rounded-xl border border-sage/40 text-xs text-navy space-y-1">
            <p className="font-bold">Operational Status</p>
            <p className="text-[11px] text-charcoal">
              Emergency intake is running smoothly. Critical and High-urgency cases are flagged immediately for prompt clinical attendance.
            </p>
          </div>
        </div>

        {/* Next Urgent Patient to Attend */}
        <div className="bg-card rounded-2xl border border-border p-6 shadow-soft flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-navy text-sm flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                <span>Highest Urgency Waiting Patient</span>
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-primary/10 text-primary-dark">
                Next in Queue
              </span>
            </div>

            {nextPatient ? (
              (() => {
                const cfg = getUrgencyMeta(nextPatient.urgency);
                return (
                  <div className="p-4 rounded-xl border bg-background space-y-3" style={{ borderColor: cfg.hex + '50' }}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-extrabold text-navy text-base">{nextPatient.name}</p>
                        <p className="text-xs text-charcoal">
                          {nextPatient.id} • {nextPatient.age} yrs • {nextPatient.gender}
                        </p>
                      </div>
                      <span 
                        className="px-2.5 py-1 rounded-lg text-xs font-extrabold"
                        style={{ backgroundColor: cfg.lightBg, color: cfg.hex }}
                      >
                        {nextPatient.urgency}
                      </span>
                    </div>

                    <div className="space-y-1 text-xs">
                      <p className="text-charcoal"><strong className="text-navy">Chief Complaint:</strong> {nextPatient.mainSymptom}</p>
                      <p className="text-charcoal flex items-center gap-1.5">
                        <Phone className="w-3 h-3 text-primary" />
                        <span>{nextPatient.phone || 'No phone'}</span>
                      </p>
                      <p className="text-charcoal"><strong className="text-navy">Target Response:</strong> {cfg.targetTime}</p>
                    </div>

                    <button
                      onClick={() => {
                        updatePatientStatus(nextPatient.id, 'Under Treatment', 'Admitted to urgent treatment bay from dashboard');
                        setActiveTab('queue');
                      }}
                      className="w-full py-2.5 bg-primary hover:bg-primary-dark text-white font-bold text-xs rounded-xl shadow-soft transition flex items-center justify-center gap-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Admit Patient to Treatment</span>
                    </button>
                  </div>
                );
              })()
            ) : (
              <div className="p-8 text-center text-xs text-charcoal bg-background rounded-xl">
                No patients currently waiting in emergency queue.
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-border flex items-center justify-between">
            <button
              onClick={() => setActiveTab('queue')}
              className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
            >
              <span>View Full Queue ({waitingPatients.length})</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setActiveTab('registration')}
              className="text-xs font-bold text-navy hover:underline flex items-center gap-1"
            >
              <UserPlus className="w-3.5 h-3.5 text-primary" />
              <span>+ Register Patient</span>
            </button>
          </div>
        </div>
      </div>

      {/* Recent Patient Activity Feed */}
      <div className="bg-card rounded-2xl border border-border p-6 shadow-soft space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary" />
            <h3 className="font-bold text-navy text-sm">Recent Patient Activity & Events</h3>
          </div>
          <button 
            onClick={() => setActiveTab('activity')}
            className="text-xs font-bold text-primary hover:underline"
          >
            View Complete Activity Trail
          </button>
        </div>

        <div className="space-y-2">
          {auditLogs.slice(0, 6).map(log => (
            <div 
              key={log.id} 
              className="flex items-center justify-between p-3 rounded-xl bg-background border border-border/70 text-xs hover:bg-card transition"
            >
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <div>
                  <span className="font-bold text-navy">{log.patientName || log.patientId}</span>
                  <span className="text-charcoal ml-2">{log.details}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="text-[11px] font-mono text-charcoal/70">
                  {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                <span className="px-2 py-0.5 text-[10px] font-bold bg-primary/10 text-primary-dark rounded">
                  {log.action.replace(/_/g, ' ')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
