import { AlertCircle, ArrowUpRight, Sparkles } from 'lucide-react';

const recommendations = [
  { severity: 'High', title: 'Reception overloaded', detail: 'Assign one additional receptionist to stabilize intake flow.' },
  { severity: 'Medium', title: 'Doctor utilization above 95%', detail: 'Reschedule low-priority consults to reduce overtime pressure.' },
  { severity: 'Low', title: 'Billing delays persist', detail: 'Pre-verify insurance details before discharge to protect throughput.' },
];

export function InsightsPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-slate-800 bg-slate-950/80 p-5">
        <p className="text-sm text-slate-400">Bottleneck intelligence</p>
        <h2 className="text-2xl font-semibold text-white">Rule-based insights that surface service risks before they cascade.</h2>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        {recommendations.map((item) => (
          <div key={item.title} className="rounded-[24px] border border-slate-800 bg-slate-950/80 p-5">
            <div className="flex items-center justify-between">
              <div className="rounded-full bg-cyan-500/10 p-2 text-cyan-300">
                <AlertCircle className="h-4 w-4" />
              </div>
              <span className={`rounded-full px-2 py-1 text-xs ${item.severity === 'High' ? 'bg-rose-500/20 text-rose-200' : item.severity === 'Medium' ? 'bg-amber-500/20 text-amber-200' : 'bg-emerald-500/20 text-emerald-200'}`}>{item.severity}</span>
            </div>
            <h3 className="mt-4 font-semibold text-white">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-400">{item.detail}</p>
            <button className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300">
              View recommendation <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="rounded-[24px] border border-slate-800 bg-slate-950/80 p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">Decision support</p>
            <h3 className="text-lg font-semibold text-white">Suggested interventions for the next operating window</h3>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-slate-800 px-3 py-1 text-sm text-slate-400">
            <Sparkles className="h-4 w-4" />
            Rule-based engine
          </div>
        </div>
      </div>
    </div>
  );
}
