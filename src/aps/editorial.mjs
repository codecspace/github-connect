import { properties, slugOf, saveButton, priceOf } from './collection.mjs'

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
const notes = {
 residence:[['The threshold','The terrace is the hinge between the living room and the pool. A deep overhang gives that transition a sheltered edge.'],['An evening visit','Look at the water from inside after dark. Reflections and interior lighting can change the sense of privacy.']],
 commercial:[['The façade','The rhythm of the stone fins breaks down a long elevation. Inside, the spacing suggests a useful starting point for arranging work zones.'],['A working visit','Trace a visitor’s path to a meeting room. Consider whether they would pass through areas that need to remain quiet or private.']],
 detail:[['The courtyard','An open centre brings the outside into the plan. Its proportions determine whether it feels like a passage or a room.'],['A midday visit','Watch where the shade falls. The most comfortable place to sit might change from one side of the court to the other.']]
}
const escAttr = x=>x.replaceAll('"','&quot;')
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
 const next=properties[(properties.indexOf(p)+1)%properties.length]
 return chapter((p.sample === false ? 'Property · ' : 'Sample property · ')+p.type,p.name,p.brief,p.image)+
 `<section class="pad property-story"><div><a class="under" href="/portfolio/">All properties</a><h2>The brief</h2><p class="lede">${p.story}</p></div><aside><h3>At a glance</h3>${saveButton(p)}<ul>${p.features.map(x=>'<li>'+x+'</li>').join('')}</ul><dl class="facts">${[['Locality',p.locality],['Price',priceOf(p)],['Configuration',p.configuration],['Carpet area',p.carpetArea],['Possession',p.possession],['RERA registration',p.rera]].filter(([,v])=>v).map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>${p.sample === false ? '' : '<small>Illustrative concept. Pricing, location and availability await confirmation.</small>'}</aside></section>
 <section class="field-notes"><figure><img loading="lazy" alt="${escAttr(p.alt)}" src="/images/${p.image}.webp"><figcaption>Architectural detail · illustrative view</figcaption></figure><div><span class="chapter-label">Viewing notes</span>${(p.notes || notes[p.image] || []).map(([t,s])=>`<h3>${t}</h3><p>${s}</p>`).join('')}<a class="under" href="/contact/?interest=${p.type.toLowerCase()}&amp;property=${encodeURIComponent(p.name)}">Prepare a property enquiry</a></div></section>
 <a class="next-property" href="/${propertyPath(next)}/"><img alt="" src="/images/${next.image}.webp" loading="lazy"><span>Next property<strong>${next.name}</strong></span></a>`
}
export function contactPage(contact){
 return chapter('APS Group','Contact','For residential, commercial and general enquiries in Delhi NCR.','residence')+contact
}
