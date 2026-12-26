(()=>{
const $=s=>document.querySelector(s), menus=[...document.querySelectorAll('.fly')],bar=$('#mainnav'),hamb=$('#hamb'),box=$('dialog'),q=box.querySelector('input')
const desktop=matchMedia('(min-width:901px) and (any-hover:hover)')
let pending
function close(){clearTimeout(pending);menus.forEach(m=>m.open=false);bar.classList.remove('open');hamb.setAttribute('aria-expanded','false')}
menus.forEach(menu=>{
 const trigger=menu.querySelector('summary')
 let hovered=false
 menu.onpointerenter=e=>{
  if(!desktop.matches||e.pointerType!=='mouse')return
  clearTimeout(pending)
  pending=setTimeout(()=>{
   for(const other of menus)if(other!==menu)other.open=false
   if(!menu.open){menu.open=true;hovered=true}
  },85)
 }
 menu.onpointerleave=e=>{
  if(!desktop.matches||e.pointerType!=='mouse')return
  clearTimeout(pending)
  pending=setTimeout(()=>{
   for(const item of menus){
    if(!item.querySelector('.drop').contains(document.activeElement))item.open=false
   }
  },200)
 }
 trigger.onclick=e=>{
  clearTimeout(pending)
  if(e.detail && hovered && menu.open && desktop.matches)e.preventDefault()
  hovered=false
 }
 menu.onfocusout=e=>{
  if(e.relatedTarget&&!menu.contains(e.relatedTarget))menu.open=false
 }
})
desktop.onchange=close
menus.forEach(m=>m.ontoggle=()=>{if(m.open)menus.forEach(o=>{if(o!==m)o.open=false})})
hamb.onclick=()=>hamb.setAttribute('aria-expanded',String(bar.classList.toggle('open')))
document.addEventListener('click',e=>{if(!e.target.closest('header'))close()})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menus.find(m=>m.open)?.querySelector('summary').focus();close()}})
$('#find').addEventListener('click',close)
window.addEventListener('pagereveal',event=>{
 const transition=event.viewTransition
 if(!transition)return
 const isProducts=url=>url&&/\/products(?:\/index\.html)?\/?$/.test(new URL(url,location.href).pathname)
 const from=window.navigation?.activation?.from?.url
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||(!isProducts(location.href)&&!isProducts(from))){
  transition.ready.catch(error=>{if(error.name!=='AbortError')throw error})
  transition.skipTransition()
  return
 }
 const root=document.documentElement
 root.setAttribute('data-products-transition','')
 const clear=()=>root.removeAttribute('data-products-transition')
 transition.finished.then(clear,clear)
})
const list=$('.check')
if(list){
 $('#printGuide').onclick=()=>window.print()
 const boxes=[...list.querySelectorAll('input')]
 list.onchange=()=>{let n=boxes.filter(b=>b.checked).length;list.querySelector('strong').textContent=n+' of 5 complete';list.querySelector('progress').value=n}
 $('#reset').onclick=()=>{boxes.forEach(b=>b.checked=false);list.onchange()}
 list.onchange()
}
})()


