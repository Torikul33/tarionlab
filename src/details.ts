export const details:Record<string,string[]> = {
Core:[
'Sales, procurement, operations and finance teams',
'Sales pipeline|Keep customer contacts, requirements and next actions with each opportunity. Flag quotes that need a follow-up before they expire.',
'Quoting and purchasing|Build itemized quotations with quantities, tax and lead times. Link the customer order to supplier requests and expected deliveries.',
'Delivery and collections|Track delivery notes, invoices and outstanding payments against the same job. Compare project costs with quoted revenue.',
'An office network upgrade|A client accepts a quote for 24 access points. Procurement orders the equipment and records a split shipment. Operations sees which units are still missing, while finance can check the signed delivery record before invoicing.',
'Can each department see a different view?|The plan includes role-based dashboards. A buyer could see supplier lead times while finance reviews costs and receivables. Exact permissions still need testing.',
'Will Core support Saudi e-invoicing?|ZATCA integration is a development goal. Compliance and production readiness have yet to be verified.','Flow'],
Synapse:[
'People who write emails, reports and notes throughout the day',
'Dictation|Use a shortcut to start speaking without leaving your Windows app.',
'Writing style|Choose professional wording for a client email or a casual tone for a quick note.',
'Custom vocabulary|Add names and specialist terms you use often.',
'A field report|After a site visit, an engineer dictates observations into a report and checks the equipment names before sharing it.',
'Which platform comes first?|The first release is intended for Windows desktop. Availability and release dates are unconfirmed.',
'Will Synapse send my email?|In this example, Synapse prepares the text. You review it and decide when to send.','Flow'],
Life:[
'Individuals and families managing household schedules, records and budgets',
'Renewals and reminders|Track subscriptions, insurance and document expiry dates. Choose how early to receive a reminder for each item.',
'Household finances|Group income and expenses across accounts, review monthly cash flow and plan contributions toward a savings goal.',
'Family planning|Keep school dates, travel plans and vehicle records together. Connect a task to the family member or document it concerns.',
'Getting ready for a family trip|A parent compares school holidays with a planned departure, checks passport expiry dates and budgets for the trip. A reminder prompts an early renewal before tickets are booked.',
'Does Life connect to my bank?|The concept covers tracking multiple accounts. Direct bank connections are unconfirmed.',
'Can I upload family documents here?|This website only illustrates the product. It does not accept personal documents. Storage and sharing controls need verification before release.','Synapse'],
Nexus:[
'Network engineers and authorized IT administrators',
'Connection setup|Select a device profile and an authorized connection method such as a serial console or SSH. Review the target before making changes.',
'Configuration review|Compare current and proposed settings side by side. Highlight changes that could interrupt access or affect connected users.',
'Recovery planning|Prepare a backup and review device-specific recovery steps. Record the outcome and time of each approved change.',
'Preparing a guest network|An engineer selects a branch switch, checks the intended guest VLAN and reviews the affected ports. Before scheduling the change, the engineer confirms how to restore the previous settings.',
'Which vendors are being considered?|Cisco, Juniper, HPE, Sophos and Fortinet are candidates. Compatibility depends on model and firmware testing.',
'How does Nexus differ from Pulse?|Nexus focuses on preparing and reviewing changes. Pulse focuses on observing service health before and after a change.','Pulse'],
Pulse:[
'IT operations teams, network support staff and service desk managers',
'Site overview|Group devices by location and distinguish an isolated device issue from a wider site interruption.',
'Alert investigation|Review when a check first failed, which equipment is affected and what changed during the incident.',
'Recovery history|Compare follow-up checks with the initial failure and retain a timeline for the service report.',
'A branch loses wireless coverage|Support sees a switch alert alongside several unreachable access points. The engineer checks their shared connection first, then confirms that each access point responds again before closing the ticket.',
'Which alerts will be available?|Availability and recovery alerts are proposed. Delivery channels and polling intervals are still under review.',
'Can Pulse change device settings?|This concept focuses on monitoring. Configuration review belongs to Nexus. No automatic handoff is assumed.','Nexus'],
Flow:[
'Sales teams, account managers and professionals handling frequent correspondence',
'Business drafts|Start with a quotation, purchase order or invoice reference. Build a clear subject line that helps recipients find the conversation later.',
'Message review|Refine the tone, place the requested action near the beginning and check important dates against the original notes.',
'Recipient checks|Review To, CC and BCC fields and confirm that the right attachment is included before sending.',
'Following up on a quotation|An account manager selects a quotation number and project name, drafts a short follow-up and checks the offer expiry date. The final review catches a missing attachment before the message leaves the team.',
'Which mail providers will work?|Provider support and mailbox permissions are still being evaluated. This preview has no mailbox connection.',
'How is Flow different from Synapse?|Flow will focus on email accounts, provider management and productivity. Synapse focuses on voice and broader everyday workflows. Both are coming soon.','Synapse'],
Aura:[
'Hotel spas, wellness centers, concierges and reception teams',
'Guest booking|Let residents and day guests explore treatments and request a time. Plan confirmations and reminders in English and Arabic.',
'Resource scheduling|Check a suitable room, qualified therapist and required equipment together before confirming a slot. Account for couples treatments and walk-ins.',
'Reception calendar|Show daily and weekly appointments, waitlists and guest progress from arrival through treatment and checkout.',
'A couples treatment at 4 PM|Reception checks for a suitable room and two available therapists. If only one therapist is free, the desk can propose another slot or add the guests to the waitlist before confirming.',
'Will guests receive reminders?|Email, SMS and WhatsApp are proposed channels. Availability depends on provider setup and testing.',
'Can treatments be charged to a hotel room?|MICROS Simphony integration is a future option. Posting charges requires a verified hotel integration and reconciliation tests.','Core']
}
export function more(name:string,link:(s:string)=>string){
 const data=details[name],next=data[7]
 const [title,story]=data[4].split('|')
 return `<section class="features"><div class="wrap"><small>Coming soon</small><h2>What ${name} could help you do</h2><p>Designed for ${data[0].replace(/^[A-Z](?=[a-z])/,letter=>letter.toLowerCase())}.</p><div class="grid">${data.slice(1,4).map((v,i)=>{const [h,t]=v.split('|');return '<div><span>0'+(i+1)+'</span><h3>'+h+'</h3><p>'+t+'</p></div>'}).join('')}</div></div></section>
 <section class="wrap answers"><div><small>Example workflow</small><h2>${title}</h2><p>${story}</p></div><div><h2>Common questions</h2>${data.slice(5,7).map(v=>{const [h,t]=v.split('|');return '<details><summary>'+h+'</summary><p>'+t+'</p></details>'}).join('')}<details><summary>Can I try TariON ${name}?</summary><p>This is a concept preview. Trial access, release dates and pricing are unconfirmed.</p></details></div></section>
 <section class="wrap closing"><a href="${link('products')}">← All products</a><a class="btn" href="${link('products/'+next.toLowerCase())}">Explore TariON ${next} →</a></section>`
}
