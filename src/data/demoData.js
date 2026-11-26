/**
 * SmartCare - Emergency Management System
 * Initial demonstration dataset with realistic patient records, contact numbers, and clinical timelines.
 */

export const INITIAL_PATIENTS = [
  {
    id: 'PT-1001',
    name: 'Eleanor Vance',
    age: 64,
    gender: 'Female',
    phone: '+1 (555) 234-8901',
    mainSymptom: 'Substernal crushing chest pain radiating to left jaw',
    symptoms: ['Chest Pain / Pressure', 'Shortness of Breath'],
    severity: 'Critical',
    urgency: 'Critical',
    urgencyLevel: 1, // 1: Critical, 2: High, 3: Moderate, 4: Low
    status: 'Waiting', // 'Waiting', 'Under Treatment', 'Completed'
    registeredAt: new Date(Date.now() - 14 * 60 * 1000).toISOString(),
    assignedDoctor: 'Dr. Sarah Al-Mansoor',
    bed: 'Resuscitation Bay 1',
    vitals: {
      heartRate: 138,
      oxygenSat: 88,
      bloodPressureSys: 84,
      bloodPressureDia: 52,
      temperature: 36.8
    },
    notes: 'Paramedic transfer. High cardiac risk protocol initiated.',
    journey: [
      { step: 'Registration', time: new Date(Date.now() - 16 * 60 * 1000).toISOString(), note: 'Patient arrived via paramedic ambulance. Contact verified.' },
      { step: 'Triage Intake', time: new Date(Date.now() - 14 * 60 * 1000).toISOString(), note: 'Assessed as Critical (Level 1). Moved to top of emergency queue.' }
    ]
  },
  {
    id: 'PT-1002',
    name: 'Marcus Brody',
    age: 48,
    gender: 'Male',
    phone: '+1 (555) 876-5432',
    mainSymptom: 'Sudden onset right-sided facial weakness and arm numbness',
    symptoms: ['Facial Droop / Weakness', 'Severe Headache'],
    severity: 'Severe',
    urgency: 'High',
    urgencyLevel: 2,
    status: 'Waiting',
    registeredAt: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    assignedDoctor: 'Dr. James Wilson',
    bed: 'Acute Cubicle 2',
    vitals: {
      heartRate: 98,
      oxygenSat: 96,
      bloodPressureSys: 195,
      bloodPressureDia: 110,
      temperature: 37.1
    },
    notes: 'Suspected acute stroke. Urgent neuro consult requested.',
    journey: [
      { step: 'Registration', time: new Date(Date.now() - 27 * 60 * 1000).toISOString(), note: 'Walk-in arrival assisted by spouse. Phone contact confirmed.' },
      { step: 'Triage Intake', time: new Date(Date.now() - 25 * 60 * 1000).toISOString(), note: 'Classified High Urgency (<15 min response).' }
    ]
  },
  {
    id: 'PT-1003',
    name: 'Sophia Chen',
    age: 32,
    gender: 'Female',
    phone: '+1 (555) 432-1098',
    mainSymptom: 'Acute lower right quadrant severe abdominal pain with fever',
    symptoms: ['Severe Abdominal Pain', 'High Fever', 'Persistent Vomiting'],
    severity: 'Severe',
    urgency: 'Moderate',
    urgencyLevel: 3,
    status: 'Waiting',
    registeredAt: new Date(Date.now() - 40 * 60 * 1000).toISOString(),
    assignedDoctor: 'Dr. Maya Patel',
    bed: 'Observation Bed 4',
    vitals: {
      heartRate: 112,
      oxygenSat: 98,
      bloodPressureSys: 122,
      bloodPressureDia: 78,
      temperature: 39.8
    },
    notes: 'Suspected appendicitis. Labs and abdominal ultrasound ordered.',
    journey: [
      { step: 'Registration', time: new Date(Date.now() - 43 * 60 * 1000).toISOString(), note: 'Emergency reception intake completed.' },
      { step: 'Triage Intake', time: new Date(Date.now() - 40 * 60 * 1000).toISOString(), note: 'Classified Moderate Urgency (<60 min response).' }
    ]
  },
  {
    id: 'PT-1004',
    name: 'Liam Gallagher',
    age: 55,
    gender: 'Male',
    phone: '+1 (555) 901-2345',
    mainSymptom: 'Acute dyspnea and wheezing in known COPD patient',
    symptoms: ['Shortness of Breath', 'Wheezing / Cough'],
    severity: 'Severe',
    urgency: 'High',
    urgencyLevel: 2,
    status: 'Under Treatment',
    registeredAt: new Date(Date.now() - 75 * 60 * 1000).toISOString(),
    treatmentStartedAt: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
    assignedDoctor: 'Dr. Sarah Al-Mansoor',
    bed: 'Resuscitation Bay 2',
    vitals: {
      heartRate: 118,
      oxygenSat: 89,
      bloodPressureSys: 145,
      bloodPressureDia: 90,
      temperature: 37.4
    },
    notes: 'Receiving continuous nebulizer bronchodilators and supplemental O2.',
    journey: [
      { step: 'Registration', time: new Date(Date.now() - 80 * 60 * 1000).toISOString(), note: 'Arrived with severe wheezing.' },
      { step: 'Triage Intake', time: new Date(Date.now() - 75 * 60 * 1000).toISOString(), note: 'Classified High Urgency.' },
      { step: 'Under Treatment', time: new Date(Date.now() - 35 * 60 * 1000).toISOString(), note: 'Admitted to Bay 2 under Dr. Sarah Al-Mansoor.' }
    ]
  },
  {
    id: 'PT-1005',
    name: 'David Miller',
    age: 26,
    gender: 'Male',
    phone: '+1 (555) 345-6789',
    mainSymptom: 'Right ankle inversion trauma playing soccer, inability to bear weight',
    symptoms: ['Suspected Bone Fracture / Sprain'],
    severity: 'Moderate',
    urgency: 'Low',
    urgencyLevel: 4,
    status: 'Waiting',
    registeredAt: new Date(Date.now() - 55 * 60 * 1000).toISOString(),
    assignedDoctor: null,
    bed: null,
    vitals: {
      heartRate: 76,
      oxygenSat: 99,
      bloodPressureSys: 124,
      bloodPressureDia: 80,
      temperature: 36.6
    },
    notes: 'Hemodynamically stable. Awaiting ankle radiographic imaging.',
    journey: [
      { step: 'Registration', time: new Date(Date.now() - 58 * 60 * 1000).toISOString(), note: 'Self-registered at desk.' },
      { step: 'Triage Intake', time: new Date(Date.now() - 55 * 60 * 1000).toISOString(), note: 'Classified Low Urgency.' }
    ]
  },
  {
    id: 'PT-1006',
    name: 'Amina Tariq',
    age: 21,
    gender: 'Female',
    phone: '+1 (555) 678-9012',
    mainSymptom: 'Deep glass laceration on left forearm, bleeding controlled with pressure',
    symptoms: ['Laceration / Bleeding'],
    severity: 'Moderate',
    urgency: 'Moderate',
    urgencyLevel: 3,
    status: 'Completed',
    registeredAt: new Date(Date.now() - 130 * 60 * 1000).toISOString(),
    completedAt: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
    assignedDoctor: 'Dr. James Wilson',
    bed: 'Minor Procedure Bed 3',
    vitals: {
      heartRate: 82,
      oxygenSat: 99,
      bloodPressureSys: 118,
      bloodPressureDia: 74,
      temperature: 36.8
    },
    notes: 'Laceration sutured (4 sutures). Tetanus shot given. Discharged in stable condition.',
    journey: [
      { step: 'Registration', time: new Date(Date.now() - 135 * 60 * 1000).toISOString(), note: 'Walk-in arrival with bandaged arm.' },
      { step: 'Triage Intake', time: new Date(Date.now() - 130 * 60 * 1000).toISOString(), note: 'Classified Moderate Urgency.' },
      { step: 'Under Treatment', time: new Date(Date.now() - 85 * 60 * 1000).toISOString(), note: 'Wound irrigated and sutured by Dr. James Wilson.' },
      { step: 'Completed', time: new Date(Date.now() - 20 * 60 * 1000).toISOString(), note: 'Patient discharged with aftercare instructions.' }
    ]
  },
  {
    id: 'PT-1007',
    name: 'Grace O\'Connor',
    age: 72,
    gender: 'Female',
    phone: '+1 (555) 789-0123',
    mainSymptom: 'Blood pressure medicine refill review and routine health consultation',
    symptoms: ['Medication Refill / Routine'],
    severity: 'Mild',
    urgency: 'Low',
    urgencyLevel: 4,
    status: 'Completed',
    registeredAt: new Date(Date.now() - 180 * 60 * 1000).toISOString(),
    completedAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
    assignedDoctor: 'Dr. Maya Patel',
    bed: 'Consultation Room 1',
    vitals: {
      heartRate: 72,
      oxygenSat: 98,
      bloodPressureSys: 130,
      bloodPressureDia: 82,
      temperature: 36.7
    },
    notes: 'Prescription renewed. Next follow-up in 3 months.',
    journey: [
      { step: 'Registration', time: new Date(Date.now() - 185 * 60 * 1000).toISOString(), note: 'Routine intake.' },
      { step: 'Completed', time: new Date(Date.now() - 60 * 60 * 1000).toISOString(), note: 'Consultation completed and prescription renewed.' }
    ]
  }
];

export const INITIAL_AUDIT_LOGS = [
  {
    id: 'LOG-001',
    timestamp: new Date(Date.now() - 14 * 60 * 1000).toISOString(),
    patientId: 'PT-1001',
    patientName: 'Eleanor Vance',
    action: 'PATIENT_REGISTERED',
    staff: 'Emergency Intake Staff',
    details: 'Registered patient Eleanor Vance with Critical urgency (chest pain / dyspnea).'
  },
  {
    id: 'LOG-002',
    timestamp: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    patientId: 'PT-1002',
    patientName: 'Marcus Brody',
    action: 'PATIENT_REGISTERED',
    staff: 'Emergency Intake Staff',
    details: 'Registered patient Marcus Brody with High urgency (acute neurological symptoms).'
  },
  {
    id: 'LOG-003',
    timestamp: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
    patientId: 'PT-1004',
    patientName: 'Liam Gallagher',
    action: 'STATUS_UPDATED',
    staff: 'Dr. Sarah Al-Mansoor',
    details: 'Status changed to "Under Treatment". Assigned to Resuscitation Bay 2.'
  },
  {
    id: 'LOG-004',
    timestamp: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
    patientId: 'PT-1006',
    patientName: 'Amina Tariq',
    action: 'TREATMENT_COMPLETED',
    staff: 'Dr. James Wilson',
    details: 'Forearm laceration repaired. Patient discharged with home care directions.'
  }
];
