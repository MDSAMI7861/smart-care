/**
 * SmartCare – Emergency Management System
 * Urgency Configurations, Clinical Symptom Presets, and Helper Utilities
 */

export const URGENCY_CONFIG = {
  Critical: {
    level: 1,
    label: 'Critical',
    subtext: 'Immediate Resuscitation Required',
    targetTime: 'Immediate (0 mins)',
    badgeClass: 'bg-red-100 text-red-800 border-red-300',
    hex: '#EF4444',
    lightBg: '#FEE2E2',
    description: 'Life-threatening emergency requiring immediate clinical intervention.'
  },
  High: {
    level: 2,
    label: 'High Urgency',
    subtext: 'Severe Distress / Instability',
    targetTime: '< 15 minutes',
    badgeClass: 'bg-orange-100 text-orange-800 border-orange-300',
    hex: '#F97316',
    lightBg: '#FFEDD5',
    description: 'Imminently serious condition requiring urgent physician evaluation.'
  },
  Moderate: {
    level: 3,
    label: 'Moderate Urgency',
    subtext: 'Potentially Serious Complaint',
    targetTime: '< 60 minutes',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-300',
    hex: '#F59E0B',
    lightBg: '#FEF3C7',
    description: 'Stable but potentially complex condition requiring diagnostic tests.'
  },
  Low: {
    level: 4,
    label: 'Low Urgency',
    subtext: 'Minor / Non-Urgent Consultation',
    targetTime: '< 120 minutes',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    hex: '#10B981',
    lightBg: '#D1FAE5',
    description: 'Minor illness or isolated injury suitable for outpatient or routine flow.'
  }
};

export const COMMON_SYMPTOMS_LIST = [
  'Severe Chest Pain / Pressure',
  'Shortness of Breath / Stridor',
  'Facial Droop / Arm Weakness',
  'Uncontrolled Bleeding',
  'Head Trauma / Loss of Consciousness',
  'Severe Allergic Reaction',
  'Severe Abdominal Pain',
  'High Fever with Rigors',
  'Persistent Vomiting / Dehydration',
  'Suspected Bone Fracture / Sprain',
  'Laceration / Deep Cut',
  'Mild Headache / Dizziness',
  'Upper Respiratory Cold / Cough',
  'Medication Refill / Routine'
];

export const getUrgencyMeta = (urgencyName) => {
  if (!urgencyName) return URGENCY_CONFIG.Moderate;
  const key = urgencyName.charAt(0).toUpperCase() + urgencyName.slice(1).toLowerCase();
  return URGENCY_CONFIG[key] || URGENCY_CONFIG.Moderate;
};
