const modules = [
  ['Guest Booking & Portal', ['Bilingual treatment catalog', 'Availability search', 'Booking requests and confirmation', 'Short reservation holds', 'Walk-in and pre-arrival guest journeys']],
  ['Reception & Concierge', ['Daily and weekly calendars', 'Guest lookup and quick booking', 'Waitlist management', 'Rescheduling and cancellations', 'Role-scoped guest access']],
  ['Resource Allocation', ['Room and equipment eligibility', 'Therapist skill matching', 'Preparation and turnaround buffers', 'Maintenance and cleaning blocks', 'Conflicting reservation checks']],
  ['Therapist Management', ['Shifts, breaks and leave', 'Skills and certification records', 'Approved guest preference handling', 'Utilization summaries', 'Commission reports and exports']],
  ['Guest CRM', ['Guest profiles and visit history', 'Language and contact preferences', 'Treatment preferences', 'Property-scoped staff access', 'Audited duplicate handling']],
  ['Digital Consultation', ['Bilingual intake questionnaires', 'Consent and digital signatures', 'Allergy and contraindication screening', 'Authorized staff review', 'Cleared tablet sessions between guests']],
  ['Service & Retail Catalog', ['Bilingual treatments and descriptions', 'Durations, add-ons and packages', 'Prices and retail items', 'Room, equipment and skill requirements', 'Approved billing-system item mapping']],
  ['Inventory (Optional)', ['Retail and back-bar stock', 'Treatment consumption records', 'Stock movements and adjustments', 'Low-stock alerts', 'Manager review of adjustments']],
  ['Checkout & Reconciliation', ['Pre-bill summaries', 'Manual billing-system handoff', 'Receipt reference tracking', 'Variance review', 'Daily reconciliation']],
  ['Reporting & Analytics', ['Room occupancy', 'Therapist utilization', 'Cancellation and no-show trends', 'Reconciliation reports', 'Commission and approved revenue summaries']],
  ['Guest Communications', ['Bilingual confirmations', 'Appointment reminders', 'Rescheduling and cancellation messages', 'Contact preferences and consent', 'Delivery status and retries']],
  ['Administration & Security', ['Property and operating settings', 'Role-based access', 'Audit history', 'Retention settings', 'Encrypted backup and recovery']],
] as const

const escape = (value:string)=>value.replaceAll('&','&amp;')

export function auraModules() {
  return `<section class="wrap aura-modules" id="aura-modules" aria-labelledby="aura-modules-title">
    <small>Coming soon</small>
    <h2 id="aura-modules-title">A calmer way to coordinate wellness.</h2>
    <p>Designed for spa and wellness teams to coordinate guests, therapists, rooms and daily operations.</p>
    <div class="aura-module-grid">${modules.map(([name,features])=>`
      <details><summary>${escape(name)}</summary>
        <ul>${features.map(feature=>`<li>${escape(feature)}</li>`).join('')}</ul>
      </details>`).join('')}</div>
    <p class="aura-note">All capabilities are coming soon. Inventory is optional; billing integrations, messaging providers and operational policies require approval and testing. Consultation screening supports authorized staff review and does not provide an automated diagnosis.</p>
  </section>`
}
