import {sitemap} from '../seo.ts'
import {pages} from '../site.ts'
import {modulePages} from '../module-pages.ts'
export function GET(){
 const paths=[...Object.keys(pages),...modulePages().map(m=>m.path)]
 return new Response(sitemap(paths.map(p=>p?'/'+p+'/':'/')),{headers:{'Content-Type':'application/xml; charset=utf-8'}})
}
