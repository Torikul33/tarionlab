const modules = [
  ['Smart Account Management', ['AI-assisted account preparation', 'Personal and business profiles', 'Username intelligence', 'Guided email registration', 'Account directory', 'Account lifecycle management']],
  ['Email Provider Management', ['Gmail', 'Google Workspace', 'Outlook and Hotmail', 'Microsoft 365', 'Additional email provider support', 'Authorized business account provisioning']],
  ['Intelligent Assistant', ['Natural-language commands', 'Optional local AI', 'Voice commands', 'Smart search', 'Intelligent recommendations', 'Manual fallback']],
  ['Security and Privacy', ['Secure credential storage', 'Password generation', 'Multi-factor authentication', 'Windows Hello', 'Recovery management', 'Security health monitoring', 'Encrypted backup and recovery', 'Privacy control center']],
  ['Email Productivity', ['Unified inbox', 'Multi-account mailbox management', 'Intelligent email search', 'AI-assisted email drafting', 'Email summarization', 'Follow-up reminders', 'Communication templates']],
  ['Integrations and Ecosystem', ['Provider API framework', 'Optional TariON ID integration', 'Optional TariON Vault integration', 'Optional TariON Synapse integration', 'Future multi-device synchronization']],
] as const

export function flowModules() {
  return `<section class="wrap flow-modules" id="flow-modules" aria-labelledby="flow-modules-title">
    <small>Coming soon</small>
    <h2 id="flow-modules-title">Email management, thoughtfully connected.</h2>
    <p>All features are coming soon. Provider support and integrations depend on authorization and verification.</p>
    <div class="flow-module-grid">${modules.map(([name, features])=>`
      <details><summary>${name}</summary>
        <ul>${features.map(feature=>`<li>${feature}</li>`).join('')}</ul>
      </details>`).join('')}</div>
  </section>`
}
