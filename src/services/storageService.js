/**
 * LocalStorage Persistence and State Manager for SmartCare AI
 */

const STORAGE_KEYS = {
  PATIENTS: 'smartcare_patients_v1',
  QUEUE: 'smartcare_queue_v1',
  DOCTORS: 'smartcare_doctors_v1',
  AUDIT_LOGS: 'smartcare_audit_logs_v1',
  SIMULATION_HISTORY: 'smartcare_sim_history_v1',
  AMBULANCES: 'smartcare_ambulances_v1'
};

export const storageService = {
  getPatients() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PATIENTS);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error('Error loading patients from localStorage', e);
      return null;
    }
  },

  savePatients(patients) {
    try {
      localStorage.setItem(STORAGE_KEYS.PATIENTS, JSON.stringify(patients));
    } catch (e) {
      console.error('Error saving patients', e);
    }
  },

  getAuditLogs() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.AUDIT_LOGS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  addAuditLog(entry) {
    try {
      const current = this.getAuditLogs();
      const updated = [
        {
          id: 'LOG-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
          timestamp: new Date().toISOString(),
          ...entry
        },
        ...current
      ].slice(0, 150); // Keep last 150 logs
      localStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(updated));
      return updated;
    } catch (e) {
      console.error('Error recording audit log', e);
      return [];
    }
  },

  getDoctors() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.DOCTORS);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      return null;
    }
  },

  saveDoctors(doctors) {
    try {
      localStorage.setItem(STORAGE_KEYS.DOCTORS, JSON.stringify(doctors));
    } catch (e) {
      console.error('Error saving doctors', e);
    }
  },

  clearAll() {
    try {
      Object.values(STORAGE_KEYS).forEach(k => localStorage.removeItem(k));
    } catch (e) {
      console.error('Error clearing data', e);
    }
  }
};
