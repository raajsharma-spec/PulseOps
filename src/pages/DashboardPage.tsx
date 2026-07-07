import { ArrowRight, CalendarClock, Clock3, Eye, HeartPulse, Stethoscope, Users2 } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import usePulseStore from '../store/usePulseStore';

const trafficData = [
  { name: '08:00', patients: 24 },
  { name: '09:00', patients: 38 },
  { name: '10:00', patients: 41 },
  { name: '11:00', patients: 35 },
  { name: '12:00', patients: 29 },
  { name: '13:00', patients: 46 },
];

const departmentData = [
  { name: 'Reception', value: 28 },
  { name: 'Doctor', value: 34 },
  { name: 'Lab', value: 15 },
  { name: 'Billing', value: 23 },
];

export function DashboardPage() {
  const patients = usePulseStore((state) => state.patients);
  const staff = usePulseStore((state) => state.staff);
  const alerts = usePulseStore((state) => state.alerts);
  const isSimulationRunning = usePulseStore((state) => state.isSimulationRunning);
  const toggleSimulation = usePulseStore((state) => state.toggleSimulation);

  const avgWait = Math.round(patients.reduce((sum, item) => sum + item.waitingTime, 0) / patients.length);
  const patientsWaiting = patients.filter((patient) => patient.stepIndex < 6).length;
  const doctorUtilization = Math.round(staff.filter((item) => item.department === 'Doctor').reduce((sum, person) => sum + person.utilization, 0) / 2);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-[28px] border border-slate-800 bg-gradient-to-br from-cyan-500/10 via-slate-950 to-slate-900 p-6 shadow-2xl shadow-cyan-950/20 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-sm text-cyan-200">
            <HeartPulse className="h-4 w-4" />
            Daily operations snapshot
          </p>
          <h2 className="text-3xl font-semibold text-white">PulseOps keeps clinic throughput visible in real time.</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">Simulate patient movement, identify bottlenecks, and rebalance staffing from one premium operations workspace.</p>
        </div>
        <button type="button" onClick={toggleSimulation} className="rounded-2xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
          {isSimulationRunning ? 'Pause simulation' : 'Resume simulation'}
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Patients Today', value: patients.length, icon: Users2, tone: 'text-cyan-300' },
          { label: 'Appointments', value: '142', icon: CalendarClock, tone: 'text-violet-300' },
          { label: 'Average Wait Time', value: `${avgWait}m`, icon: Clock3, tone: 'text-amber-300' },
          { label: 'Patients Waiting', value: patientsWaiting, icon: Eye, tone: 'text-emerald-300' },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="rounded-[24px] border border-slate-800 bg-slate-950/80 p-5 shadow-lg shadow-black/20">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-400">{card.label}</p>
                <Icon className={`h-5 w-5 ${card.tone}`} />
              </div>
              <p className="mt-4 text-3xl font-semibold text-white">{card.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
        <div className="rounded-[28px] border border-slate-800 bg-slate-950/80 p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Hourly Traffic</p>
              <h3 className="text-lg font-semibold text-white">Patient arrivals by hour</h3>
            </div>
            <button className="text-sm text-cyan-300">View report</button>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trafficData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip />
                <Area type="monotone" dataKey="patients" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-[28px] border border-slate-800 bg-slate-950/80 p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Current alerts</p>
              <h3 className="text-lg font-semibold text-white">Bottleneck intelligence</h3>
            </div>
            <button className="text-sm text-cyan-300">Review</button>
          </div>
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div key={alert.id} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-3">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-white">{alert.title}</p>
                  <span className={`rounded-full px-2 py-1 text-xs ${alert.severity === 'High' ? 'bg-rose-500/20 text-rose-200' : 'bg-amber-500/20 text-amber-200'}`}>{alert.severity}</span>
                </div>
                <p className="mt-2 text-sm text-slate-400">{alert.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[28px] border border-slate-800 bg-slate-950/80 p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Department Distribution</p>
              <h3 className="text-lg font-semibold text-white">Patient flow by department</h3>
            </div>
            <div className="rounded-full border border-slate-800 px-3 py-1 text-sm text-slate-400">Live</div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={departmentData} dataKey="value" nameKey="name" innerRadius={70} outerRadius={100} paddingAngle={4} fill="#14b8a6" />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-[28px] border border-slate-800 bg-slate-950/80 p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Operational pulse</p>
              <h3 className="text-lg font-semibold text-white">Staff utilization</h3>
            </div>
            <div className="flex items-center gap-2 text-sm text-cyan-300">
              <Stethoscope className="h-4 w-4" />
              {doctorUtilization}% Doctor use
            </div>
          </div>
          <div className="space-y-3">
            {staff.slice(0, 4).map((person) => (
              <div key={person.id} className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/70 px-3 py-3">
                <div>
                  <p className="font-medium text-white">{person.name}</p>
                  <p className="text-sm text-slate-400">{person.department}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-cyan-200">{person.utilization}%</p>
                  <p className="text-xs text-slate-500">Capacity {person.capacity}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-4 flex items-center gap-2 text-sm font-semibold text-cyan-300">
            Open resource planner <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
