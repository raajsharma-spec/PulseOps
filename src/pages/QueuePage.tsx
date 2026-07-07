import { AlertTriangle, Clock3, Gauge, Layers3, TimerReset } from 'lucide-react';

const queues = [
  { title: 'Reception Queue', value: '12 patients', wait: '18 min', state: 'Critical' },
  { title: 'Doctor Queue', value: '9 patients', wait: '14 min', state: 'High' },
  { title: 'Lab Queue', value: '5 patients', wait: '9 min', state: 'Medium' },
  { title: 'Billing Queue', value: '6 patients', wait: '11 min', state: 'High' },
  { title: 'Pharmacy Queue', value: '4 patients', wait: '8 min', state: 'Medium' },
];

export function QueuePage() {
  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-slate-800 bg-slate-950/80 p-5">
        <p className="text-sm text-slate-400">Queue monitor</p>
        <h2 className="text-2xl font-semibold text-white">Operational bottlenecks are surfaced as soon as they emerge.</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Average Queue Time', value: '12m', icon: Clock3 },
          { label: 'Longest Queue', value: 'Reception', icon: Layers3 },
          { label: 'Fastest Department', value: 'Pharmacy', icon: TimerReset },
          { label: 'Critical Queue', value: 'Reception', icon: AlertTriangle },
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
        {queues.map((queue) => (
          <div key={queue.title} className="rounded-[24px] border border-slate-800 bg-slate-950/80 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-white">{queue.title}</p>
                <p className="text-sm text-slate-400">{queue.value}</p>
              </div>
              <span className={`rounded-full px-2 py-1 text-xs ${queue.state === 'Critical' ? 'bg-rose-500/20 text-rose-200' : queue.state === 'High' ? 'bg-amber-500/20 text-amber-200' : 'bg-emerald-500/20 text-emerald-200'}`}>
                {queue.state}
              </span>
            </div>
            <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
              <Gauge className="h-4 w-4 text-cyan-300" />
              Avg wait {queue.wait}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
