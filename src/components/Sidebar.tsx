import { Activity, AlertTriangle, BarChart3, Bot, ClipboardList, LayoutDashboard, LifeBuoy, Monitor, Package2, Settings, Stethoscope, Users2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import usePulseStore from '../store/usePulseStore';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'journey', label: 'Patient Journey', icon: Stethoscope },
  { id: 'operations', label: 'Operations Board', icon: ClipboardList },
  { id: 'queue', label: 'Queue Monitor', icon: Monitor },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'insights', label: 'Insights', icon: Bot },
  { id: 'planner', label: 'Resource Planner', icon: Users2 },
  { id: 'reports', label: 'Reports', icon: Activity },
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'about', label: 'About', icon: LifeBuoy },
];

export function Sidebar() {
  const activeModule = usePulseStore((state) => state.activeModule);
  const setActiveModule = usePulseStore((state) => state.setActiveModule);
  const navigate = useNavigate();

  return (
    <aside className="hidden w-72 shrink-0 flex-col border-r border-slate-800/80 bg-slate-950/90 p-6 lg:flex">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-300">
          <Package2 className="h-6 w-6" />
        </div>
        <div>
          <p className="text-xl font-semibold text-white">PulseOps</p>
          <p className="text-sm text-slate-400">Healthcare Intelligence</p>
        </div>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveModule(item.id);
                navigate(`/${item.id}`);
              }}
              className={`flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left text-sm font-medium transition ${isActive ? 'bg-cyan-500/20 text-cyan-200 shadow-lg shadow-cyan-950/40' : 'text-slate-300 hover:bg-slate-900 hover:text-white'}`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto rounded-3xl border border-cyan-500/20 bg-cyan-500/10 p-4 text-sm text-cyan-100">
        <div className="mb-2 flex items-center gap-2 font-semibold">
          <AlertTriangle className="h-4 w-4" />
          Live operations mode
        </div>
        <p className="text-cyan-50/80">Workflow automation keeps patient flow moving smoothly without extra manual effort.</p>
      </div>
    </aside>
  );
}
