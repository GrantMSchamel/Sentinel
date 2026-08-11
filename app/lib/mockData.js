export const clients = [
  { id: 'c1', name: 'Northwind Health', tier: 'Enterprise', riskScore: 72, openAlerts: 14, trend: 'up' },
  { id: 'c2', name: 'Aurora Financial', tier: 'Enterprise', riskScore: 41, openAlerts: 5, trend: 'down' },
  { id: 'c3', name: 'Beacon Logistics', tier: 'Mid-Market', riskScore: 58, openAlerts: 9, trend: 'flat' },
  { id: 'c4', name: 'Cascade Retail Group', tier: 'Mid-Market', riskScore: 33, openAlerts: 3, trend: 'down' },
  { id: 'c5', name: 'Fjord Manufacturing', tier: 'SMB', riskScore: 66, openAlerts: 11, trend: 'up' },
  { id: 'c6', name: 'Lumen Biotech', tier: 'Enterprise', riskScore: 49, openAlerts: 7, trend: 'flat' },
];

export const riskHistory = [
  { day: 'Mon', score: 46 },
  { day: 'Tue', score: 49 },
  { day: 'Wed', score: 53 },
  { day: 'Thu', score: 51 },
  { day: 'Fri', score: 57 },
  { day: 'Sat', score: 55 },
  { day: 'Sun', score: 61 },
];

export const alertsByType = [
  { type: 'Cert Expiry', count: 18 },
  { type: 'Failed Auth', count: 27 },
  { type: 'Vuln (Critical)', count: 9 },
  { type: 'Endpoint Offline', count: 14 },
  { type: 'Policy Drift', count: 11 },
];

export const alertFeed = [
  { id: 'a1', client: 'Northwind Health', severity: 'critical', summary: 'TLS certificate for api.northwind-health.com expires in 3 days — no renewal automation configured.', time: '6m ago', aiTag: 'AI Summarized' },
  { id: 'a2', client: 'Fjord Manufacturing', severity: 'high', summary: 'Repeated failed admin logins from a new geolocation on the domain controller.', time: '22m ago', aiTag: 'AI Triaged' },
  { id: 'a3', client: 'Beacon Logistics', severity: 'medium', summary: 'Endpoint agent offline for 48h on 6 workstations in the Reno warehouse segment.', time: '1h ago', aiTag: 'AI Grouped (6)' },
  { id: 'a4', client: 'Lumen Biotech', severity: 'high', summary: 'New critical CVE matches an internet-facing asset flagged in last week\u2019s scan.', time: '2h ago', aiTag: 'AI Correlated' },
  { id: 'a5', client: 'Aurora Financial', severity: 'low', summary: 'Firewall policy drift detected between staging and production rule sets.', time: '5h ago', aiTag: 'AI Summarized' },
];

export const automationRuns = [
  { id: 'r1', name: 'Cert renewal — Venafi sync', client: 'All Clients', status: 'success', last: '14m ago' },
  { id: 'r2', name: 'Lost/stolen asset check — CrowdStrike lookup', client: 'Northwind Health', status: 'success', last: '38m ago' },
  { id: 'r3', name: 'Vuln scan ingest — Rapid7', client: 'Fjord Manufacturing', status: 'running', last: 'in progress' },
  { id: 'r4', name: 'Ticket routing — round robin', client: 'All Clients', status: 'success', last: '1h ago' },
  { id: 'r5', name: 'Access review reminder', client: 'Aurora Financial', status: 'failed', last: '3h ago' },
];
