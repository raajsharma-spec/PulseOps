import { CheckCircle2, Info, TriangleAlert } from 'lucide-react';
import usePulseStore from '../store/usePulseStore';

export function Toasts() {
  const toasts = usePulseStore((state) => state.toasts);
  const dismissToast = usePulseStore((state) => state.dismissToast);

  return (
    <div className="pointer-events-none fixed right-4 top-20 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <div key={toast.id} className="pointer-events-auto flex min-w-72 items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950/95 px-4 py-3 shadow-2xl shadow-black/30">
          {toast.kind === 'success' ? <CheckCircle2 className="h-5 w-5 text-emerald-400" /> : toast.kind === 'warning' ? <TriangleAlert className="h-5 w-5 text-amber-400" /> : <Info className="h-5 w-5 text-cyan-400" />}
          <div className="flex-1 text-sm text-slate-200">{toast.message}</div>
          <button type="button" className="text-slate-400" onClick={() => dismissToast(toast.id)}>
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
