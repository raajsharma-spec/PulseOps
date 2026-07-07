import { create } from 'zustand';
import { demoAlerts, demoPatients, demoStaff, workflowSteps } from '../data/demoData';
import { db } from '../services/db';
import type { AlertItem, Patient, PulseSettings, Staff, ToastItem } from '../types';

interface PulseState {
  patients: Patient[];
  staff: Staff[];
  alerts: AlertItem[];
  settings: PulseSettings;
  activeModule: string;
  isSimulationRunning: boolean;
  isHydrated: boolean;
  toasts: ToastItem[];
  setActiveModule: (module: string) => void;
  loadInitialData: () => Promise<void>;
  createPatient: (payload: Partial<Patient>) => Promise<void>;
  updatePatient: (id: string, updates: Partial<Patient>) => Promise<void>;
  deletePatient: (id: string) => Promise<void>;
  toggleSimulation: () => void;
  advanceSimulation: () => Promise<void>;
  updateStaffCapacity: (staffId: string, capacity: number) => Promise<void>;
  updateSettings: (updates: Partial<PulseSettings>) => Promise<void>;
  resetDemoData: () => Promise<void>;
  importDemoData: () => Promise<void>;
  pushToast: (message: string, kind?: ToastItem['kind']) => void;
  dismissToast: (id: string) => void;
}

const defaultSettings: PulseSettings = {
  theme: 'dark',
  speed: 1,
  notifications: true,
};

const usePulseStore = create<PulseState>((set, get) => ({
  patients: [],
  staff: [],
  alerts: demoAlerts,
  settings: defaultSettings,
  activeModule: 'dashboard',
  isSimulationRunning: true,
  isHydrated: false,
  toasts: [],

  setActiveModule: (module) => set({ activeModule: module }),

  loadInitialData: async () => {
    try {
      const [storedPatients, storedStaff, storedSettings] = await Promise.all([
        db.patients.toArray(),
        db.staffs.toArray(),
        db.settings.get('app'),
      ]);

      const nextPatients = storedPatients.length > 0 ? storedPatients : demoPatients;
      const nextStaff = storedStaff.length > 0 ? storedStaff : demoStaff;
      const nextSettings = storedSettings?.value ?? defaultSettings;

      set({ patients: nextPatients, staff: nextStaff, settings: nextSettings, isHydrated: true });
      await Promise.all([
        db.patients.clear(),
        db.patients.bulkPut(nextPatients),
        db.staffs.clear(),
        db.staffs.bulkPut(nextStaff),
        db.settings.put({ key: 'app', value: nextSettings }),
      ]);
    } catch (error) {
      console.error(error);
      set({ isHydrated: true });
    }
  },

  createPatient: async (payload) => {
    const created: Patient = {
      id: crypto.randomUUID(),
      name: payload.name ?? 'New Patient',
      avatar: payload.avatar ?? 'NP',
      priority: payload.priority ?? 'Normal',
      waitingTime: payload.waitingTime ?? 4,
      department: payload.department ?? 'Reception',
      appointmentType: payload.appointmentType ?? 'General',
      assignedStaff: payload.assignedStaff ?? 'Rina Shah',
      estimatedCompletion: payload.estimatedCompletion ?? '15 min',
      stepIndex: payload.stepIndex ?? 0,
      createdAt: new Date().toISOString(),
      notes: payload.notes ?? 'Newly created',
    };

    const nextPatients = [created, ...get().patients];
    set({ patients: nextPatients });
    await db.patients.put(created);
    get().pushToast('Patient added to the workflow', 'success');
  },

  updatePatient: async (id, updates) => {
    const nextPatients = get().patients.map((patient) => (patient.id === id ? { ...patient, ...updates } : patient));
    set({ patients: nextPatients });
    await db.patients.put(nextPatients.find((patient) => patient.id === id)!);
  },

  deletePatient: async (id) => {
    const nextPatients = get().patients.filter((patient) => patient.id !== id);
    set({ patients: nextPatients });
    await db.patients.delete(id);
    get().pushToast('Patient removed from the queue', 'info');
  },

  toggleSimulation: () => set((state) => ({ isSimulationRunning: !state.isSimulationRunning })),

  advanceSimulation: async () => {
    const nextPatients = get().patients
      .map((patient) => {
        if (!get().isSimulationRunning || patient.stepIndex >= workflowSteps.length - 1) {
          return patient;
        }
        const nextStepIndex = Math.min(patient.stepIndex + 1, workflowSteps.length - 1);
        return {
          ...patient,
          stepIndex: nextStepIndex,
          waitingTime: Math.min(patient.waitingTime + 3, 60),
          estimatedCompletion: `${Math.max(6, 18 - nextStepIndex)} min`,
        };
      })
      .sort((a, b) => b.waitingTime - a.waitingTime);

    set({ patients: nextPatients });
    await db.patients.bulkPut(nextPatients);
  },

  updateStaffCapacity: async (staffId, capacity) => {
    const nextStaff = get().staff.map((item) => (item.id === staffId ? { ...item, capacity } : item));
    set({ staff: nextStaff });
    await db.staffs.put(nextStaff.find((item) => item.id === staffId)!);
  },

  updateSettings: async (updates) => {
    const nextSettings = { ...get().settings, ...updates };
    set({ settings: nextSettings });
    await db.settings.put({ key: 'app', value: nextSettings });
  },

  resetDemoData: async () => {
    set({ patients: demoPatients, staff: demoStaff, alerts: demoAlerts, settings: defaultSettings, isSimulationRunning: true });
    await Promise.all([
      db.patients.clear(),
      db.patients.bulkPut(demoPatients),
      db.staffs.clear(),
      db.staffs.bulkPut(demoStaff),
      db.settings.put({ key: 'app', value: defaultSettings }),
    ]);
    get().pushToast('Demo data reset', 'warning');
  },

  importDemoData: async () => {
    await get().resetDemoData();
  },

  pushToast: (message, kind = 'info') => {
    const toast: ToastItem = { id: crypto.randomUUID(), message, kind };
    set((state) => ({ toasts: [...state.toasts, toast] }));
    window.setTimeout(() => get().dismissToast(toast.id), 2800);
  },

  dismissToast: (id) => set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) })),
}));

export default usePulseStore;
