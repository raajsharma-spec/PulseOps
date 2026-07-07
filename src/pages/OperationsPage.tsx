import { Activity, ArrowRight, ClipboardList, SendToBack, Sparkles, Users2 } from 'lucide-react';

const lanes = [
  { title: 'Reception', count: 4, color: 'border-cyan-500/30 bg-cyan-500/10' },
  { title: 'Registration', count: 2, color: 'border-violet-500/30 bg-violet-500/10' },
  { title: 'Counselor', count: 3, color: 'border-amber-500/30 bg-amber-500/10' },
  { title: 'Doctor', count: 2, color: 'border-emerald-500/30 bg-emerald-500/10' },
  { title: 'Lab', count: 1, color: 'border-rose-500/30 bg-rose-500/10' },
  { title: 'Billing', count: 2, color: 'border-sky-500/30 bg-sky-500/10' },
  { title: 'Pharmacy', count: 1, color: 'border-fuchsia-500/30 bg-fuchsia-500/10' },
];

export function OperationsPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-slate-800 bg-slate-950/80 p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm text-slate-400">Operations board</p>
            <h2 className="text-2xl font-semibold text-white">Visual workflow management for multi-department clinics.</h2>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-sm text-slate-300">
            <Sparkles className="mr-2 inline h-4 w-4 text-cyan-300" />
            Drag and drop ready
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Active work items', value: '24', icon: ClipboardList },
          { label: 'Avg cycle time', value: '41m', icon: Activity },
          { label: 'Shared capacity', value: '86%', icon: Users2 },
          { label: 'Automation rate', value: '78%', icon: SendToBack },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="rounded-[24px] border border-slate-800 bg-slate-950/80 p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-400">{item.label}</p>
                <Icon className="h-5 w-5 text-cyan-300" />
              </div>
              <p className="mt-4 text-3xl font-semibold text-white">{item.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {lanes.map((lane) => (
          <div key={lane.title} className={`rounded-[24px] border p-4 ${lane.color}`}>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold text-white">{lane.title}</h3>
              <span className="rounded-full bg-slate-950/60 px-2 py-1 text-xs text-slate-300">{lane.count}</span>
            </div>
            <div className="space-y-2">
              {Array.from({ length: lane.count }).map((_, index) => (
                <div key={`${lane.title}-${index}`} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3 text-sm text-slate-300">
                  <div className="mb-1 flex items-center justify-between">
                    <span className="font-medium text-white">Patient #{index + 1}</span>
                    <span className="text-xs text-slate-500">Priority</span>
                  </div>
                  <p className="text-slate-400">{lane.title} handoff • {Math.max(6, 15 + index)} min</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-[24px] border border-slate-800 bg-slate-950/80 p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">Workflow orchestration</p>
            <h3 className="text-lg font-semibold text-white">Recommendations from the operations layer</h3>
          </div>
          <button className="flex items-center gap-2 text-sm font-semibold text-cyan-300">
            See action plan <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
