import { finder, buyerGuide } from './buyers.mjs'
import { propertyPath, advisoryPage, firmPage, propertyPage } from './editorial.mjs'
import { properties, propertyCard } from './collection.mjs'
const mark = '<img class="mark" width="38" height="38" src="/aps-mark.svg" alt="">'
const brand = '<a class="brand" href="/" aria-label="APS Group home">'+mark+'<span>APS <b>GROUP</b></span></a>'
const label = text => '<span class="chapter-label">'+text+'</span>'
const links=[['Projects','portfolio'],['About APS','firm'],['Enquire','contact']]
const launchNote='Preview only. Sample projects and images are illustrative and are not available for sale.'
export const descriptions = {
 home:['Developer Projects in Delhi NCR | APS Group','Explore residential and commercial developer projects in Delhi NCR with APS Group.'],
 portfolio:['Browse Developer Projects | APS Group','Find residential and commercial projects by developer, project name or locality in Delhi NCR.'],
 firm:['About APS Group | Delhi NCR Property Advisory','Learn about APS Group and its real estate advisory partners.'],
 advisory:['Residential and Commercial Advisory | APS Group','Explore the APS Group advisory approach for buyers in Delhi NCR.'],
 contact:['Project Enquiry | APS Group','Prepare a project enquiry for the APS Group team. This preview does not send personal details.'],
 'buyer-guide':['Project Buyer Checklist | APS Group','A quick checklist for reviewing developer projects and official project records.']
}
for(const p of properties)descriptions[propertyPath(p)]=[p.name+' | APS Group',p.brief]
function nav(which){return links.map(([name,slug])=>'<a href="/'+slug+'/" '+(which===slug?'aria-current="page"':'')+' class="'+(slug==='contact'?'nav-enquire':'')+'">'+name+'</a>').join('')}
function header(which){return '<header>'+brand+'<button type="button" class="menu-toggle" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav" aria-label="Main navigation">'+nav(which)+'</nav></header>'}
const footer='<footer>'+brand+'<div class="foot-links">'+nav('')+'<a href="/buyer-guide/">Buyer checklist</a></div><p>Powered by Lionvest Realty Pvt. Ltd. and Teravaas Realty.</p></footer>'
const quickLinks='<div class="quick-links" aria-label="Browse by project type"><a href="/portfolio/?type=Residential">Residential projects <span aria-hidden="true">↗</span></a><a href="/portfolio/?type=Commercial">Commercial projects <span aria-hidden="true">↗</span></a></div>'
const hero='<section class="sales-hero"><div class="sales-wrap sales-hero-inner"><div class="sales-hero-copy">'+label('Delhi NCR · Developer projects')+'<h1>Buy property in <em>Delhi NCR.</em></h1><p>Browse residential and commercial projects by developer or locality.</p>'+finder()+quickLinks+'</div><div class="sales-hero-photo"><img src="/images/residence.webp" fetchpriority="high" alt=""><span>Illustrative image</span></div></div></section>'
const browseCards='<div class="project-grid">'+properties.map(propertyCard).join('')+'</div>'
const homeProjects='<section class="sales-wrap sales-section">'+label('Project catalogue')+'<div class="sales-heading"><h2>Explore projects</h2><a class="project-link" href="/portfolio/">View all projects ↗</a></div><p class="sales-note">'+launchNote+'</p>'+browseCards+'</section>'
const help='<section class="sales-wrap sales-help"><div>'+label('Talk to APS Group')+'<h2>Looking for a specific project?</h2><p>Tell us the project, preferred locality and budget.</p></div><a class="search-action" href="/contact/">Prepare an enquiry ↗</a></section>'
const lookbook='<section class="sales-wrap sales-section catalogue"><a class="project-link" href="/">Home</a>'+label('Delhi NCR')+'<h1>Developer projects</h1><p class="sales-note">'+launchNote+'</p>'+finder(true)+'<div class="catalogue-tools"><span class="match-count" role="status"></span><a href="/portfolio/">Clear filters</a></div>'+browseCards+'<div class="empty" hidden><h2>No matching projects</h2><p>Try another name or remove a filter.</p><a href="/portfolio/">Show all projects</a></div></section>'+help
const contact='<section class="sales-wrap sales-section sales-contact"><div><a class="project-link" href="/portfolio/">← All projects</a>'+label('APS Group · Sales enquiry')+'<h1>Enquire about a project</h1><p>Share the developer or project you’re considering, your preferred area and your expected budget.</p><p class="sales-note">This preview doesn’t send or store your details. You can download the brief to share yourself.</p></div><form data-enquiry method="post"><label>Project or developer<input name="project" maxlength="120" autocomplete="off"></label><label>Your name<input name="name" required maxlength="120" autocomplete="name"></label><label>Phone or email<input name="reply" required maxlength="150" autocomplete="off"></label><label>What are you looking for?<textarea name="message" rows="3" maxlength="3000"></textarea></label><button class="search-action" disabled>Download enquiry brief ↓</button><p class="result" role="status"></p></form></section>'
const principles='<section class="pad"><h2>How APS Group helps</h2><p>Explore projects, ask for the current details, and plan the next step with an adviser.</p></section>'
export function page(which){
 const property=properties.find(p=>propertyPath(p)===which), home=which==='home'
 let content=home?hero+homeProjects+help:which==='portfolio'?lookbook:property?propertyPage(property):which==='firm'?firmPage(principles,''):which==='buyer-guide'?buyerGuide():which==='advisory'?advisoryPage():contact
 return '<div id="top" class="aps browse sales"><a class="skip" href="#main">Skip to content</a>'+header(which)+'<main id="main">'+content+'</main>'+footer+'</div>'
}
