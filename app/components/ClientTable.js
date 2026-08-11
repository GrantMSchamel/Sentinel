import Badge from './Badge';

const trendGlyph = { up: '▲', down: '▼', flat: '▬' };
const trendColor = { up: 'text-danger', down: 'text-ok', flat: 'text-slate-500' };

function riskTone(score) {
  if (score >= 65) return 'danger';
  if (score >= 45) return 'warn';
  return 'ok';
}

export default function ClientTable({ clients }) {
  return (
    <div className="rounded-xl border border-base-700 bg-base-900/60">
      <div className="flex items-center justify-between border-b border-base-700 px-4 py-3">
        <h2 className="text-sm font-semibold text-slate-200">Client Risk Overview</h2>
        <span className="text-xs text-slate-500">Sorted by risk score</span>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs uppercase tracking-wide text-slate-500">
            <th className="px-4 py-2 font-medium">Client</th>
            <th className="px-4 py-2 font-medium">Tier</th>
            <th className="px-4 py-2 font-medium">Risk Score</th>
            <th className="px-4 py-2 font-medium">Open Alerts</th>
            <th className="px-4 py-2 font-medium">Trend</th>
          </tr>
        </thead>
        <tbody>
          {[...clients]
            .sort((a, b) => b.riskScore - a.riskScore)
            .map((c) => (
              <tr key={c.id} className="border-t border-base-800 hover:bg-base-800/40">
                <td className="px-4 py-2.5 font-medium text-slate-200">{c.name}</td>
                <td className="px-4 py-2.5 text-slate-400">{c.tier}</td>
                <td className="px-4 py-2.5">
                  <Badge tone={riskTone(c.riskScore)}>{c.riskScore}</Badge>
                </td>
                <td className="px-4 py-2.5 text-slate-400">{c.openAlerts}</td>
                <td className={`px-4 py-2.5 font-mono ${trendColor[c.trend]}`}>{trendGlyph[c.trend]}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
