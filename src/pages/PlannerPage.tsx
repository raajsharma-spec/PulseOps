import { useEffect } from 'react';
import usePulseStore from '../store/usePulseStore';

export function PlannerPage() {
  const staff = usePulseStore((state) => state.staff);
  const updateStaffCapacity = usePulseStore((state) => state.updateStaffCapacity);
  const patients = usePulseStore((state) => state.patients);

  useEffect(() => {
    const totalWait = patients.reduce((sum, patient) => sum + patient.waitingTime, 0);
    const throughput = Math.max(40, 120 - totalWait / patients.length);
    console.info(`Planner impact: throughput ${throughput.toFixed(0)}%`);
  }, [patients]);

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-slate-800 bg-slate-950/80 p-5">
        <p className="text-sm text-slate-400">Resource planner</p>
        <h2 className="text-2xl font-semibold text-white">Adjust staffing levels to see utilization and queue impact instantly.</h2>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {staff.map((person) => (
          <div key={person.id} className="rounded-[24px] border border-slate-800 bg-slate-950/80 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-white">{person.name}</p>
                <p className="text-sm text-slate-400">{person.role} • {person.department}</p>
              </div>
              <div className="rounded-full bg-cyan-500/10 px-3 py-1 text-sm text-cyan-300">{person.utilization}% utilized</div>
            </div>
            <label className="mt-4 block text-sm text-slate-400">
              Capacity
              <input type="range" min="1" max="4" value={person.capacity} onChange={(event) => updateStaffCapacity(person.id, Number(event.target.value))} className="mt-2 w-full accent-cyan-500" />
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}
