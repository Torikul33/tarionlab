import {areas,routes} from './portfolio.ts'
import {synapseModules,synapseNoteTaker,synapseVoiceAnimation} from './synapse.ts'
import {lifeModules} from './life.ts'
import {nexusModules} from './nexus.ts'
import {pulseModules} from './pulse.ts'
import {flowModules} from './flow.ts'
import {auraModules} from './aura.ts'
import {more} from './details.ts'
import {walkthrough} from './walkthrough.ts'
type Link=(s:string)=>string
const themes=[
['Track every order from quote to delivery.','Connect sales, purchasing and invoicing so your team can see what shipped and what is still due.','Which orders need a call today?','Look for a promised date that has passed without a delivery record. Give each exception an owner and a time for the next customer update.'],
['From Voice to Action.','Dictate emails, notes and reports in your Windows apps. Voice is the first step toward connecting information, applications and everyday workflows.','Does the draft say what you meant?','Check names, dates and technical terms before you send. Add frequently used terms to your custom dictionary.'],
['Less to remember. More to live.','TariON Life is designed to help individuals and families securely manage time, money, health, relationships and assets in one place.','What will need our attention next month?','Review dates alongside expected expenses. Separate tasks you can finish today from those that need an appointment or another person.'],
['Powerful Engineering. Peaceful Experience.','Coming soon: TariON Nexus, an intelligent, multi-vendor network engineering platform for device connectivity, configuration, diagnostics and secure technical collaboration. Calm Engineering keeps powerful tools in a peaceful, minimalist workspace.','Could another engineer reverse this change?','Ask a colleague to identify the device, the affected users and the recovery steps from the change record alone.'],
['Know the Network. Restore with Confidence.','Coming soon: TariON Pulse, an intelligent network monitoring platform for engineers, IT operations teams, NOCs, ISPs and managed service providers. Monitor network health, detect incidents, investigate the evidence and verify recovery.','Is the service working for people again?','A green status light is one signal. Pair it with a successful connection from an affected user before closing the incident.'],
['Just ask. Create. Connect.','Coming soon: TariON Flow, a secure, lightweight and intelligent email management platform for account preparation, organization, provider management and communication productivity.','Could the recipient act on this message?','Read only the opening two lines. Make sure the request, reference and relevant date are clear before checking attachments.'],
['Exceptional experiences. Effortless operations.','Coming soon: TariON Aura, a bilingual spa and wellness management platform for coordinating guests, therapists, rooms and daily operations.','Can we honor the time we offered?','Check that every required resource is available for the entire treatment, including preparation time. Keep the booking provisional until the team confirms.']]
const practice=[
['A clearer customer update','We received 16 of the 24 devices. I’m checking the remaining eight with our supplier and will update you by 3 PM tomorrow.','Account manager','Compare item codes and quantities against the approved revision.','Record the supplier’s latest confirmed date for each outstanding line.','Separate received, delivered and accepted quantities.','Match signed records to the relevant order lines.','Name the person who will check payment and set the next review date.'],
['A useful service update','We traced the interruption to the branch switch. The access points are responding again. We’re checking a user connection before closing the incident.','Service desk lead','Record the first report, site and service affected.','Compare failure times and identify shared equipment.','Confirm who can approve a change and when to restore the previous settings.','Test from a device that experienced the issue.','Record what restored service and who confirmed it.'],
['An alternative the guest can choose','We can welcome you both at 4:30 PM for a full hour together. Would you prefer that time or a place on the 4 PM waitlist?','Reception lead','Include room preparation and turnaround in the time reserved.','Check room capacity and any shared equipment.','Confirm each therapist can cover the full appointment.','Confirm the time, treatment and preferred contact method with the guest.','Give the guest a clear arrival time and tell the next shift what was agreed.'],
['A plan everyone can follow','We have the school dates. I’ll check the renewal appointment on Sunday. Let’s review the budget together before we book.','Trip organizer','Compare the school calendar with work and travel dates.','Check the relevant travel documents against the official destination guidance.','Choose a reminder early enough to act on it.','Include booking deposits, transport and remaining payments.','Record who will pay and when the booking expires.']]
function art(i:number){
 const shape=[
'M0 -147 162 -59 0 29 -162 -59Z','M-195 0 C-125 -205 120 205 195 0 C120 -205 -125 205 -195 0Z','M0 145 C-310 -70 -105 -213 0 -82 C105 -213 310 -70 0 145Z','M0 -166 166 0 0 166 -166 0Z','M-240 0 H-123 L-75 -65 -31 110 22 -162 75 52 115 0 H240','M-199 -108 0 35 199 -108 0 154Z','M0 140 Q-175 -6 0 -174 Q175 -6 0 140Z'][i]
 const paths=Array.from({length:42},(_,j)=>{
 const t=j/41,transform=[`translate(0 ${t*145-15})`,`rotate(${t*100-50})`,`scale(${.35+t*.74}) rotate(${22*t-11})`,`rotate(${t*85}) scale(${1.2-t*.68})`,`translate(0 ${t*80-40}) scale(1 ${1.04-t*.54})`,`translate(0 ${t*102-51}) scale(${1-t*.37})`,`rotate(${t*180})`][i]
 return `<path transform="${transform}" d="${shape}" opacity="${.44+.54*t}"/>`
 }).join('')
 return `<svg class="sculpt" viewBox="-270 -235 540 470" aria-hidden="true"><defs><linearGradient id="silk" x2="1" y2=".7"><stop stop-color="#fff"/><stop offset=".32" stop-color="#72edff"/><stop offset=".66" stop-color="var(--tint)"/><stop offset="1" stop-color="#efffff"/></linearGradient></defs><g fill="none" stroke="#91dfff" opacity=".18">${[122,169,210].map(r=>'<circle r="'+r+'"/>').join('')}</g><g stroke="url(#silk)" fill="none" stroke-width="1.65" stroke-linejoin="round">${paths}</g></svg>`
}
export function cover(i:number,label:string,title:string,copy:string,action:string,href:string,visual=art(i)){
 const tint=['#519aff','#be97ff','#4bedd1','#29cee7','#ffb94c','#80aaff','#ffa3d0'][i]
 return `<section class="vista" style="--tint:${tint}"><div class="wrap"><div><small>${label}</small><h1>${title}</h1><p>${copy}</p><a class="btn" href="${href}">${action} ↓</a></div>${visual}</div></section>`
}
function invite(link:Link,name=''){
 return `<section class="wrap closing"><div><h2>Have a question about TariON?</h2><p>Draft a question about a product or describe what you’d like it to do.</p></div><a class="btn" href="${link('contact')+(name?'?product='+name:'')}">Draft an enquiry →</a></section>`
}
export function chapter(path:string,products:string[][],link:Link,cards:string,existing:string){
 const i=products.findIndex(p=>path==='products/'+p[0].toLowerCase()),p=products[i]
 if(p){
 const visual = path === 'products/core'
   ? '<picture class="sculpt" style="display:grid;align-items:center;aspect-ratio:540/470"><source type="image/svg+xml" srcset="ecosystem/master-dark.svg"><img src="ecosystem/master-dark.png" style="width:100%;height:auto" alt="TariON Core"></picture>'
   : path === 'products/synapse'
     ? '<picture class="sculpt synapse-master"><source type="image/svg+xml" srcset="../../brand/Synapse_Logo_Dark.svg"><img src="../../brand/Synapse_Logo_Dark_4K_Transparent.png" alt="TariON Synapse"></picture>'
   : path === 'products/life'
     ? '<picture class="sculpt life-master"><source type="image/svg+xml" srcset="../../brand/Life_Logo_Dark.svg"><img src="../../brand/Life_Logo_Dark_4K_Transparent.png" alt="TariON Life"></picture>'
   : path === 'products/nexus'
     ? '<picture class="nexus-master"><source type="image/svg+xml" srcset="../../brand/Nexus_V2_Logo_Dark.svg"><img src="../../brand/Nexus_V2_Logo_Dark_4K_Transparent.png" width="3840" height="759" alt="TariON Nexus"></picture>'
   : path === 'products/pulse'
     ? '<picture class="pulse-master"><source type="image/svg+xml" srcset="../../brand/Pulse_Logo_Dark.svg"><img src="../../brand/Pulse_Logo_Dark_4K_Transparent.png" width="3840" height="793" alt="TariON Pulse"></picture>'
   : path === 'products/flow'
     ? '<picture class="flow-master"><source type="image/svg+xml" srcset="../../brand/Flow_Logo_Dark.svg"><img src="../../brand/Flow_Logo_Dark_4K_Transparent.png" alt="TariON Flow"></picture>'
   : path === 'products/aura'
     ? '<picture class="aura-master"><source type="image/svg+xml" srcset="../../brand/Aura_Logo_Light.svg"><img src="../../brand/Aura_Logo_Light_Transparent.png" alt="TariON Aura"></picture>'
     : art(i)
 const n=p[0],t=themes[i],a=areas.find(v=>v[4].some(k=>k===i))!
 const hero=`<div class="product-page${n==='Flow'?' flow-product':''}" style="--tone:#${p[2]}">`+cover(i,'TariON '+n+' · '+p[1]+' · Concept',t[0],t[1],n==='Synapse'||n==='Nexus'||n==='Pulse'||n==='Flow'||n==='Aura'?'Explore modules':'See how it works',n==='Synapse'?'#intelligence':n==='Nexus'?'#nexus-modules':n==='Pulse'?'#pulse-modules':n==='Flow'?'#flow-modules':n==='Aura'?'#aura-modules':'#workflow',visual)
 if(n==='Core')return hero+walkthrough(n)+
   `<div id="business-modules" style="scroll-margin-top:80px"><!--core:catalog--></div>
   <section class="wrap closing"><a href="${link('products')}">All products</a><a class="btn" href="${link('contact')}?product=Core">Contact us</a></section></div>`
 return hero+(n==='Synapse'?synapseVoiceAnimation():'')+
 (n==='Life'?lifeModules():n==='Synapse'?synapseModules()+synapseNoteTaker():n==='Nexus'?nexusModules():n==='Pulse'?pulseModules():n==='Flow'?flowModules():n==='Aura'?auraModules():'')+
 walkthrough(n)+
 `<section class="focus"><div class="wrap pair"><h2>${t[2]}</h2><div><p>${t[3]}</p><a href="${link('solutions/'+a[0])}">See the ${a[1].toLowerCase()} example →</a></div></div></section>`+more(n,link)+invite(link,n)+'</div>'
 }
 if(path==='products')return '<div class="products-landing">'+cover(1,'Our products','Meet the TariON family.','Explore seven product concepts for running a business, managing a network and organising family life.','Explore products','#collection')+`<section class="wrap collection" id="collection"><h2>Browse by interest</h2><div class="filters">${['All products',...areas.map(a=>a[1])].map((v,j)=>`<button aria-pressed="${!j}" data-list="${j?areas[j-1][4].join(','):'0,1,2,3,4,5,6'}">${v}</button>`).join('')}</div><div class="grid">${cards}</div></section><script>const filters=document.querySelectorAll('.filters button');filters.forEach(b=>b.onclick=()=>{filters.forEach(v=>v.setAttribute('aria-pressed',String(v===b)));document.querySelectorAll('.collection .card').forEach((el,i)=>el.hidden=!b.dataset.list.split(',').includes(String(i)))})</script>`+invite(link)+'</div>'
 const guide=path.startsWith('resources'),j=areas.findIndex(v=>path.endsWith('/'+v[0])),a=areas[j]
 if(existing&&a){
 const e=practice[j],idx=guide?[5,3,6,2][j]:[0,4,6,2][j]
 let section=existing.slice(existing.indexOf(guide?'<div class="check">':'<div class="grid">'))
 if(guide){let k=3;section=section.replaceAll('</label>',()=>'<div class="hint">'+e[k++]+'</div></label>').replace('<button class="btn" id="reset">','<button class="btn" id="printGuide">Print guide</button> <button class="btn" id="reset">').replace('Selections last until you reload this page.','Print or save a PDF before leaving. This guide does not store your progress.')}
 return cover(idx,a[1]+(guide?' · Field guide':' · Example workflow'),routes[path],guide?'Five checks for the '+e[2].toLowerCase()+'. Use them during a handover and keep a copy of the decisions you’ve confirmed.':a[5],guide?'Start the checklist':'Follow the example','#steps')+
 `<section class="wrap zone" id="steps"><a href="${link(guide?'resources':'solutions')}">← All ${guide?'guides':'solutions'}</a><h2>${guide?'What to confirm':'Three decisions that matter'}</h2>`+section+
 `<section class="focus"><div class="wrap pair"><div><small>Example wording</small><h2>${e[0]}</h2></div><blockquote>“${e[1]}”</blockquote></div></section>`+invite(link,products[a[4][0]][0])
 }
 if(existing)return cover(guide?5:3,guide?'Resource library':'Solutions',guide?'Get ready with a checklist.':'Explore proposed workflows.',guide?'Pick a guide, check off each step and print a copy to share.':'Explore how TariON product concepts could support business operations, networks, wellness and personal planning.',guide?'Choose a guide':'Choose a scenario','#browse')+'<section class="wrap zone" id="browse"><h2>'+(guide?'Interactive field guides':'Example workflows')+'</h2>'+existing.slice(existing.indexOf('<div class="quartet">'))+invite(link)
 return ''
}
