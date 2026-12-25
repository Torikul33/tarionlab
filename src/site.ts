import {metadata} from './seo.ts'
import {areas} from './portfolio.ts'
import {chapter,cover} from './stories.ts'
import {execFileSync} from 'node:child_process'
import {about} from './about.ts'
import {portfolio,routes} from './portfolio.ts'
import {details,more} from './details.ts'
import {preview,showcase} from './showcase.ts'
const script=readFileSync('src/motion.js','utf8')
import {readFileSync} from 'node:fs'
const navjs=readFileSync('src/nav.js','utf8')+';\n'+readFileSync('src/finder.js','utf8')
const css=readFileSync('src/style.css','utf8')+readFileSync('src/enterprise.css','utf8')+readFileSync('src/stories.css','utf8')+readFileSync('src/spectrum.css','utf8')+readFileSync('src/finder.css','utf8')
const products=[
['Core','Enterprise ERP','2563EB','Connect sales, orders and finance.','Carry a customer request from the first conversation to the final invoice.','Record an opportunity|Prepare a quotation|Follow the order through invoicing','M12 2 2 7l10 5 10-5z M2 12l10 5 10-5 M2 17l10 5 10-5'],
['Synapse','AI meeting assistant','8B5CF6','Turn meeting notes into clear next steps.','Review decisions, open questions and assigned tasks from your meeting notes.','Select meeting notes|Review the key decisions|Choose follow-up actions','M12 2Q12 12 2 12Q12 12 12 22Q12 12 22 12Q12 12 12 2 M19 2v5m-2.5-2.5h5'],
['Life','Personal organization','14B8A6','Keep family plans and renewals together.','Set a reminder for a family renewal and mark it complete when the paperwork is done.','Add a renewal date|Choose a reminder|Record the renewal','M12 21C-10 7 8-2 12 7C16-2 34 7 12 21Z'],
['Nexus','Network configuration','0891B2','Review device changes before applying them.','Give network engineers a clear view of a proposed change.','Choose a device|Compare the configuration|Review recovery steps','M9 2h6v6H9z M12 8v5H5v3m7-3h7v3M2 16h6v6H2zM16 16h6v6h-6z'],
['Pulse','Network monitoring','F59E0B','Spot service interruptions and track recovery.','Follow a network issue from the first alert to restored service.','Check availability|Investigate an alert|Confirm recovery','M1 12h6l3-9 4 18 3-9h6'],
['Flow','Business email','3B82F6','Compose and review business email.','Draft a client email and check the details, attachments and recipients before sending.','Draft a reply|Refine the wording|Check recipients','M2 5h20v14H2z M2 5l10 8L22 5'],
['Aura','Spa and wellness','D977A5','Coordinate guests, therapists and rooms.','Plan a spa visit around the people and spaces each treatment needs.','Check room availability|Reserve a therapist|Welcome the guest','M12 20Q2 20 2 9Q12 9 12 20Q22 20 22 9Q12 9 12 20 M7 10Q7 6 12 2Q17 6 17 10']]
const slug=(p:string[])=>'products/'+p[0].toLowerCase()
const icon=(p:string[])=>`<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#${p[2]}" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${p[6]}"/></svg>`
const arrow='<span aria-hidden="true">↗</span>'

export const pages:Record<string,string>={...routes,'':'Tools for work and life',products:'Products',about:'About TariON Lab',contact:'Contact',privacy:'Privacy',terms:'Terms',...Object.fromEntries(products.map(p=>[slug(p),'TariON '+p[0]+' | '+p[1]]))}
export function render(path:string){
 const root='../'.repeat(path?path.split('/').length:0)||'./'
 const link=(s:string)=>root+(s?s+'/':'')+'index.html'
 const hub=portfolio(products,link,icon,path)
 const brand=(full=false)=>`<img class="brand" src="${root}brand/TariON_Lab_${full?'full':'wordmark'}_light.svg" width="140" height="${full?95:85}" alt="TariON Lab">`
 const p=products.find(x=>slug(x)===path)
 const button=(s:string,t:string)=>`<a class="btn" href="${s}">${t} <span aria-hidden="true">→</span></a>`
 const cards=products.map(x=>`<a class="card" style="--accent:#${x[2]}" href="${link(slug(x))}">${icon(x)}${arrow}<h3>TariON ${x[0]}</h3><p>${x[3]}</p><ul class="topics">${details[x[0]].slice(1,4).map(v=>"<li>"+v.split("|")[0]+"</li>").join("")}</ul><strong>Learn more →</strong></a>`).join('')
 const area=areas.find(a=>path.endsWith('/'+a[0]))
 const specific:Record<string,string>={
 '':'Explore TariON Lab software concepts for business operations, AI meeting notes, network management, wellness bookings and personal productivity.',
 'products/core':'Explore TariON Core ERP modules for finance, sales, procurement, inventory, human capital and more. Compare planned editions and industry solutions.',
 'solutions':'See how TariON products could help teams handle partial deliveries, resolve network outages, schedule spa visits and plan family travel.',
 'resources':'Use interactive checklists for order handovers, network incidents, spa bookings and family trips. Print your completed guide.'
 }
 const desc=specific[path]||p?.[4]||(area?(path.startsWith('resources/')?area[9]+'. '+area[3]+' Complete and print five practical checks.':area[3]+' Follow the example and explore related TariON products.'):undefined)||({'':'Explore seven product concepts designed to help you follow up after a meeting, track an order or plan a family trip.',products:'Explore seven product concepts from TariON Lab.',about:'TariON Lab is an independent software and AI studio.',contact:'Prepare a product enquiry for TariON Lab.',privacy:'How the website preview handles information.',terms:'Terms for reviewing the website preview.'} as Record<string,string>)[path]
 const intro=(label:string,title:string,copy:string)=>`<small>${label}</small><h1>${title}</h1><p>${copy}</p>`
 let body=''
 if(!path)body=`<section class="hero"><div class="wrap split"><div>${intro('TariON Lab','Tools for<br>work and <em>life.</em>',desc)}
 <form id="task-finder" role="search"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l7 7"/></svg><input aria-label="What would you like to do?" placeholder="What would you like to do?" maxlength="180" autocomplete="off"><button aria-label="Find a solution">→</button></form>
 <span class="task-examples">Try <button>Track stock</button><button>Run payroll</button><button>Plan a trip</button></span>
 ${button('#products','Explore products')}<a class="studio" href="${link('solutions')}">See examples ↗</a></div><figure><canvas id="orbit" tabindex="0" aria-describedby="orbit-help" aria-label="Interwoven cyan, blue and violet ribbons"></canvas><figcaption id="orbit-help">Drag to rotate 360&deg; &middot; Double-click to reset</figcaption><button id="pause" aria-label="Pause animation">Ⅱ</button></figure></div></section>`
 if(!path){
 const example='<section class="focus"><div class="wrap pair"><h2>What can you tell a customer about a partial delivery?</h2><div><p>In this TariON Core example, 16 of 24 access points have arrived. See how sales and procurement could track the other eight and agree on the next update.</p><a href="'+link('products/core')+'#workflow">See the TariON Core walkthrough →</a></div></div></section>'
 body+=showcase(products,products.map(x=>link(slug(x))),icon,hub.home+example).replace('<section class="wrap closing">',hub.guides+'<section class="wrap closing">')
 } else if(path==='about')body=about(link,products)
 else if(hub.content||p||path==='products'){
   body=chapter(path,products,link,cards,hub.content)
   if(path==='products/core'){
     body=body.replace('<a class="btn" href="#workflow">See how it works ↓</a>',
       '<a class="btn" href="#workflow">See how it works ↓</a> <a href="#business-modules" style="display:inline-block;color:white;margin:16px 0 0 12px">Business modules &amp; features ↓</a>')
       .replace('<section class="wrap answers"', ()=>'<div id="business-modules" style="scroll-margin-top:80px"><!--core:start-->'+execFileSync(process.execPath,['snapshot.ts'],{cwd:'core',encoding:'utf8',maxBuffer:16000000})+'<!--core:end--></div><section class="wrap answers"')
   }
 }
 else {
 let extra:Record<string,string>={
 privacy:'<h2>Search and checklists</h2><p>Search runs in your browser. Checklists do not save your progress. If you print a guide, you decide where the copy goes.</p><h2>Enquiry drafts</h2><p>The TariON Lab contact page lets you copy an enquiry. It does not send your draft.</p><h2>Core demo requests and sales enquiries</h2><p>When you submit a TariON Core form, this site stores your name, email address, selected module, message, request type and submission time for sales review. An administrator can read your request in the protected inbox. Please leave out sensitive information.</p><h2>External requests</h2><p>This preview has no analytics or advertising cookies. The online font stylesheet requests fonts from Google. Your browser sends connection information when it loads those files.</p>',
 terms:'<h2>Examples and availability</h2><p>All dashboard figures and scenarios use illustrative data. They describe the intended experience and do not represent customer results.</p><h2>Before you plan a purchase</h2><p>Product workflows illustrate planned functionality. Availability, pricing and release dates have yet to be confirmed. This preview does not accept orders.</p>',
 contact:`<form><label>Product<select><option>General enquiry</option>${products.map(x=>'<option>TariON '+x[0]+'</option>').join('')}</select></label><label>Message<textarea required rows="4" placeholder="We currently… The hardest step is… We would like to…"></textarea></label><button class="btn">Copy enquiry</button><p role="status">Use an example without passwords, personal records or client details. This tool only copies text.</p></form><script>const f=document.querySelector('form'),s=f.querySelector('select'),t=f.querySelector('textarea'),q=new URLSearchParams(location.search).get('product');for(const o of s.options)if(o.text==='TariON '+q)o.selected=true;f.onsubmit=async e=>{e.preventDefault();try{await navigator.clipboard.writeText(s.value+'\\n'+t.value);f.lastElementChild.textContent='Enquiry copied. No message was sent.'}catch{t.select();f.lastElementChild.textContent='Copy the selected message manually.'}}</script>`}
 const notes:Record<string,string[]>={contact:['What would you like to do with TariON?','Choose a product and write your question. You can copy your draft to use elsewhere. This page won’t send it.','Prepare a draft'],privacy:['Know where your information goes.','See how this preview handles searches, checklists, enquiry drafts and submitted requests.','Review the details'],terms:['What you can expect today.','Explore the ideas behind our products and try the practical guides. Here is how to interpret what you see.','Read the preview terms']}
 const [headline,lead,cta]=notes[path]
 body=cover(path==='contact'?5:path==='privacy'?2:0,pages[path],headline,lead,cta,'#information')+'<section id="information" class="wrap inner"><h2>'+pages[path]+'</h2>'+extra[path]+'</section>'
 }
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><link rel="icon" type="image/png" sizes="32x32" href="${root}brand/favicon-32x32.png"><link rel="apple-touch-icon" href="${root}brand/apple-touch-icon.png"><meta name="viewport" content="width=device-width, initial-scale=1">${metadata(path?'/'+path+'/':'/', path?pages[path]+' | TariON Lab':'TariON Lab | Business software, AI and personal tools',desc)}<style>${css}${path==='about'?readFileSync('src/about.css','utf8'):''}</style><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400..800;1,400..800&display=swap" media="print" onload="this.media='all'"></head><body id="top"><div class="masthead"><header class="wrap"><a href="${link('')}">${brand()}</a>${hub.nav}<a class="contact" href="${link('contact')}">Contact ${arrow}</a></header></div><main>${body}</main><div class="site-base"><footer class="wrap"><a class="signature" href="${link('')}">${brand(true)}</a>${hub.footer}</footer></div><script>${navjs}</script>${path?"":"<script>"+script+"</script>"}</body></html>`
}
