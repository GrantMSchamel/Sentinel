const styles = {
  critical: 'bg-danger/15 text-danger border-danger/30',
  high: 'bg-warn/15 text-warn border-warn/30',
  medium: 'bg-accent/15 text-accent border-accent/30',
  low: 'bg-slate-500/15 text-slate-300 border-slate-500/30',
  success: 'bg-ok/15 text-ok border-ok/30',
  running: 'bg-accent/15 text-accent border-accent/30',
  failed: 'bg-danger/15 text-danger border-danger/30',
};

export default function Badge({ tone = 'low', children }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide ${styles[tone] || styles.low}`}>
      {children}
    </span>
  );
}
