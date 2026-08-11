const navItems = [
  { label: 'Overview', active: true },
  { label: 'Clients' },
  { label: 'Alerts' },
  { label: 'Automations' },
  { label: 'Reports' },
  { label: 'Settings' },
];

export default function Sidebar() {
  return (
    <aside className="hidden w-56 shrink-0 border-r border-base-700 bg-base-900/60 p-4 md:block">
      <div className="mb-8 flex items-center gap-2 px-1">
        <div className="h-7 w-7 rounded-md bg-accent/20 glow-border flex items-center justify-center text-accent font-mono text-sm">S</div>
        <span className="font-mono text-sm tracking-widest text-slate-200">SENTINEL</span>
      </div>
      <nav className="space-y-1">
        {navItems.map((item) => (
          <div
            key={item.label}
            className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              item.active
                ? 'bg-accent/10 text-accent glow-border'
                : 'text-slate-400 hover:bg-base-800 hover:text-slate-200'
            }`}
          >
            {item.label}
          </div>
        ))}
      </nav>
      <div className="mt-10 rounded-lg border border-base-700 bg-base-850 p-3 text-xs text-slate-400">
        <p className="mb-1 font-mono uppercase tracking-wide text-accent">Demo Mode</p>
        <p>All data on this dashboard is mock data for portfolio demonstration purposes.</p>
      </div>
    </aside>
  );
}
