import { Download, Printer } from 'lucide-react';

const reportRows = [
  { label: 'Daily throughput', value: '128 visits' },
  { label: 'Average wait', value: '11 min' },
  { label: 'Doctor capacity', value: '92%' },
  { label: 'Revenue estimate', value: '$84k' },
];

export function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-slate-800 bg-slate-950/80 p-5">
        <p className="text-sm text-slate-400">Reports</p>
        <h2 className="text-2xl font-semibold text-white">Export-ready reports for executives, department leads, and clinicians.</h2>
      </div>

      <div className="rounded-[24px] border border-slate-800 bg-slate-950/80 p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">Daily summary</p>
            <h3 className="text-lg font-semibold text-white">Executive report</h3>
          </div>
          <div className="flex gap-2">
            <button className="rounded-2xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-300"><Download className="mr-2 inline h-4 w-4" />CSV</button>
            <button className="rounded-2xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-300"><Printer className="mr-2 inline h-4 w-4" />PDF</button>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {reportRows.map((row) => (
            <div key={row.label} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <p className="text-sm text-slate-400">{row.label}</p>
              <p className="mt-2 text-xl font-semibold text-white">{row.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
