import type { AlertItem, Patient, Staff } from '../types';

export const workflowSteps = ['Arrival', 'Reception', 'Registration', 'Counselor', 'Doctor', 'Lab', 'Billing', 'Pharmacy', 'Completed'] as const;

export const demoStaff: Staff[] = [
  { id: 's1', name: 'Maya Chen', role: 'Doctor', department: 'Doctor', utilization: 92, capacity: 1, shift: '08:00-16:00' },
  { id: 's2', name: 'Daniel Ortiz', role: 'Doctor', department: 'Doctor', utilization: 84, capacity: 1, shift: '09:00-17:00' },
  { id: 's3', name: 'Rina Shah', role: 'Receptionist', department: 'Reception', utilization: 76, capacity: 2, shift: '07:00-15:00' },
  { id: 's4', name: 'Jules Carter', role: 'Counselor', department: 'Counselor', utilization: 88, capacity: 2, shift: '08:30-16:30' },
  { id: 's5', name: 'Nadia Brooks', role: 'Billing', department: 'Billing', utilization: 68, capacity: 2, shift: '09:00-17:00' },
  { id: 's6', name: 'Leo Kim', role: 'Lab', department: 'Lab', utilization: 72, capacity: 2, shift: '08:00-16:00' },
  { id: 's7', name: 'Amara Singh', role: 'Pharmacy', department: 'Pharmacy', utilization: 65, capacity: 2, shift: '09:00-17:00' },
];

export const demoPatients: Patient[] = [
  { id: 'p1', name: 'Evelyn Brooks', avatar: 'EB', priority: 'Critical', waitingTime: 9, department: 'Reception', appointmentType: 'Cardiology', assignedStaff: 'Rina Shah', estimatedCompletion: '18 min', stepIndex: 1, createdAt: '2026-07-07T08:10:00', notes: 'Needs insurance verification' },
  { id: 'p2', name: 'Mason Alvarez', avatar: 'MA', priority: 'High', waitingTime: 15, department: 'Counselor', appointmentType: 'Wellness', assignedStaff: 'Jules Carter', estimatedCompletion: '22 min', stepIndex: 3, createdAt: '2026-07-07T08:35:00', notes: 'Follow-up consultation' },
  { id: 'p3', name: 'Sofia Patel', avatar: 'SP', priority: 'Normal', waitingTime: 12, department: 'Doctor', appointmentType: 'Neurology', assignedStaff: 'Maya Chen', estimatedCompletion: '14 min', stepIndex: 4, createdAt: '2026-07-07T08:40:00', notes: 'MRI report review' },
  { id: 'p4', name: 'Noah Grant', avatar: 'NG', priority: 'High', waitingTime: 28, department: 'Billing', appointmentType: 'Orthopedics', assignedStaff: 'Nadia Brooks', estimatedCompletion: '35 min', stepIndex: 6, createdAt: '2026-07-07T08:55:00', notes: 'Prior authorization pending' },
  { id: 'p5', name: 'Ava Kim', avatar: 'AK', priority: 'Normal', waitingTime: 7, department: 'Lab', appointmentType: 'Diagnostics', assignedStaff: 'Leo Kim', estimatedCompletion: '11 min', stepIndex: 5, createdAt: '2026-07-07T09:00:00', notes: 'CBC and lipid panel' },
  { id: 'p6', name: 'Harper Liu', avatar: 'HL', priority: 'Critical', waitingTime: 21, department: 'Pharmacy', appointmentType: 'Medication Review', assignedStaff: 'Amara Singh', estimatedCompletion: '20 min', stepIndex: 7, createdAt: '2026-07-07T09:12:00', notes: 'Same-day discharge meds' },
  { id: 'p7', name: 'Owen Clark', avatar: 'OC', priority: 'Normal', waitingTime: 6, department: 'Registration', appointmentType: 'General', assignedStaff: 'Rina Shah', estimatedCompletion: '8 min', stepIndex: 2, createdAt: '2026-07-07T09:20:00', notes: 'New patient packet' },
  { id: 'p8', name: 'Priya Voss', avatar: 'PV', priority: 'High', waitingTime: 16, department: 'Doctor', appointmentType: 'Cardiology', assignedStaff: 'Daniel Ortiz', estimatedCompletion: '19 min', stepIndex: 4, createdAt: '2026-07-07T09:30:00', notes: 'Echo follow-up' },
];

export const demoAlerts: AlertItem[] = [
  { id: 'a1', title: 'Reception overload', severity: 'High', detail: 'Average queue time reached 18 minutes and wait times are rising.' },
  { id: 'a2', title: 'Doctor utilization above 90%', severity: 'Medium', detail: 'Dr. Chen is nearing capacity; consider rescheduling non-urgent cases.' },
  { id: 'a3', title: 'Billing backlog', severity: 'Medium', detail: 'Billing delays are extending discharge throughput by 12 minutes.' },
];
