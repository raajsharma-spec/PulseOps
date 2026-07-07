import { motion } from 'framer-motion';
import { Plus, PauseCircle, PlayCircle, Trash2, PencilLine } from 'lucide-react';
import { useMemo, useState } from 'react';
import usePulseStore from '../store/usePulseStore';
import { workflowSteps } from '../data/demoData';
import type { Department, Priority } from '../types';

export function JourneyPage() {
  const patients = usePulseStore((state) => state.patients);
  const isSimulationRunning = usePulseStore((state) => state.isSimulationRunning);
  const toggleSimulation = usePulseStore((state) => state.toggleSimulation);
  const createPatient = usePulseStore((state) => state.createPatient);
  const updatePatient = usePulseStore((state) => state.updatePatient);
  const deletePatient = usePulseStore((state) => state.deletePatient);
  const [draft, setDraft] = useState<{ name: string; priority: Priority; department: Department; appointmentType: string }>({ name: '', priority: 'Normal', department: 'Reception', appointmentType: '' });

  const groupedPatients = useMemo(() => {
    return workflowSteps.map((step, index) => ({
      step,
      patients: patients.filter((patient) => patient.stepIndex === index),
    }));
  }, [patients]);

  const handleCreate = () => {
    createPatient({
      name: draft.name || 'New Patient',
      priority: draft.priority,
      department: draft.department,
      appointmentType: draft.appointmentType || 'General',
      stepIndex: 0,
      estimatedCompletion: '15 min',
      avatar: draft.name.slice(0, 2).toUpperCase() || 'NP',
      assignedStaff: 'Rina Shah',
    });
    setDraft({ name: '', priority: 'Normal', department: 'Reception', appointmentType: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-[28px] border border-slate-800 bg-slate-950/80 p-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm text-slate-400">Patient journey simulation</p>
          <h2 className="text-2xl font-semibold text-white">Track every patient as they progress through the care workflow.</h2>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={toggleSimulation} className="rounded-2xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200">
            {isSimulationRunning ? <><PauseCircle className="mr-2 inline h-4 w-4" />Pause</> : <><PlayCircle className="mr-2 inline h-4 w-4" />Resume</>}
          </button>
          <button type="button" onClick={handleCreate} className="rounded-2xl bg-cyan-500 px-3 py-2 text-sm font-semibold text-slate-950">
            <Plus className="mr-2 inline h-4 w-4" />Create patient
          </button>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[0.7fr_1.3fr]">
        <div className="rounded-[24px] border border-slate-800 bg-slate-950/80 p-5">
          <h3 className="text-lg font-semibold text-white">Create patient</h3>
          <div className="mt-4 space-y-3">
            <input value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} className="w-full rounded-2xl border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-white" placeholder="Patient name" />
            <input value={draft.appointmentType} onChange={(event) => setDraft({ ...draft, appointmentType: event.target.value })} className="w-full rounded-2xl border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-white" placeholder="Appointment type" />
            <select value={draft.priority} onChange={(event) => setDraft({ ...draft, priority: event.target.value as Priority })} className="w-full rounded-2xl border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-white">
              <option value="Normal">Normal</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
            <select value={draft.department} onChange={(event) => setDraft({ ...draft, department: event.target.value as Department })} className="w-full rounded-2xl border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-white">
              <option value="Reception">Reception</option>
              <option value="Registration">Registration</option>
              <option value="Counselor">Counselor</option>
              <option value="Doctor">Doctor</option>
              <option value="Lab">Lab</option>
              <option value="Billing">Billing</option>
              <option value="Pharmacy">Pharmacy</option>
            </select>
          </div>
        </div>

        <div className="rounded-[24px] border border-slate-800 bg-slate-950/80 p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">Workflow board</h3>
            <p className="text-sm text-slate-400">Drag or advance patients through every stage</p>
          </div>
          <div className="grid gap-4 xl:grid-cols-3">
            {groupedPatients.map((group) => (
              <div key={group.step} className="rounded-[22px] border border-slate-800 bg-slate-900/70 p-3">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-semibold text-cyan-200">{group.step}</p>
                  <span className="rounded-full bg-slate-800 px-2 py-1 text-xs text-slate-400">{group.patients.length}</span>
                </div>
                <div className="space-y-2">
                  {group.patients.map((patient) => (
                    <motion.div layout key={patient.id} className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-white">{patient.name}</p>
                          <p className="text-xs text-slate-400">{patient.appointmentType}</p>
                        </div>
                        <div className="flex gap-1">
                          <button type="button" onClick={() => updatePatient(patient.id, { stepIndex: Math.min(patient.stepIndex + 1, workflowSteps.length - 1) })} className="rounded-lg border border-slate-700 p-1.5 text-slate-300">
                            <PencilLine className="h-3.5 w-3.5" />
                          </button>
                          <button type="button" onClick={() => deletePatient(patient.id)} className="rounded-lg border border-slate-700 p-1.5 text-rose-300">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-400">
                        <span className="rounded-full border border-slate-800 px-2 py-1">{patient.priority}</span>
                        <span className="rounded-full border border-slate-800 px-2 py-1">{patient.waitingTime}m</span>
                        <span className="rounded-full border border-slate-800 px-2 py-1">{patient.assignedStaff}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
