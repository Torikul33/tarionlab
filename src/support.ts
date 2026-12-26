import {cover} from './stories.ts'

export function support(link:(path:string)=>string){
 return cover(0,'TariON Lab Support','How can we help?','Explore product information, find practical guides or prepare an enquiry.','Explore support','#support-options')+
 `<section class="wrap zone" id="support-options" aria-labelledby="support-options-title">
   <small>Get started</small><h2 id="support-options-title">Find the right next step.</h2>
   <div class="grid">
     <a class="card" href="${link('products')}"><h3>Explore products</h3><p>Browse product concepts, features and example workflows.</p><strong>View products →</strong></a>
     <a class="card" href="${link('resources')}"><h3>Practical guides</h3><p>Use interactive checklists for business, networks, wellness and personal planning.</p><strong>Browse guides →</strong></a>
     <a class="card" href="${link('contact')}"><h3>Prepare an enquiry</h3><p>Choose a product and copy a question to use elsewhere. This website does not send it.</p><strong>Prepare a draft →</strong></a>
   </div>
 </section>
 <section class="wrap answers support-faq" aria-labelledby="support-faq-title">
   <div><small>Support</small><h2 id="support-faq-title">Common questions</h2><p>Information about this website preview and its product concepts.</p></div>
   <div>
     <details><summary>Can I try a TariON product?</summary><p>The product pages are concept previews. Trial access, release dates and pricing are unconfirmed.</p></details>
     <details><summary>How do I ask a product question?</summary><p>Use the <a href="${link('contact')}">contact page</a> to prepare and copy an enquiry. The page does not send your message.</p></details>
     <details><summary>Are checklist selections saved?</summary><p>No. Selections reset when you reload. Print or save a PDF before leaving if you need a copy.</p></details>
     <details><summary>What information should I include?</summary><p>Describe the task or question without passwords, personal records or client details.</p></details>
   </div>
 </section>`
}
