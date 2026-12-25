const journeys:Record<string,string[][]>={
 Core:[
  ['Review the order','Order 1042','24 access points','The customer accepted the quote. Check the quantity against the purchase order.'],
  ['Check deliveries','Partial delivery','16 of 24 received','The first shipment arrived on Tuesday. Eight units are still with the supplier.'],
  ['Update the customer','Next update','Tomorrow at 3 PM','The buyer will confirm the remaining shipment. Sales can share the quantity received and the next call time.']],
 Synapse:[
  ['Choose meeting notes','Project kickoff','3 discussion points','“Deliver on Friday. Mina will send the drawings. Can we visit the site next week?”'],
  ['Review the AI summary','Suggested summary','1 open question','Delivery is set for Friday. Mina will send the drawings. The site visit still needs a date.'],
  ['Check the action list','Draft for review','Send drawings','Mina owns this task. Leave the due date blank until she confirms it. Keep the site visit under open questions.']],
 Life:[
  ['Check the calendar','School holidays','10–17 April','The family plans to travel on 12 April. Check the dates against the school calendar.'],
  ['Review renewals','Family records','Passport expires 9 April','One passport expires before departure. Add a renewal appointment to the family plan.'],
  ['Plan a reminder','Shared calendar','15 January','Set a reminder to book the appointment. Keep the renewal open until the new passport arrives.']],
 Nexus:[
  ['Confirm the device','Branch office','Switch 04','Match the device record to the guest lounge and confirm which connection the proposed change affects.'],
  ['Compare settings','Proposed change','Staff → Guest','The lounge connection is listed under Staff. Confirm the room assignment with the site lead before approving the change.'],
  ['Review the recovery plan','Change review','Pending approval','Check that the previous settings are saved and a second engineer is available to verify service.']],
 Pulse:[
  ['Inspect the alert','Branch office · 09:12','Wi-Fi unavailable','Several access points stopped responding at the same time. Check whether they share a connection.'],
  ['Trace the interruption','Branch office · 09:16','Switch 04 offline','All affected access points connect to the same switch. The support team is checking its link.'],
  ['Verify recovery','Branch office · 09:31','Service restored','The switch and access points are responding again. A colleague in the branch confirms they can connect.']],
 Flow:[
  ['Choose a reference','Quotation 1042','Office upgrade','The quote expires on Friday. The customer needs to confirm the number of devices.'],
  ['Draft the request','Email preview','Confirm quantity','“Could you confirm whether you need all 24 devices by Thursday? I can then update the quote before it expires on Friday.”'],
  ['Review before sending','Final check','1 attachment','Check that the buyer is the intended recipient and that the attached quote is the latest version of 1042.']],
 Aura:[
  ['Review the request','Couples treatment','4 PM · 60 minutes','Two guests would like treatments together. Check the room and both therapists for the full hour.'],
  ['Compare availability','Treatment room 02','4:30 PM available','The room is free at 4 PM, but the second therapist finishes preparation at 4:30 PM.'],
  ['Offer a choice','Guest confirmation','Awaiting a reply','“We can welcome you both at 4:30 PM. Would you prefer that time or a place on the 4 PM waitlist?”']]
}

export function walkthrough(name:string){
 const steps=journeys[name]
 return `<section class="wrap pair tour" id="workflow"><div><small>Interactive example</small>
 <h2>Inside TariON ${name}</h2>
 <div class="stages" role="group" aria-label="Example steps">${steps.map(([title],i)=>`<button type="button" aria-pressed="${i===0}" aria-controls="snapshot"><span>0${i+1}</span>${title}</button>`).join('')}</div></div>
 <div class="screen"><div class="panel" id="snapshot" aria-live="polite" aria-atomic="true">
 ${steps.map(([,label,value,copy],i)=>`<div class="snapshot" ${i?'hidden':''}><div class="row">${label}<span>${i+1} / 3</span></div><h3>${value}</h3><p>${copy}</p></div>`).join('')}
 </div><div class="caption">Concept preview · Sample data</div></div></section>
 <script>
 const stages=document.querySelectorAll('.stages button'), snapshots=document.querySelectorAll('.snapshot')
 stages.forEach((button,i)=>button.onclick=()=>stages.forEach((other,j)=>{
   other.setAttribute('aria-pressed',String(i===j))
   snapshots[j].hidden=i!==j
 }))
 </script>`
}
