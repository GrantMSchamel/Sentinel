import Badge from './Badge';

export default function AlertFeed({ alerts }) {
  return (
    <div className="rounded-xl border border-base-700 bg-base-900/60">
      <div className="flex items-center justify-between border-b border-base-700 px-4 py-3">
        <h2 className="text-sm font-semibold text-slate-200">AI-Summarized Alert Feed</h2>
        <span className="text-xs text-slate-500">Live across all clients</span>
      </div>
      <ul className="divide-y divide-base-800">
        {alerts.map((a) => (
          <li key={a.id} className="px-4 py-3">
            <div className="mb-1 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Badge tone={a.severity === 'critical' ? 'critical' : a.severity === 'high' ? 'high' : a.severity === 'medium' ? 'medium' : 'low'}>
                  {a.severity}
                </Badge>
                <span className="text-xs font-medium text-slate-300">{a.client}</span>
              </div>
              <span className="text-xs text-slate-500">{a.time}</span>
            </div>
            <p className="text-sm text-slate-300">{a.summary}</p>
            <p className="mt-1 text-[11px] font-mono uppercase tracking-wide text-accent/80">{a.aiTag}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
