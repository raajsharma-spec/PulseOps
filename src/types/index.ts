export type Department = 'Reception' | 'Registration' | 'Counselor' | 'Doctor' | 'Lab' | 'Billing' | 'Pharmacy';

export type Priority = 'Critical' | 'High' | 'Normal';

export interface Patient {
  id: string;
  name: string;
  avatar: string;
  priority: Priority;
  waitingTime: number;
  department: Department;
  appointmentType: string;
  assignedStaff: string;
  estimatedCompletion: string;
  stepIndex: number;
  createdAt: string;
  notes: string;
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  department: Department;
  utilization: number;
  capacity: number;
  shift: string;
}

export interface AlertItem {
  id: string;
  title: string;
  severity: 'High' | 'Medium' | 'Low';
  detail: string;
}

export interface PulseSettings {
  theme: 'light' | 'dark';
  speed: number;
  notifications: boolean;
}

export interface ToastItem {
  id: string;
  message: string;
  kind: 'success' | 'info' | 'warning';
}
