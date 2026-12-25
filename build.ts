import {cpSync} from 'node:fs'
import {mkdirSync,writeFileSync} from 'node:fs'
import {pages,render} from './src/site.ts'
import {modulePages} from './src/module-pages.ts'
import {robots,sitemap} from './src/seo.ts'
for(const path of Object.keys(pages)){
 const dir='dist/'+path
 mkdirSync(dir,{recursive:true})
 writeFileSync(dir+'/index.html',render(path))
}

cpSync('public','dist',{recursive:true})
const modules=modulePages()
for(const {path,html} of modules){
 mkdirSync('dist/'+path,{recursive:true})
 writeFileSync('dist/'+path+'/index.html',html)
}
writeFileSync('dist/robots.txt',robots)
writeFileSync('dist/sitemap.xml',sitemap([...Object.keys(pages),...modules.map(m=>m.path)].map(p=>p?'/'+p+'/':'/')))
