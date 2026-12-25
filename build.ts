import {cpSync} from 'node:fs'
import {mkdirSync,writeFileSync} from 'node:fs'
import {pages,render} from './src/site.ts'
import {modulePages} from './src/module-pages.ts'
import {robots,sitemap} from './src/seo.ts'
const output=process.env.TARION_BUILD_DIR || 'dist'
for(const path of Object.keys(pages)){
 const dir=output+'/'+path
 mkdirSync(dir,{recursive:true})
 writeFileSync(dir+'/index.html',render(path))
}

if(!process.env.TARION_BUILD_DIR) cpSync('public',output,{recursive:true})
const modules=modulePages()
for(const {path,html} of modules){
 mkdirSync(output+'/'+path,{recursive:true})
 writeFileSync(output+'/'+path+'/index.html',html)
}
writeFileSync(output+'/robots.txt',robots)
writeFileSync(output+'/sitemap.xml',sitemap([...Object.keys(pages),...modules.map(m=>m.path)].map(p=>p?'/'+p+'/':'/')))
