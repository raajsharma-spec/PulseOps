export function AboutPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-slate-800 bg-slate-950/80 p-5">
        <p className="text-sm text-slate-400">About PulseOps</p>
        <h2 className="text-2xl font-semibold text-white">A premium operations intelligence platform for modern healthcare organizations.</h2>
        <p className="mt-3 max-w-3xl text-sm text-slate-400">PulseOps brings product thinking, workflow optimization, and modern SaaS design together so clinic leaders can understand patient flow, staff utilization, queue risk, and throughput performance from one immersive dashboard.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {[
          ['Problem', 'Healthcare teams need more than booking software; they need a clear operational view of demand, wait time, and staff pressure.'],
          ['Solution', 'PulseOps combines simulation, analytics, queue monitoring, and bottleneck intelligence into one calm and professional workspace.'],
          ['Future scope', 'Expand to multi-site forecasting, automated staffing recommendations, and deeper departmental reporting.'],
        ].map(([title, description]) => (
          <div key={title} className="rounded-[24px] border border-slate-800 bg-slate-950/80 p-5">
            <h3 className="text-lg font-semibold text-white">{title}</h3>
            <p className="mt-3 text-sm text-slate-400">{description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
