import { finder, buyerGuide } from './buyers.mjs'
import { propertyPath, advisoryPage, firmPage, propertyPage, contactPage} from './editorial.mjs'
import {properties, propertyCard, propertyDialog} from './collection.mjs'
const mark = '<svg class="mark" viewBox="0 0 44 46" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="1.6" stroke-linejoin="miter"><path d="M2 41 22 4l20 37H2Z"/><path d="m9 41 13-24 13 24M16 41l6-11 6 11M8 30h28"/></g></svg>'
const brand = '<a class="brand" href="/" aria-label="APS Group home">'+mark+'<span>APS <b>GROUP</b></span></a>'
const label = text => '<span class="eyebrow"><i></i>'+text+'</span>'
export const descriptions = {
 home: ['APS Group | Real Estate Advisory in Delhi NCR','An introduction to APS Group, its residential and commercial real estate advisory in Delhi NCR, portfolio preview and enquiry desk.'],
 portfolio: ['Portfolio Preview | APS Group','Search residential and commercial property briefs by name, locality, type and budget, and revisit your saved properties.']
}
const destinations=[['Properties','portfolio'],['Buyer guide','buyer-guide'],['Advisory','advisory'],['The firm','firm'],['Enquire ↗','contact']]
Object.assign(descriptions,{
 'buyer-guide':['Delhi NCR Property Buyer Guide & EMI Calculator | APS Group','Plan your budget, estimate a home loan EMI and check the RERA register for your NCR project.'],
 firm:['The Firm | APS Group','Meet APS Group, its partners and the principles behind its Delhi NCR advisory practice.'],
 advisory:['Residential & Commercial Advisory | APS Group','Explore practical questions for residential and workplace briefs, from light and privacy to arrival and circulation.'],
 contact:['Contact the Advisory Desk | APS Group','Prepare and download a residential or commercial property enquiry brief for Delhi NCR.']
})
for(const p of properties)descriptions[propertyPath(p)]=[p.name+' | APS Group Property Lookbook',p.brief+'. Explore this illustrative '+p.type.toLowerCase()+' brief, architectural details and viewing notes.']
function header(which){return '<header>'+brand+'<button type="button" class="menu-toggle" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav" aria-label="Main navigation">'+destinations.map(([name,slug])=>'<a href="/'+slug+'/" '+(which===slug?'aria-current="page"':'')+' class="'+(slug==='contact'?'nav-enquire':'')+'">'+name+'</a>').join('')+'</nav></header>'}
const footer='<footer>'+brand+'<div class="foot-links">'+destinations.map(([name,slug])=>'<a href="/'+slug+'/">'+name+'</a>').join('')+'</div><p>Powered by Lionvest Realty Pvt. Ltd. and Teravaas Realty.</p><a href="#top">Back to top ↑</a></footer>'
const gallery=properties.map((p,i)=>`<div aria-hidden="true" data-caption="${p.name}" class="gallery-frame${i===0?' is-current':''}"><img src="/images/${p.image}.webp" alt="" decoding="async" fetchpriority="${i===0?'high':'low'}"></div>`).join('')
const hero=`<section class="hero" aria-label="Delhi NCR property collection">${gallery}<div class="hero-shade"></div><div class="hero-content">${label('Delhi NCR  /  Real estate advisory')}<h1><span class="type-mask"><span>A sense of</span></span> <span class="type-mask"><em>place.</em></span></h1><p>Considered homes and workspaces across Delhi NCR.</p><a class="hero-link" href="/portfolio/">Explore the collection <span aria-hidden="true">↗</span></a></div>
 <div class="hero-foot"><span class="frame-caption">${properties[0]?.name || ''}</span><div class="slides"><button type="button" class="playback" aria-label="Pause slideshow">Ⅱ</button><span class="counter">01 <b>/ ${String(properties.length).padStart(2,'0')}</b></span><button type="button" data-step="-1" aria-label="Previous architectural study">‹</button><button type="button" data-step="1" aria-label="Next architectural study">›</button></div><span class="play-meter" aria-hidden="true"><i></i></span></div></section>`
const firm='<section id="firm" class="light pad firm"><div>'+label('The firm')+'<h2>Meet APS Group.</h2></div><div class="copy"><p class="lede">Our focus is residential and commercial real estate in Delhi NCR.</p><p>APS Group is powered by Lionvest Realty Pvt. Ltd. and Teravaas Realty.</p><a class="under" href="/firm/">Inside the firm</a></div></section>'
const philosophy='<section id="philosophy" class="dark pad">'+label('Our philosophy')+'<div class="section-title"><h2>Vision and mission.</h2></div><div class="principles">'+[['Vision','A sense of place','Consider the setting, surroundings and daily life of each space.'],['Vision','A longer view','Look beyond the immediate decision to how needs may evolve.'],['Mission','Listen first','Begin with the purpose behind a residential or commercial brief.'],['Mission','Bring clarity','Make room for careful questions and considered choices.']].map(([t,h,p],i)=>'<article><span>0'+(i+1)+' / '+t+'</span><h3>'+h+'</h3><p>'+p+'</p></article>').join('')+'</div></section>'
const portfolio='<section id="portfolio" class="light pad">'+label('The collection')+'<div class="section-title"><h2>Selected <em>spaces.</em></h2><a class="under" href="/portfolio/">View collection ↗</a></div><p class="intro">Architecture and property briefs from our residential and commercial collection.</p><div class="cards">'+properties.map(propertyCard).join('')+'</div></section>'
const resources='<section class="lead dark"><img loading="lazy" src="/images/detail.webp" alt="Sunlit courtyard in warm stone"><div>'+label('Buyer resources')+'<h2>Before the site visit.</h2><p>Set your budget, estimate monthly repayments and find the project records for your part of Delhi NCR.</p><a class="under" href="/buyer-guide/">Open the buyer guide ↗</a></div></section>'
// Set to the operator-confirmed advisory inbox before enabling email enquiries.
const advisoryEmail = ''
const contact=`<section class="light pad contact"><div>${label('Advisory desk')}<h2>Build your brief.</h2><p>Outline your preferred sectors, budget in lakh or crore, and target possession date. ${advisoryEmail ? 'Prepare an email for our advisory desk.' : 'Download a copy to share with your adviser.'}</p><small>${advisoryEmail ? 'Your email app will open with the details below. Review your message before sending.' : 'Your details stay in this browser tab. Downloading a brief does not submit an enquiry to APS Group.'}</small></div><form data-enquiry data-inbox="${advisoryEmail}"><h3>Property enquiry</h3><label>Your name<input name="name" autocomplete="name" required maxlength="120"></label><label>Email address<input name="email" type="email" required autocomplete="email" maxlength="254"></label><label>Area of interest<select name="interest" required><option value="">Please select</option><option>Residential advisory</option><option>Commercial advisory</option><option>General enquiry</option></select></label><label>Your requirements<textarea name="message" required rows="4" maxlength="3000"></textarea></label><button class="primary" disabled>${advisoryEmail ? 'Prepare email enquiry ↗' : 'Download enquiry brief ↓'}</button><p class="result" role="status"></p></form></section>`
const lookbook=`<section class="chapter-cover"><img src="/images/commercial.webp" alt=""><div><span class="chapter-label">Delhi NCR · Property collection</span><h1>The collection.</h1><p>Browse homes and workplaces. Cards marked “Concept study” are illustrative.</p></div></section><section class="pad light catalogue">${finder(true)}<div class="catalogue-tools"><span class="match-count" role="status"></span><button type="button" data-shortlist aria-pressed="false">Saved properties</button><a href="/portfolio/">Reset filters</a></div><div class="cards">${properties.map(propertyCard).join('')}</div><p class="empty" hidden>No properties match this selection. <a href="/portfolio/">View all properties</a></p></section>`
export function page(which){
 const home=which==='home'
 const property=properties.find(p=>propertyPath(p)===which)
 let content
 if(home)content=hero+'<div class="home-finder">'+finder()+'</div>'+portfolio+resources+firm
 else if(property)content=propertyPage(property)
 else if(which==='firm')content=firmPage(philosophy,resources)
 else if(which==='buyer-guide')content=buyerGuide()
 else if(which==='advisory')content=advisoryPage()
 else if(which==='contact')content=contactPage(contact)
 else content=lookbook
 return '<div id="top" class="aps '+(home?'home':'browse')+'"><a class="skip" href="#main">Skip to content</a>'+header(which)+'<main id="main">'+content+'</main>'+((home||which==='portfolio')?properties.map(propertyDialog).join(''):'')+footer+'</div>'
}
