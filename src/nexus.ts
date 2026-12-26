const modules = [
  ['Universal Connectivity', ['Serial console', 'COM detection', 'SSH', 'Supported network management APIs']],
  ['Device Intelligence', ['Automatic device recognition', 'Vendor identification', 'Firmware detection']],
  ['Configuration Management', ['Configuration planning', 'Editing', 'Templates', 'Change comparison']],
  ['AI Engineering Assistant', ['Natural-language instructions', 'Contextual assistance', 'Configuration proposals']],
  ['Configuration Validation', ['Syntax validation', 'Compatibility checks', 'Dry-run', 'Risk assessment']],
  ['Backup & Recovery', ['Configuration snapshots', 'Rollback', 'Supported device recovery']],
  ['Engineering Toolkit', ['Ping', 'Traceroute', 'DNS lookup', 'Subnet calculation', 'Diagnostics']],
  ['Device History', ['Configuration history', 'Engineering records', 'Audit logs']],
  ['Engineering Workspace', ['Connected-device workspace', 'Visible device and session status', 'Context-sensitive actions', 'Command palette']],
] as const

export function nexusModules() {
  return `<section class="wrap nexus-modules" id="nexus-modules" aria-labelledby="nexus-modules-title">
    <small>Coming soon</small>
    <h2 id="nexus-modules-title">Powerful tools, thoughtfully arranged.</h2>
    <p>A calm engineering workspace for connecting to devices, reviewing changes and keeping the right information close at hand.</p>
    <div class="nexus-module-grid">${modules.map(([name, features])=>`
      <details><summary>${name.replaceAll('&', '&amp;')}</summary>
        <ul>${features.map(feature=>`<li>${feature}</li>`).join('')}</ul>
      </details>`).join('')}</div>
    <p class="nexus-note">These capabilities are coming soon. Device, vendor and firmware support require testing; engineers remain responsible for reviewing and approving changes.</p>
  </section>`
}
