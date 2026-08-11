import Badge from './Badge';

export default function AutomationRuns({ runs }) {
  return (
    <div className="rounded-xl border border-base-700 bg-base-900/60">
      <div className="flex items-center justify-between border-b border-base-700 px-4 py-3">
        <h2 className="text-sm font-semibold text-slate-200">Automation Runs</h2>
        <span className="text-xs text-slate-500">Ansible / Apps Script jobs</span>
      </div>
      <ul className="divide-y divide-base-800">
        {runs.map((r) => (
          <li key={r.id} className="flex items-center justify-between px-4 py-3">
            <div>
              <p className="text-sm font-medium text-slate-200">{r.name}</p>
              <p className="text-xs text-slate-500">{r.client} · {r.last}</p>
            </div>
            <Badge tone={r.status}>{r.status}</Badge>
          </li>
        ))}
      </ul>
    </div>
  );
}
