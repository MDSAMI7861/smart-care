import React from 'react';
import { 
  Activity, 
  ArrowRight, 
  UserPlus, 
  Clock, 
  FolderHeart, 
  BarChart3, 
  ShieldCheck, 
  AlertCircle, 
  CheckCircle2, 
  HeartPulse,
  Flame,
  Zap
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { URGENCY_CONFIG } from '../services/urgencyService';

export const LandingPage = () => {
  const { setActiveTab, patients } = useApp();

  const totalPatients = patients.length;
  const waitingPatients = patients.filter(p => p.status === 'Waiting');
  const emergencyCount = patients.filter(p => (p.urgency === 'Critical' || p.urgency === 'High') && p.status !== 'Completed').length;
  const completedCount = patients.filter(p => p.status === 'Completed').length;

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-card via-[#F8FAF8] to-[#EEF6F3] border border-border p-8 lg:p-14 shadow-soft">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary-dark text-xs font-bold tracking-wide uppercase">
            <HeartPulse className="w-3.5 h-3.5" />
            <span>Intelligent Hospital Emergency Operations</span>
          </div>

          <h1 className="text-4xl lg:text-5xl font-extrabold text-navy tracking-tight leading-tight">
            SmartCare – Emergency Management System
          </h1>

          <p className="text-base lg:text-lg text-charcoal leading-relaxed">
            A modern, unified web platform engineered to streamline hospital emergency intake, prioritize critical acute care, organize patient queues, and deliver real-time operational insights.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className="px-6 py-3.5 bg-primary hover:bg-primary-dark text-white font-bold rounded-xl shadow-soft hover:shadow-soft-md transition flex items-center gap-2"
            >
              <Activity className="w-5 h-5" />
              <span>Open Emergency Dashboard</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>

            <button
              onClick={() => setActiveTab('registration')}
              className="px-6 py-3.5 bg-card hover:bg-background border border-border text-navy font-bold rounded-xl shadow-soft transition flex items-center gap-2"
            >
              <UserPlus className="w-5 h-5 text-primary" />
              <span>Register New Patient</span>
            </button>

            <button
              onClick={() => setActiveTab('queue')}
              className="px-6 py-3.5 bg-sage-50 hover:bg-sage-light/50 border border-sage text-navy font-bold rounded-xl shadow-soft transition flex items-center gap-2"
            >
              <Clock className="w-5 h-5 text-primary-dark" />
              <span>View Emergency Queue ({waitingPatients.length})</span>
            </button>
          </div>
        </div>

        {/* Quick KPI stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 pt-8 border-t border-border/80">
          <div className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl border border-border">
            <p className="text-xs font-semibold text-charcoal">Total Registered</p>
            <p className="text-2xl font-extrabold text-navy mt-1">{totalPatients}</p>
            <p className="text-[11px] text-primary font-medium mt-0.5">Patient Records</p>
          </div>
          <div className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl border border-red-200 bg-red-50/20">
            <p className="text-xs font-semibold text-red-800">Emergency Cases</p>
            <p className="text-2xl font-extrabold text-red-600 mt-1">{emergencyCount}</p>
            <p className="text-[11px] text-red-600 font-medium mt-0.5">Critical & High Urgency</p>
          </div>
          <div className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl border border-border">
            <p className="text-xs font-semibold text-charcoal">Currently Waiting</p>
            <p className="text-2xl font-extrabold text-amber-600 mt-1">{waitingPatients.length}</p>
            <p className="text-[11px] text-amber-700 font-medium mt-0.5">Active Queue</p>
          </div>
          <div className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl border border-border">
            <p className="text-xs font-semibold text-charcoal">Completed Cases</p>
            <p className="text-2xl font-extrabold text-emerald-700 mt-1">{completedCount}</p>
            <p className="text-[11px] text-emerald-700 font-medium mt-0.5">Treated & Discharged</p>
          </div>
        </div>
      </section>

      {/* How SmartCare Manages Emergencies */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl lg:text-3xl font-extrabold text-navy">
            Streamlined Emergency Workflow
          </h2>
          <p className="text-sm text-charcoal">
            A cohesive 4-step intake-to-discharge workflow designed for fast emergency coordination.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          <div className="bg-card p-6 rounded-2xl border border-border shadow-soft space-y-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary-dark font-extrabold flex items-center justify-center">
              1
            </div>
            <h3 className="font-bold text-navy text-base">Rapid Intake</h3>
            <p className="text-xs text-charcoal leading-relaxed">
              Capture essential patient demographics, verified contact numbers, presenting symptoms, and clinical urgency tier.
            </p>
          </div>

          <div className="bg-card p-6 rounded-2xl border border-border shadow-soft space-y-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary-dark font-extrabold flex items-center justify-center">
              2
            </div>
            <h3 className="font-bold text-navy text-base">Urgency Triage</h3>
            <p className="text-xs text-charcoal leading-relaxed">
              Standardized classification into Critical, High, Moderate, or Low urgency ensures rapid care for unstable patients.
            </p>
          </div>

          <div className="bg-card p-6 rounded-2xl border border-border shadow-soft space-y-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary-dark font-extrabold flex items-center justify-center">
              3
            </div>
            <h3 className="font-bold text-navy text-base">Organized Live Queue</h3>
            <p className="text-xs text-charcoal leading-relaxed">
              Real-time emergency queue allows staff to filter, search, admit patients to cubicles, and update treatment statuses.
            </p>
          </div>

          <div className="bg-card p-6 rounded-2xl border border-border shadow-soft space-y-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary-dark font-extrabold flex items-center justify-center">
              4
            </div>
            <h3 className="font-bold text-navy text-base">Analytics & Audit</h3>
            <p className="text-xs text-charcoal leading-relaxed">
              Continuous tracking of throughput, door-to-treatment times, case completion rates, and historical logs.
            </p>
          </div>
        </div>
      </section>

      {/* Urgency Classification Guide */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-navy">Clinical Urgency Tiers</h2>
            <p className="text-sm text-charcoal mt-1">Four illustrative urgency classifications with target medical assessment windows.</p>
          </div>
          <button
            onClick={() => setActiveTab('registration')}
            className="text-xs font-bold text-primary hover:text-primary-dark flex items-center gap-1"
          >
            <span>Register a Patient Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {Object.entries(URGENCY_CONFIG).map(([key, config]) => (
            <div 
              key={key}
              className="p-5 rounded-2xl border bg-card shadow-soft space-y-3 transition hover:shadow-soft-md"
              style={{ borderColor: config.hex + '40' }}
            >
              <div className="flex items-center justify-between">
                <span 
                  className="px-2.5 py-1 rounded-lg text-xs font-extrabold"
                  style={{ backgroundColor: config.lightBg, color: config.hex }}
                >
                  {config.label}
                </span>
                <span className="text-[11px] font-bold text-charcoal/70">
                  Tier {config.level}
                </span>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-primary">Target: {config.targetTime}</p>
                <p className="text-xs text-charcoal mt-1.5 leading-relaxed">{config.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
