import { Bell, Menu, Moon, Search, Sparkles, Sun } from 'lucide-react';
import usePulseStore from '../store/usePulseStore';

export function TopBar() {
  const settings = usePulseStore((state) => state.settings);
  const updateSettings = usePulseStore((state) => state.updateSettings);
  const activeModule = usePulseStore((state) => state.activeModule);
  const pushToast = usePulseStore((state) => state.pushToast);

  const toggleTheme = () => {
    updateSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' });
  };

  return (
    <header className="flex items-center justify-between border-b border-slate-800/80 bg-slate-950/70 px-4 py-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button className="rounded-2xl border border-slate-800 p-2 text-slate-300 lg:hidden" type="button">
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-slate-500">Operations Intelligence</p>
          <h1 className="text-xl font-semibold text-white">{activeModule === 'dashboard' ? 'Executive Overview' : activeModule}</h1>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <label className="hidden items-center gap-2 rounded-2xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-sm text-slate-400 sm:flex">
          <Search className="h-4 w-4" />
          <input className="w-32 bg-transparent outline-none" placeholder="Search" />
        </label>
        <button className="rounded-2xl border border-slate-800 bg-slate-900/80 p-2 text-slate-300" type="button" onClick={toggleTheme}>
          {settings.theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
        <button className="rounded-2xl border border-slate-800 bg-slate-900/80 p-2 text-slate-300" type="button" onClick={() => pushToast('Command palette ready', 'info')}>
          <Sparkles className="h-4 w-4" />
        </button>
        <button className="rounded-2xl border border-slate-800 bg-slate-900/80 p-2 text-slate-300" type="button">
          <Bell className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}
