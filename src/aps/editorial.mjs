import { slugOf, priceOf, esc, isSample } from './collection.mjs'

export const practices = [
  {id:'residential', name:'Residential', image:'detail', heading:'Start with daily life.', intro:'Before choosing a home, picture an ordinary day there. Where would you take your first call, dry the laundry or sit outside in the evening?', questions:[
    ['The morning route','Trace the journey from bedroom to breakfast to the front door. Think about where people cross paths and where they need privacy.'],
    ['Light and outlook','Visit the rooms you use most at the time you expect to use them. Note shade, glare and the view from a seated position.'],
    ['Room to change','Consider how the layout might accommodate a guest, a home office or someone who needs step-free access.']]},
  {id:'commercial', name:'Commercial', image:'commercial', heading:'Start with the working day.', intro:'A workspace brief begins with people and movement. Think through the first visitor arriving, a team meeting and the last delivery of the day.', questions:[
    ['Arrival and access','Map how employees, visitors and deliveries reach the building. Which routes need to stay separate?'],
    ['A day on the floor','Sketch where teams gather, where calls happen and where uninterrupted work needs a door.'],
    ['Space over time','List the functions that need a fixed location and those that could move as a team grows.']]}
]
export const propertyPath = p => 'properties/'+slugOf(p)
function chapter(kicker,title,summary,image){
 return `<section class="chapter-cover"><img src="/images/${image}.webp" alt=""><div><span class="chapter-label">${kicker}</span><h1>${title}</h1><p>${summary}</p></div></section>`
}
export function practiceSequence(){
 return `<section class="practice-sequence" aria-label="Explore the advisory practice"><div class="practice-visual" aria-hidden="true">${practices.map(p=>`<img src="/images/${p.image}.webp" loading="lazy" alt="">`).join('')}</div><div class="practice-steps">${practices.map(p=>`<article data-practice="${p.id}"><span class="chapter-label">${p.name} advisory</span><h2>${p.heading}</h2><p>${p.intro}</p><a class="under" href="/advisory/#${p.id}">Explore ${p.name.toLowerCase()} advisory</a></article>`).join('')}</div></section>`
}
export function advisoryPage(){
 return chapter('The practice','Advisory','Two ways to read a space. Begin with the one that fits your brief.','commercial')+
 `<div class="chapter-index">${practices.map(p=>`<a href="#${p.id}">${p.name} advisory</a>`).join('')}</div>`+
 practices.map(p=>`<section id="${p.id}" class="pad practice-detail"><div><span class="chapter-label">${p.name}</span><h2>${p.heading}</h2><p>${p.intro}</p></div><div class="question-list">${p.questions.map(([title,copy],i)=>`<details ${i===0?'open':''}><summary>${title}</summary><p>${copy}</p></details>`).join('')}<a class="under" href="/contact/?interest=${p.id}">Discuss a ${p.name.toLowerCase()} brief</a></div></section>`).join('')
}
export function firmPage(philosophy,leadership){
 return chapter('Delhi NCR','The firm','APS Group brings residential and commercial real estate advisory under one name.','detail')+
 '<section class="pad firm-intro"><h2>APS Group</h2><div><p class="lede">Powered by Lionvest Realty Pvt. Ltd. and Teravaas Realty.</p><p>Explore the advisory practice through two starting points: the home you want to live in, and the space you need for work.</p><a class="under" href="/advisory/">View the practice</a></div></section>'+philosophy+leadership
}
export function propertyPage(p){
 const sample=isSample(p)
 const facts=[['Developer',p.developer],['Locality',[p.locality,p.city].filter(Boolean).join(', ')],['Configuration',p.configuration],['Carpet area',p.carpetArea],['Project stage',p.status],['Possession',p.possession],['RERA registration',p.rera]].filter(([,v])=>v)
 const params=new URLSearchParams({project:p.name})
 return `<section class="sales-wrap sales-section project-detail">
 <a class="project-link" href="/portfolio/">← All projects</a>
 <div class="project-detail-heading"><div><span class="chapter-label">${sample?'Sample project':esc(p.type)}</span><h1>${esc(p.name)}</h1><p>${esc([p.developer,p.locality,p.city].filter(Boolean).join(' · ')||p.type)}</p></div><div><strong>${priceOf(p)||(sample?'Not for sale':'Price on request')}</strong><a class="search-action" href="/contact/?${esc(params)}">${sample?'Enquire about similar projects':'Enquire about this project'} ↗</a></div></div>
 <figure class="project-detail-photo"><img src="/images/${encodeURIComponent(p.image)}.webp" alt="${esc(p.alt)}">${sample?'<figcaption>Illustrative image · not a live development</figcaption>':''}</figure>
 <div class="project-detail-body"><div><h2>Project overview</h2><p>${esc(p.story)}</p><ul>${p.features.map(x=>'<li>'+esc(x)+'</li>').join('')}</ul></div><aside><h2>Project facts</h2>${facts.length?'<dl>'+facts.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl>':'<p>Developer, location, pricing and possession are not supplied for this sample.</p>'}<a class="project-link" href="/buyer-guide/">Buyer checklist ↗</a></aside></div></section>`
}
