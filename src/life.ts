const groups = [
  {
    title: 'Financial & Asset Management',
    modules: [
      ['Personal Finance', 'Track income, expenses, accounts, budgets, savings, loans and cash flow. Record remittances and transactions in multiple currencies.'],
      ['Wealth & Retirement', 'Review investments, pensions and net worth alongside emergency funds and retirement goals.'],
      ['Property & Land', 'Keep ownership records for local and international properties, rental agreements, rental income, valuations and maintenance history.'],
      ['Assets & Inventory', 'Catalogue valuables, electronics and household belongings with receipts, purchase history and warranties.'],
      ['Vehicle Management', 'Track registration, inspections, insurance, fuel, service visits and maintenance.'],
      ['Insurance Management', 'Review life, health, vehicle and property coverage. Track premiums, claims and renewals.'],
      ['Bills & Utilities', 'Plan for recurring electricity, water, internet and mobile bills and see when payments are due.'],
      ['Digital Subscriptions', 'Compare annual costs for online services and memberships and set renewal reminders.'],
    ],
  },
  {
    title: 'Family & Lifestyle Management',
    modules: [
      ['Family & Relationships', 'Build an interactive family tree across generations. Keep contact details for extended relatives and remember birthdays and anniversaries.'],
      ['Family Gallery & Memories', 'Organize private photos, videos, albums and biographies on a family timeline to preserve your digital heritage.'],
      ['Children & Education', 'Keep education records, homework, exam dates, report cards and achievements together. Plan for school fees and education savings.'],
      ['Health & Wellness', 'Organize medical records, appointments, medications and health information alongside fitness and nutrition goals.'],
      ['Travel & Vacation', 'Plan annual leave, itineraries, budgets, bookings and packing lists. Keep passports, visas and travel history together.'],
      ['Online Shopping', 'Track orders and deliveries, save receipts and follow up on returns and refunds.'],
      ['Household Management', 'Share grocery and shopping lists, check household inventory and divide tasks and responsibilities.'],
      ['Home Maintenance', 'Schedule cleaning, repairs and appliance servicing and keep records of service providers.'],
      ['Social & Community', 'Keep track of friends, invitations, cultural events, religious occasions and charitable contributions.'],
    ],
  },
  {
    title: 'Personal Growth & Life Administration',
    modules: [
      ['Career Management', 'Keep employment contracts, salary history, certifications and achievements alongside career goals.'],
      ['Personal Development', 'Plan what to learn next, track skills and record progress toward personal goals and ambitions.'],
      ['Time & Routine Management', 'Plan daily routines, track habits and review how much time recurring activities take.'],
      ['Personal Journal', 'Keep private reflections, ideas, experiences and important decisions in one place.'],
      ['Legal & Government Affairs', 'Track passports, national IDs, permits, residency, immigration and relocation paperwork, tax deadlines and legal obligations.'],
      ['Digital Documents', 'Upload and categorize documents and images. Keep versions, quick notes, issue dates, expiry dates and renewals together.'],
      ['Emergency Management', 'Prepare emergency contacts, essential medical information and instructions for family members.'],
      ['Estate & Legacy Management', 'Organize wills, beneficiaries and inheritance records so your family knows how to continue managing important affairs.'],
    ],
  },
]

export function lifeModules() {
  return `<section class="wrap life-modules" aria-labelledby="life-vision">
    <small>25 modules &middot; Coming soon</small>
    <h2 id="life-vision">One Life. One Platform. Everything Organized.</h2>
    <p>Five pillars connect your plans and records. A family trip, for example, brings together time off, a budget, health information, relatives and the car you’ll take.</p>
    <ul aria-label="Five pillars">${['Time','Money','Health','Relationships','Assets'].map(name=>`<li>${name}</li>`).join('')}</ul>
    <div class="life-groups">${groups.map(group=>`<section>
      <h3>${group.title}</h3>
      ${group.modules.map(([name,copy],i)=>`<details${i===0?' open':''}><summary>${name}</summary><p>${copy}</p></details>`).join('')}
    </section>`).join('')}</div>
  </section>`
}
