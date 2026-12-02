import {mkdir,cp,writeFile,readFile,rm,readdir} from 'node:fs/promises'
import {page,descriptions} from '../src/aps/pages.mjs'
await mkdir('dist/portfolio',{recursive:true})
await cp('public','dist',{recursive:true})
const {createHash}=await import('node:crypto')
async function asset(prefix,ext,source){
 const hash=createHash('sha256').update(source).digest('hex').slice(0,12)
 const name=prefix+'-'+hash+'.'+ext
 await writeFile('dist/'+name,source)
 return '/'+name
}
for(const name of await readdir('dist')){
 if(/^(aps|motion|interactions)-[a-f0-9]{12}\.(js|css)$/.test(name)||name==='interactions.mjs')await rm('dist/'+name)
}
const css=await asset('aps','css',await readFile('public/aps.css'))
const motion=await asset('motion','js',await readFile('src/aps/motion.mjs'))
const interactionSource=await readFile('src/aps/interactions.mjs','utf8')
const interactions=await asset('interactions','js',interactionSource.replace('./motion.mjs',motion))
for(const view of Object.keys(descriptions)){
 const folder=view==='home'?'dist':'dist/'+view
 await mkdir(folder,{recursive:true})
 const [title,desc]=descriptions[view]
 await writeFile(folder+'/index.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+'</title><meta name="description" content="'+desc+'"><meta property="og:title" content="'+title+'"><meta property="og:description" content="'+desc+'"><meta property="og:type" content="website"><meta property="og:image" content="https://aps-group-advisory.aquatichelix32.chatgpt.site/images/residence.webp"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/aps-mark.svg"><link rel="stylesheet" href="'+css+'"></head><body>'+page(view)+'<script type="module">import {activate} from "'+interactions+'";activate(document)</script></body></html>')
}
