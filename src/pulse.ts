const modules = [
  ['Network Discovery & Inventory', ['Authorized network discovery', 'Manual device registration', 'CSV device import', 'Device identification', 'Device grouping and categorization', 'Model and firmware identification', 'Site-level inventory', 'Customer-level segregation']],
  ['Availability Monitoring', ['ICMP monitoring', 'TCP reachability checks', 'Device availability status', 'Response time monitoring', 'Packet loss monitoring', 'Device uptime and downtime', 'Network health dashboard', 'Recovery detection', 'Historical availability']],
  ['Device & Protocol Monitoring', ['SNMPv3 monitoring', 'Multi-vendor device profiles', 'Router and switch monitoring', 'Firewall monitoring', 'Interface counters', 'CPU, memory and temperature metrics', 'HTTP and DNS checks']],
  ['Performance Analytics & Trends', ['Interface utilization', 'Errors and drops', 'Historical samples and chart ranges', 'Baselines and rollups', 'Counter reset and missing-sample handling']],
  ['Topology & Site Mapping', ['Manual topology', 'Qualified LLDP/CDP data', 'Parent-child views', 'Editable site maps', 'Distinction between confirmed and inferred links']],
  ['Alerts & Incident Management', ['Rule templates and severity', 'Alert deduplication', 'Acknowledgement and assignment', 'Escalation', 'Maintenance suppression', 'Auditable incident transitions']],
  ['Notifications & Collaboration', ['Email and webhook notifications', 'Delivery tests and retry history', 'Incident notes and handovers', 'Team assignments', 'Scoped access']],
  ['Recovery Verification & Reporting', ['Recovery evidence and history', 'Outage duration', 'Site availability reports', 'Recurring incident reports', 'CSV and PDF export', 'Missing-data and maintenance reporting']],
  ['NOC & Distributed Collectors', ['Tenant and site hierarchy', 'Remote collector management', 'Offline data buffering', 'Centralized dashboards', 'Scoped access controls']],
  ['Intelligence & Integrations', ['Advisory anomaly patterns', 'Forecasting and incident summaries', 'Optional Nexus, Core and Flow handoffs', 'Permission-scoped APIs', 'Human review of recommendations']],
  ['Security & Administration', ['User identity and policies', 'Credential management', 'Retention and export settings', 'Audit history', 'Operational health', 'Backup and recovery']],
] as const

const escape = (value:string)=>value.replaceAll('&','&amp;')

export function pulseModules() {
  return `<section class="wrap pulse-modules" id="pulse-modules" aria-labelledby="pulse-modules-title">
    <small>Coming soon</small>
    <h2 id="pulse-modules-title">From network health to verified recovery.</h2>
    <p>Designed for network engineers, IT operations teams, NOCs, ISPs and managed service providers.</p>
    <ol class="pulse-workflow" aria-label="Operational workflow"><li>Monitor</li><li>Detect</li><li>Investigate</li><li>Verify Recovery</li></ol>
    <div class="pulse-module-grid">${modules.map(([name,features],i)=>`
      <details><summary><span class="pulse-title"><span class="pulse-number">${String(i+1).padStart(2,'0')}</span>${escape(name)}</span></summary>
        <ul>${features.map(feature=>`<li>${escape(feature)}</li>`).join('')}</ul>
      </details>`).join('')}</div>
    <p class="pulse-note">These capabilities are coming soon, with distributed monitoring, intelligence and integrations proposed for later releases. Device and protocol support require testing. Pulse is intended for authorized, read-only monitoring; configuration changes remain a separate workflow.</p>
  </section>`
}
