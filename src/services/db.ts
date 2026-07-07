import Dexie, { type Table } from 'dexie';
import type { Patient, PulseSettings, Staff } from '../types';

export class PulseOpsDB extends Dexie {
  patients!: Table<Patient, string>;
  staffs!: Table<Staff, string>;
  settings!: Table<{ key: string; value: PulseSettings }, string>;

  constructor() {
    super('pulseops-db');
    this.version(1).stores({
      patients: 'id, name, department, priority, stepIndex',
      staffs: 'id, department, role',
      settings: 'key',
    });
  }
}

export const db = new PulseOpsDB();
