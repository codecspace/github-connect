export function finder(compact = false) {
  return `<form class="finder" action="/portfolio/" role="search">
    <label>Project or locality<input type="search" name="q" placeholder="Search by name or area"></label>
    <label>Property type<select name="type"><option value="">All property types</option><option>Residential</option><option>Commercial</option></select></label>
    <label>Budget<select name="budget"><option value="">Any budget</option><option value="5000000">Up to ₹50 lakh</option><option value="10000000">Up to ₹1 crore</option><option value="20000000">Up to ₹2 crore</option><option value="50000000">Up to ₹5 crore</option></select></label>
    <button class="search-action" type="submit">${compact ? 'Search collection' : 'Find properties'} <span aria-hidden="true">↗</span></button>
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
  <section class="pad practice-detail"><div><span class="chapter-label">Before a site visit</span><h2>Buyer checklist.</h2><p>Keep these questions with your shortlist.</p></div><div class="question-list">${chapters.map(([title,sub,body],i)=>`<details ${i === 0 ? 'open' : ''}><summary>${title}</summary><p><strong>${sub}.</strong> ${body}</p></details>`).join('')}<h3>Official RERA registers</h3><div class="registry"><a href="https://rera.delhi.gov.in/">Delhi ↗</a><a href="https://haryanarera.gov.in/">Haryana ↗</a><a href="https://www.up-rera.in/projects">Uttar Pradesh ↗</a></div></div></section>
  <section class="pad calculator" id="emi"><div><span class="chapter-label">Home finance</span><h2>Estimate your EMI.</h2><p>Explore a fixed-rate, monthly reducing-balance loan. Your lender’s rate, fees and repayment schedule may differ.</p></div><div class="loan-panel"><div class="loan-fields">
  <label>Loan amount (₹)<input id="principal" type="number" min="1" max="10000000000" step="1" value="5000000"></label>
  <label>Annual interest (%)<input id="rate" type="number" min="0" max="40" step="any" value="8.5"></label>
  <label>Tenure (years)<input id="years" type="number" min="1" max="40" value="20"></label></div>
  <div class="estimate" aria-live="polite"><span>Estimated monthly EMI</span><strong id="emi-value">₹43,391</strong><small id="interest-total">Total interest over 20 years · ₹54,13,879</small></div></div></section>`
}
