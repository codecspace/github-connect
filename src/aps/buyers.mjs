import { properties } from './collection.mjs'
export function finder(compact = false) {
 const stages = ['New launch','Under construction','Ready to move'].filter(stage=>properties.some(p=>p.sample===false && p.status===stage))
 const budgets = properties.some(p=>p.sample===false && Number.isFinite(p.price) && p.price>0)
 return `<form class="project-finder" action="/portfolio/" role="search" aria-label="Find developer projects">
 <label>Project, developer or locality<input type="search" name="q" placeholder="Project name, developer or sector" maxlength="100"></label>
 <label>Project type<select name="type"><option value="">All project types</option><option>Residential</option><option>Commercial</option></select></label>
 ${compact && stages.length ? `<label>Project stage<select name="stage"><option value="">All stages</option>${stages.map(s=>'<option>'+s+'</option>').join('')}</select></label>`:''}
 ${compact && budgets ? '<label>Maximum budget<select name="budget"><option value="">Any budget</option><option value="10000000">₹1 Cr</option><option value="20000000">₹2 Cr</option><option value="50000000">₹5 Cr</option><option value="100000000">₹10 Cr</option></select></label>':''}
 <button class="search-action" type="submit">${compact ? 'Apply filters' : 'Search projects'} <span aria-hidden="true">↗</span></button>
 </form>`
}
const chapters = [
  ['Build your budget', 'Start with the full cost', 'Ask for an itemised cost sheet covering the base price, parking, maintenance deposits, applicable taxes, stamp duty and registration. Set aside cash for costs outside the loan.'],
  ['Read the project record', 'Match the exact phase', 'Where registration applies, match the promoter, project phase, registration number and declared completion date with the relevant state RERA record. Review progress updates and orders before booking.'],
  ['Walk the property', 'Measure what matters', 'Ask for the carpet area and its unit, then compare it with the floor plan. Visit during your usual commute, check water supply and access, and record any differences from the brochure.'],
  ['Before you sign', 'Review the paperwork', 'Have an independent property lawyer review title, approvals, payment milestones, cancellation terms and the agreement for sale. For a completed property, ask about the applicable occupancy or completion certificate.']
]
export function buyerGuide(){
  return `<section class="chapter-cover"><img src="/images/detail.webp" alt=""><div><span class="chapter-label">Delhi NCR · Buyer resources</span><h1>The buyer’s guide.</h1><p>From your first shortlist to the questions worth asking before you sign.</p></div></section>
  <section class="pad practice-detail"><div><span class="chapter-label">Before a site visit</span><h2>Buyer checklist.</h2><p>Keep these questions with your shortlist.</p></div><div class="question-list">${chapters.map(([title,sub,body],i)=>`<details ${i === 0 ? 'open' : ''}><summary>${title}</summary><p><strong>${sub}.</strong> ${body}</p></details>`).join('')}<h3>Official RERA registers</h3><div class="registry"><a href="https://rera.delhi.gov.in/">Delhi ↗</a><a href="https://haryanarera.gov.in/">Haryana ↗</a><a href="https://www.up-rera.in/projects">Uttar Pradesh ↗</a></div></div></section>`
}
