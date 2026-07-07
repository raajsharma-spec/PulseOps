import { Moon, RefreshCcw, Sparkles, Sun, ToggleLeft } from 'lucide-react';
import usePulseStore from '../store/usePulseStore';

export function SettingsPage() {
  const settings = usePulseStore((state) => state.settings);
  const updateSettings = usePulseStore((state) => state.updateSettings);
  const resetDemoData = usePulseStore((state) => state.resetDemoData);
  const importDemoData = usePulseStore((state) => state.importDemoData);
  const ThemeIcon = settings.theme === 'dark' ? Sun : Moon;

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-slate-800 bg-slate-950/80 p-5">
        <p className="text-sm text-slate-400">Settings</p>
        <h2 className="text-2xl font-semibold text-white">Fine-tune the workspace, simulation behavior, and demo data.</h2>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <div className="rounded-[24px] border border-slate-800 bg-slate-950/80 p-5">
          <h3 className="text-lg font-semibold text-white">Appearance</h3>
          <div className="mt-4 space-y-3">
            <button type="button" onClick={() => updateSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' })} className="flex w-full items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-left text-sm text-slate-300">
              <span className="flex items-center gap-2"><ThemeIcon className="h-4 w-4" />{settings.theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
              <ToggleLeft className="h-4 w-4" />
            </button>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-400">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2"><Sparkles className="h-4 w-4" />Simulation speed</span>
                <span>{settings.speed}x</span>
              </div>
              <input type="range" min="1" max="4" value={settings.speed} onChange={(event) => updateSettings({ speed: Number(event.target.value) })} className="mt-3 w-full accent-cyan-500" />
            </div>
          </div>
        </div>

        <div className="rounded-[24px] border border-slate-800 bg-slate-950/80 p-5">
          <h3 className="text-lg font-semibold text-white">Data controls</h3>
          <div className="mt-4 space-y-3">
            <button type="button" onClick={() => resetDemoData()} className="flex w-full items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-left text-sm text-slate-300">
              <span className="flex items-center gap-2"><RefreshCcw className="h-4 w-4" />Reset demo data</span>
            </button>
            <button type="button" onClick={() => importDemoData()} className="flex w-full items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-left text-sm text-slate-300">
              <span className="flex items-center gap-2"><Sparkles className="h-4 w-4" />Import demo data</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
