import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import StatCard from './components/StatCard';
import ClientTable from './components/ClientTable';
import AlertFeed from './components/AlertFeed';
import AutomationRuns from './components/AutomationRuns';
import { RiskTrendChart, AlertsByTypeChart } from './components/Charts';
import { clients, riskHistory, alertsByType, alertFeed, automationRuns } from './lib/mockData';

export default function Home() {
  const totalAlerts = clients.reduce((sum, c) => sum + c.openAlerts, 0);
  const avgRisk = Math.round(clients.reduce((sum, c) => sum + c.riskScore, 0) / clients.length);
  const criticalCount = alertFeed.filter((a) => a.severity === 'critical' || a.severity === 'high').length;

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1">
        <TopBar />
        <main className="space-y-6 p-6">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <StatCard label="Avg. Risk Score" value={avgRisk} sub="Across 6 clients" tone="warn" />
            <StatCard label="Open Alerts" value={totalAlerts} sub="Portfolio-wide" tone="accent" />
            <StatCard label="High / Critical" value={criticalCount} sub="Needs attention" tone="danger" />
            <StatCard label="Automations Run (24h)" value="128" sub="98% success rate" tone="ok" />
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="min-w-0 rounded-xl border border-base-700 bg-base-900/60 p-4 lg:col-span-2">
                <h2 className="mb-2 text-sm font-semibold text-slate-200">7-Day Portfolio Risk Trend</h2>
                <div style={{ height: 220 }}>
                <RiskTrendChart data={riskHistory} />
               </div>
              </div>
                <div className="min-w-0 rounded-xl border border-base-700 bg-base-900/60 p-4">
              <h2 className="mb-2 text-sm font-semibold text-slate-200">Alerts by Type</h2>
              <div style={{ height: 220 }}>
              <AlertsByTypeChart data={alertsByType} />
              </div>
              </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <ClientTable clients={clients} />
            </div>
            <AutomationRuns runs={automationRuns} />
          </div>

          <AlertFeed alerts={alertFeed} />

          <footer className="pb-6 pt-2 text-center text-xs text-slate-600">
            Sentinel is a portfolio demo built with Next.js 14, Tailwind CSS, and Recharts. All data shown is mock data.
          </footer>
        </main>
      </div>
    </div>
  );
}
