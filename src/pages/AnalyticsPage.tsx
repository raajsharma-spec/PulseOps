import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const analyticsData = [
  { name: 'Mon', arrivals: 96, wait: 11, throughput: 82 },
  { name: 'Tue', arrivals: 104, wait: 13, throughput: 87 },
  { name: 'Wed', arrivals: 112, wait: 15, throughput: 91 },
  { name: 'Thu', arrivals: 108, wait: 14, throughput: 89 },
  { name: 'Fri', arrivals: 118, wait: 12, throughput: 95 },
];

export function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-slate-800 bg-slate-950/80 p-5">
        <p className="text-sm text-slate-400">Analytics</p>
        <h2 className="text-2xl font-semibold text-white">Interactive operational reporting for daily and weekly performance.</h2>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-[24px] border border-slate-800 bg-slate-950/80 p-5">
          <h3 className="mb-4 text-lg font-semibold text-white">Patient arrivals</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analyticsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="arrivals" stroke="#22d3ee" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-[24px] border border-slate-800 bg-slate-950/80 p-5">
          <h3 className="mb-4 text-lg font-semibold text-white">Wait time trend</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip />
                <Legend />
                <Bar dataKey="wait" fill="#38bdf8" />
                <Bar dataKey="throughput" fill="#14b8a6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
