export default function TopBar() {
  return (
    <header className="flex items-center justify-between border-b border-base-700 bg-base-900/40 px-6 py-4">
      <div>
        <h1 className="text-lg font-semibold text-slate-100">Portfolio Overview</h1>
        <p className="text-sm text-slate-500">Multi-client security posture, aggregated in real time</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="rounded-md border border-base-700 bg-base-850 px-3 py-1.5 text-xs font-mono text-slate-400">
          6 clients monitored
        </div>
        <div className="h-8 w-8 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center text-xs font-mono text-accent">
          GS
        </div>
      </div>
    </header>
  );
}
