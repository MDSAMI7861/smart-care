import React, { createContext, useContext, useState, useEffect } from 'react';
import { storageService } from '../services/storageService.js';
import { INITIAL_PATIENTS, INITIAL_AUDIT_LOGS } from '../data/demoData.js';
import { getUrgencyMeta } from '../services/urgencyService.js';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  // Navigation active tab: 'home', 'dashboard', 'registration', 'queue', 'records', 'analytics', 'activity'
  const [activeTab, setActiveTab] = useState('dashboard');

  // Patients state with LocalStorage persistence
  const [patients, setPatients] = useState(() => {
    const saved = storageService.getPatients();
    return saved && saved.length > 0 ? saved : INITIAL_PATIENTS;
  });

  // Audit logs state with LocalStorage persistence
  const [auditLogs, setAuditLogs] = useState(() => {
    const saved = storageService.getAuditLogs();
    return saved && saved.length > 0 ? saved : INITIAL_AUDIT_LOGS;
  });

  // Transient real-time emergency banner notification
  const [emergencyAlert, setEmergencyAlert] = useState(null);

  // Sync to local storage on patient changes
  useEffect(() => {
    storageService.savePatients(patients);
  }, [patients]);

  // Log action helper
  const logAction = (action, patientId, patientName, details, staff = 'Intake Staff') => {
    const entry = {
      action,
      patientId,
      patientName,
      details,
      staff,
      timestamp: new Date().toISOString()
    };
    const updated = storageService.addAuditLog(entry);
    setAuditLogs(updated);
  };

  // Register New Patient
  const registerPatient = (patientData) => {
    const meta = getUrgencyMeta(patientData.urgency);
    const newPatient = {
      id: patientData.id || `PT-${Math.floor(1000 + Math.random() * 9000)}`,
      name: patientData.name.trim(),
      age: parseInt(patientData.age, 10) || 0,
      gender: patientData.gender || 'Other',
      phone: patientData.phone ? patientData.phone.trim() : 'N/A',
      mainSymptom: patientData.mainSymptom ? patientData.mainSymptom.trim() : 'Acute symptoms reported',
      symptoms: patientData.symptoms || [],
      severity: patientData.severity || 'Moderate',
      urgency: patientData.urgency || 'Moderate',
      urgencyLevel: meta.level,
      status: 'Waiting',
      registeredAt: new Date().toISOString(),
      assignedDoctor: patientData.assignedDoctor || null,
      bed: patientData.bed || null,
      notes: patientData.notes || '',
      vitals: {
        heartRate: patientData.heartRate ? parseFloat(patientData.heartRate) : null,
        oxygenSat: patientData.oxygenSat ? parseFloat(patientData.oxygenSat) : null,
        bloodPressureSys: patientData.bloodPressureSys ? parseFloat(patientData.bloodPressureSys) : null,
        bloodPressureDia: patientData.bloodPressureDia ? parseFloat(patientData.bloodPressureDia) : null,
        temperature: patientData.temperature ? parseFloat(patientData.temperature) : null,
      },
      journey: [
        {
          step: 'Registration',
          time: new Date().toISOString(),
          note: `Patient registered with urgency level: ${patientData.urgency}. Contact: ${patientData.phone || 'N/A'}`
        }
      ]
    };

    setPatients(prev => [newPatient, ...prev]);

    logAction(
      'PATIENT_REGISTERED',
      newPatient.id,
      newPatient.name,
      `Registered with ${newPatient.urgency} urgency. Chief complaint: "${newPatient.mainSymptom}".`
    );

    // If Critical, show immediate emergency notification
    if (newPatient.urgency === 'Critical') {
      setEmergencyAlert({
        type: 'CRITICAL',
        title: 'EMERGENCY CRITICAL ALERT',
        patient: newPatient,
        message: `${newPatient.name} requires immediate resuscitation cubicle assignment!`
      });
    }

    return newPatient;
  };

  // Update Patient Status
  const updatePatientStatus = (patientId, newStatus, notes = '') => {
    setPatients(prev => prev.map(pt => {
      if (pt.id !== patientId) return pt;

      const updatedJourney = [
        ...pt.journey,
        {
          step: newStatus,
          time: new Date().toISOString(),
          note: notes || `Patient status transitioned to "${newStatus}".`
        }
      ];

      logAction(
        'STATUS_UPDATED',
        pt.id,
        pt.name,
        `Status changed from "${pt.status}" to "${newStatus}". ${notes ? `Notes: ${notes}` : ''}`
      );

      const updates = {
        ...pt,
        status: newStatus,
        journey: updatedJourney
      };

      if (newStatus === 'Under Treatment' && !pt.treatmentStartedAt) {
        updates.treatmentStartedAt = new Date().toISOString();
      }
      if (newStatus === 'Completed') {
        updates.completedAt = new Date().toISOString();
      }

      return updates;
    }));
  };

  // Update Patient Details
  const updatePatient = (patientId, updatedData) => {
    setPatients(prev => prev.map(pt => {
      if (pt.id !== patientId) return pt;

      const meta = updatedData.urgency ? getUrgencyMeta(updatedData.urgency) : null;
      const updated = {
        ...pt,
        ...updatedData,
        urgencyLevel: meta ? meta.level : pt.urgencyLevel
      };

      logAction(
        'PATIENT_UPDATED',
        pt.id,
        pt.name,
        `Patient record details updated.`
      );

      return updated;
    }));
  };

  // Delete Patient Record
  const deletePatient = (patientId) => {
    const pt = patients.find(p => p.id === patientId);
    setPatients(prev => prev.filter(p => p.id !== patientId));
    logAction('PATIENT_DELETED', patientId, pt?.name || 'Unknown', 'Patient record deleted from system.');
  };

  // Reset Demo Data
  const resetDemoData = () => {
    storageService.clearAll();
    setPatients(INITIAL_PATIENTS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    setEmergencyAlert(null);
  };

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        patients,
        setPatients,
        auditLogs,
        emergencyAlert,
        setEmergencyAlert,
        registerPatient,
        updatePatientStatus,
        updatePatient,
        deletePatient,
        resetDemoData,
        logAction
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
