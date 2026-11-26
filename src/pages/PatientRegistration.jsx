import React, { useState } from 'react';
import { 
  UserPlus, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  Phone, 
  HeartPulse, 
  Clock, 
  Sparkles,
  RotateCcw
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { URGENCY_CONFIG, COMMON_SYMPTOMS_LIST } from '../services/urgencyService';

export const PatientRegistration = () => {
  const { registerPatient, setActiveTab } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Male',
    phone: '',
    urgency: 'Moderate',
    symptoms: [],
    mainSymptom: '',
    notes: '',
    heartRate: '',
    oxygenSat: '',
    bloodPressureSys: '',
    bloodPressureDia: '',
    temperature: ''
  });

  const [errors, setErrors] = useState({});
  const [registeredPatient, setRegisteredPatient] = useState(null);

  // Toggle symptom chip
  const toggleSymptom = (sym) => {
    setFormData(prev => {
      const exists = prev.symptoms.includes(sym);
      const updated = exists ? prev.symptoms.filter(s => s !== sym) : [...prev.symptoms, sym];
      return { 
        ...prev, 
        symptoms: updated,
        mainSymptom: prev.mainSymptom || (updated.length > 0 ? updated[0] : '')
      };
    });
    // Clear symptom error
    if (errors.symptoms) {
      setErrors(prev => ({ ...prev, symptoms: null }));
    }
  };

  // Validation
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name || formData.name.trim().length < 2) {
      newErrors.name = 'Patient name is required (at least 2 characters).';
    }

    const ageNum = parseInt(formData.age, 10);
    if (!formData.age || isNaN(ageNum) || ageNum < 0 || ageNum > 130) {
      newErrors.age = 'Please enter a valid age between 0 and 130.';
    }

    if (!formData.gender) {
      newErrors.gender = 'Please select a gender.';
    }

    if (!formData.phone || formData.phone.trim().length < 7) {
      newErrors.phone = 'Valid contact phone number is required (at least 7 digits).';
    }

    if (formData.symptoms.length === 0 && (!formData.mainSymptom || formData.mainSymptom.trim().length < 3)) {
      newErrors.symptoms = 'Please select or describe at least one presenting symptom.';
    }

    if (!formData.urgency) {
      newErrors.urgency = 'Please select an urgency level.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const patient = registerPatient({
      ...formData,
      mainSymptom: formData.mainSymptom.trim() || formData.symptoms.join(', ')
    });

    setRegisteredPatient(patient);
  };

  const handleResetForm = () => {
    setFormData({
      name: '',
      age: '',
      gender: 'Male',
      phone: '',
      urgency: 'Moderate',
      symptoms: [],
      mainSymptom: '',
      notes: '',
      heartRate: '',
      oxygenSat: '',
      bloodPressureSys: '',
      bloodPressureDia: '',
      temperature: ''
    });
    setErrors({});
    setRegisteredPatient(null);
  };

  // Quick Demo Presets
  const loadPreset = (presetType) => {
    setRegisteredPatient(null);
    setErrors({});
    if (presetType === 'cardiac') {
      setFormData({
        name: 'James Reynolds',
        age: '62',
        gender: 'Male',
        phone: '+1 (555) 482-9102',
        urgency: 'Critical',
        symptoms: ['Severe Chest Pain / Pressure', 'Shortness of Breath / Stridor'],
        mainSymptom: 'Crushing retrosternal chest pain radiating to neck and left shoulder',
        notes: 'Immediate resuscitation protocol. Continuous ECG monitoring required.',
        heartRate: '142',
        oxygenSat: '86',
        bloodPressureSys: '85',
        bloodPressureDia: '50',
        temperature: '36.7'
      });
    } else if (presetType === 'stroke') {
      setFormData({
        name: 'Helen Keller',
        age: '58',
        gender: 'Female',
        phone: '+1 (555) 319-8742',
        urgency: 'High',
        symptoms: ['Facial Droop / Arm Weakness', 'Mild Headache / Dizziness'],
        mainSymptom: 'Sudden onset right hemiparesis and expressive aphasia starting 40 mins ago',
        notes: 'Stroke code activated. Urgent non-contrast head CT scheduled.',
        heartRate: '98',
        oxygenSat: '97',
        bloodPressureSys: '190',
        bloodPressureDia: '105',
        temperature: '37.1'
      });
    } else if (presetType === 'trauma') {
      setFormData({
        name: 'Chloe Bennett',
        age: '24',
        gender: 'Female',
        phone: '+1 (555) 762-1940',
        urgency: 'Low',
        symptoms: ['Suspected Bone Fracture / Sprain'],
        mainSymptom: 'Twisted right ankle during soccer; localized swelling, weight-bearing difficult',
        notes: 'Stable hemodynamics. Cold compress applied. Awaiting routine radiography.',
        heartRate: '72',
        oxygenSat: '99',
        bloodPressureSys: '118',
        bloodPressureDia: '76',
        temperature: '36.6'
      });
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-navy">Patient Intake & Registration</h1>
          <p className="text-xs text-charcoal mt-1">
            Register arriving patients, capture verified contact info, record symptoms, and assign urgency levels.
          </p>
        </div>

        {/* Demo Scenario Presets */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-bold text-charcoal mr-1 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-primary" /> Load Sample:
          </span>
          <button
            type="button"
            onClick={() => loadPreset('cardiac')}
            className="px-2.5 py-1 text-xs font-bold rounded-lg bg-red-100 text-red-800 hover:bg-red-200 transition"
          >
            Critical (Cardiac)
          </button>
          <button
            type="button"
            onClick={() => loadPreset('stroke')}
            className="px-2.5 py-1 text-xs font-bold rounded-lg bg-orange-100 text-orange-800 hover:bg-orange-200 transition"
          >
            High (Stroke)
          </button>
          <button
            type="button"
            onClick={() => loadPreset('trauma')}
            className="px-2.5 py-1 text-xs font-bold rounded-lg bg-emerald-100 text-emerald-800 hover:bg-emerald-200 transition"
          >
            Low (Minor Sprain)
          </button>
        </div>
      </div>

      {/* Success Notification Banner */}
      {registeredPatient && (
        <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-6 shadow-soft space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-emerald-950">
                  Patient Successfully Registered!
                </h3>
                <p className="text-xs text-emerald-800">
                  Assigned ID: <strong>{registeredPatient.id}</strong> • Name: <strong>{registeredPatient.name}</strong> • Urgency: <strong>{registeredPatient.urgency}</strong>
                </p>
              </div>
            </div>

            <span className="px-3 py-1 bg-white text-emerald-900 border border-emerald-200 rounded-xl font-mono font-bold text-xs">
              Status: Waiting
            </span>
          </div>

          <p className="text-xs text-emerald-900/90 leading-relaxed">
            The patient has been placed into the Live Emergency Queue. Staff can now monitor wait times, review symptoms, and transition the patient to active treatment.
          </p>

          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={() => setActiveTab('queue')}
              className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-soft transition flex items-center gap-1.5"
            >
              <span>View in Emergency Queue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={handleResetForm}
              className="px-4 py-2.5 bg-white hover:bg-emerald-100/50 text-emerald-900 border border-emerald-300 font-bold text-xs rounded-xl transition"
            >
              + Register Another Patient
            </button>
          </div>
        </div>
      )}

      {/* Main Registration Form */}
      <form onSubmit={handleSubmit} className="bg-card rounded-2xl border border-border p-6 lg:p-8 shadow-soft space-y-8">
        {/* Section 1: Demographics */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-extrabold flex items-center justify-center">1</span>
            <h3 className="font-extrabold text-navy text-base">Patient Demographics & Contact</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Patient Name */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-navy mb-1">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  if (errors.name) setErrors({ ...errors, name: null });
                }}
                className={`w-full px-3.5 py-2.5 rounded-xl border bg-background text-sm text-navy focus:outline-none focus:ring-2 ${
                  errors.name ? 'border-red-400 focus:ring-red-200' : 'border-border focus:ring-primary/40'
                }`}
                placeholder="e.g. Johnathan Smith"
              />
              {errors.name && <p className="text-[11px] text-red-600 mt-1">{errors.name}</p>}
            </div>

            {/* Age */}
            <div>
              <label className="block text-xs font-bold text-navy mb-1">
                Age (Years) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) => {
                  setFormData({ ...formData, age: e.target.value });
                  if (errors.age) setErrors({ ...errors, age: null });
                }}
                className={`w-full px-3.5 py-2.5 rounded-xl border bg-background text-sm text-navy focus:outline-none focus:ring-2 ${
                  errors.age ? 'border-red-400 focus:ring-red-200' : 'border-border focus:ring-primary/40'
                }`}
                placeholder="e.g. 45"
                min="0"
                max="130"
              />
              {errors.age && <p className="text-[11px] text-red-600 mt-1">{errors.age}</p>}
            </div>

            {/* Gender */}
            <div>
              <label className="block text-xs font-bold text-navy mb-1">
                Gender <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background text-sm text-navy focus:outline-none focus:ring-2 focus:ring-primary/40"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {/* Contact Phone Number */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-navy mb-1">
                Contact Phone Number <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-charcoal/60 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => {
                    setFormData({ ...formData, phone: e.target.value });
                    if (errors.phone) setErrors({ ...errors, phone: null });
                  }}
                  className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border bg-background text-sm text-navy focus:outline-none focus:ring-2 ${
                    errors.phone ? 'border-red-400 focus:ring-red-200' : 'border-border focus:ring-primary/40'
                  }`}
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              {errors.phone && <p className="text-[11px] text-red-600 mt-1">{errors.phone}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-navy mb-1">
                Additional Clinical Notes (Optional)
              </label>
              <input
                type="text"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background text-sm text-navy focus:outline-none focus:ring-2 focus:ring-primary/40"
                placeholder="Known allergies, arrival mode, family contact..."
              />
            </div>
          </div>
        </div>

        {/* Section 2: Urgency Selection */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-extrabold flex items-center justify-center">2</span>
            <h3 className="font-extrabold text-navy text-base">Urgency Level Assessment</h3>
          </div>

          <p className="text-xs text-charcoal">
            Select the triage urgency level based on the patient's acute stability and presenting severity:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {Object.entries(URGENCY_CONFIG).map(([key, cfg]) => {
              const isSelected = formData.urgency === key;
              return (
                <button
                  type="button"
                  key={key}
                  onClick={() => {
                    setFormData({ ...formData, urgency: key });
                    if (errors.urgency) setErrors({ ...errors, urgency: null });
                  }}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    isSelected 
                      ? 'shadow-soft-md ring-2 ring-navy' 
                      : 'hover:bg-background/80 border-border bg-background/40'
                  }`}
                  style={{
                    backgroundColor: isSelected ? cfg.lightBg : undefined,
                    borderColor: isSelected ? cfg.hex : undefined
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span 
                      className="px-2.5 py-0.5 rounded-lg text-xs font-extrabold"
                      style={{ backgroundColor: isSelected ? cfg.hex : cfg.lightBg, color: isSelected ? '#FFFFFF' : cfg.hex }}
                    >
                      {cfg.label}
                    </span>
                    <span className="text-[10px] font-bold text-charcoal">Tier {cfg.level}</span>
                  </div>
                  <p className="font-bold text-navy text-xs">{cfg.subtext}</p>
                  <p className="text-[11px] text-charcoal/80 mt-1">Target: <strong>{cfg.targetTime}</strong></p>
                </button>
              );
            })}
          </div>
          {errors.urgency && <p className="text-[11px] text-red-600 mt-1">{errors.urgency}</p>}
        </div>

        {/* Section 3: Presenting Symptoms */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-extrabold flex items-center justify-center">3</span>
            <h3 className="font-extrabold text-navy text-base">Presenting Clinical Symptoms</h3>
          </div>

          <div>
            <label className="block text-xs font-bold text-navy mb-2">
              Select Symptoms (Click to toggle) <span className="text-red-500">*</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {COMMON_SYMPTOMS_LIST.map(sym => {
                const isSelected = formData.symptoms.includes(sym);
                return (
                  <button
                    type="button"
                    key={sym}
                    onClick={() => toggleSymptom(sym)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                      isSelected
                        ? 'bg-primary text-white shadow-sm'
                        : 'bg-background hover:bg-border/60 text-charcoal border border-border'
                    }`}
                  >
                    {sym}
                  </button>
                );
              })}
            </div>
            {errors.symptoms && <p className="text-[11px] text-red-600 mt-2">{errors.symptoms}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-navy mb-1">
              Chief Presenting Complaint Description
            </label>
            <textarea
              rows={2}
              value={formData.mainSymptom}
              onChange={(e) => setFormData({ ...formData, mainSymptom: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background text-sm text-navy focus:outline-none focus:ring-2 focus:ring-primary/40"
              placeholder="Describe specific symptoms, onset, pain intensity..."
            />
          </div>
        </div>

        {/* Section 4: Optional Vitals */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-extrabold flex items-center justify-center">4</span>
              <h3 className="font-extrabold text-navy text-base">Physiological Vitals (Optional)</h3>
            </div>
            <span className="text-xs text-charcoal/70 italic">Can be recorded now or in cubicle</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-navy mb-1">Heart Rate (bpm)</label>
              <input
                type="number"
                value={formData.heartRate}
                onChange={(e) => setFormData({ ...formData, heartRate: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm font-mono text-navy focus:ring-2 focus:ring-primary/40"
                placeholder="e.g. 78"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-navy mb-1">SpO₂ (%)</label>
              <input
                type="number"
                value={formData.oxygenSat}
                onChange={(e) => setFormData({ ...formData, oxygenSat: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm font-mono text-navy focus:ring-2 focus:ring-primary/40"
                placeholder="e.g. 98"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-navy mb-1">BP Systolic</label>
              <input
                type="number"
                value={formData.bloodPressureSys}
                onChange={(e) => setFormData({ ...formData, bloodPressureSys: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm font-mono text-navy focus:ring-2 focus:ring-primary/40"
                placeholder="e.g. 120"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-navy mb-1">BP Diastolic</label>
              <input
                type="number"
                value={formData.bloodPressureDia}
                onChange={(e) => setFormData({ ...formData, bloodPressureDia: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm font-mono text-navy focus:ring-2 focus:ring-primary/40"
                placeholder="e.g. 80"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-navy mb-1">Temp (°C)</label>
              <input
                type="number"
                step="0.1"
                value={formData.temperature}
                onChange={(e) => setFormData({ ...formData, temperature: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm font-mono text-navy focus:ring-2 focus:ring-primary/40"
                placeholder="e.g. 37.0"
              />
            </div>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="pt-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleResetForm}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-border bg-background hover:bg-card text-charcoal font-semibold text-xs flex items-center justify-center gap-1.5 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Form</span>
          </button>

          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3 bg-primary hover:bg-primary-dark text-white font-bold text-sm rounded-xl shadow-soft hover:shadow-soft-md transition flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>Save & Register Patient</span>
          </button>
        </div>
      </form>
    </div>
  );
};
