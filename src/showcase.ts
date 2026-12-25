import {details} from './details.ts'
const demo=[
 ['Sales pipeline','Quote #1042','Office network upgrade','Opportunity recorded','Quotation prepared','Awaiting customer order'],
 ['Meeting notes','3 actions','Project kickoff','Confirm the delivery date','Share the revised scope','Book a technical review'],
 ['Family calendar','April 21','Upcoming renewals','Car insurance · Apr 21','Internet plan · Apr 24','School registration · May 2'],
 ['Change review','Switch 04','Office network','Current profile · Guest','Proposed profile · Staff','Recovery profile · Saved'],
 ['Site overview','23 of 24','Devices online','Gateway · Online','Access points · 18 online','Switch 04 · Check link'],
 ['Draft review','Re: Proposal','Client follow-up','Subject line added','Delivery date confirmed','Review recipients'],
 ['Spa calendar','10:30 AM','Guest appointment','Treatment room 02','Therapist available','60 min · Guest expected']]
export function preview(i:number,p:string[]){
const [label,value,detail,...rows]=demo[i]
return `<div class="screen" style="--tone:#${p[2]}"><div class="panel"><div class="row"><strong>${label}</strong><span class="dots">● ● ●</span></div><div class="metric"><div><strong>${value}</strong><div>${detail}</div></div><div class="bars" aria-hidden="true">${[25,42,33,55,46,70,58,89,74,100].map((v,j)=>'<i style="height:'+v+'%;animation-delay:'+j*35+'ms"></i>').join('')}</div></div>${rows.map((r,j)=>'<div class="item"><i></i>'+r+'</div>').join('')}</div><div class="caption">Concept preview · Sample data</div></div>`
}
export const sideTrails = ['left','right'].map(side=>`
 <svg aria-hidden="true" class="trails trails-${side}" viewBox="0 0 500 600" preserveAspectRatio="none">
 <g fill="none" stroke="currentColor">
 ${Array.from({length:28},(_,i)=>`<path style="--lag:${-i*.14}s" vector-effect="non-scaling-stroke" opacity="${.12+.24*Math.sin(i*Math.PI/28)}" d="M-10 ${90+i*10} C160 ${80+i*17} 210 ${620-i*15} 510 ${340+i*6}"/>`).join('')}
 </g></svg>`).join('')

export function showcase(products:string[][],urls:string[],icon:(p:string[])=>string,afterPreview:string){
return `<section class="wrap showcase" id="products" style="--light:#${products[0][2]}">${sideTrails}<div class="row"><h2>Explore our product concepts</h2><a href="./products/index.html">View all products →</a></div>
<div class="switch" role="group" aria-label="Choose a product">${products.map((p,i)=>`<button style="--tone:#${p[2]}" aria-pressed="${!i}" aria-controls="demo${i}">${icon(p)}${p[0]}</button>`).join('')}</div>
${products.map((p,i)=>`<article style="--tone:#${p[2]}" id="demo${i}" ${i?'hidden':''}><div><small>${p[1]}</small><h2>TariON ${p[0]}</h2><p>${p[4]}</p><ul class="topics">${details[p[0]].slice(1,4).map(v=>"<li>"+v.split("|")[0]+"</li>").join("")}</ul><a href="${urls[i]}" class="btn">View ${p[0]} details →</a></div>${preview(i,p)}</article>`).join('')}</section>
${afterPreview}
<section class="story"><div class="wrap"><small>Inside the lab</small><h2>From a network alert to a recovery plan</h2><p>The office Wi-Fi goes down. See how an engineer could use Pulse and Nexus to get everyone back online.</p><div class="grid">${[['01','Locate the fault','Use Pulse to identify the affected switch and when it stopped responding.'],['02','Review the change','Open Nexus to compare the planned configuration with the last known settings.'],['03','Check recovery','Return to Pulse to verify that the switch and its connected devices are back online.']].map(r=>'<div><span>'+r[0]+'</span><h3>'+r[1]+'</h3><p>'+r[2]+'</p></div>').join('')}</div></div></section>
<section class="wrap closing"><h2>Have a question about a product?</h2><a class="btn" href="./contact/index.html">Draft an enquiry →</a></section>`
}
