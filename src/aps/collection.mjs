export const properties = [
  {
    image: 'residence', type: 'Residential', name: 'Poolside villa',
    alt: 'A limestone villa with deep terraces overlooking a reflecting pool at dusk',
    brief: 'A home that opens to the water',
    story: 'Imagine moving from a shaded living room onto a deep terrace, with the pool just a few steps away. This sample brief explores how a family home could balance open entertaining spaces with quieter rooms upstairs.',
    features: ['Detached villa', 'Pool terrace', 'Layered living spaces'],
  },
  {
    image: 'commercial', type: 'Commercial', name: 'City workspace',
    alt: 'A contemporary commercial façade with rhythmic stone fins and recessed glazing',
    brief: 'Daylight at the working edge',
    story: 'A repeating façade sets the rhythm for this workspace concept. The sample brief pairs daylit work areas along the perimeter with meeting rooms further inside, giving a team a choice between shared space and privacy.',
    features: ['Office concept', 'Shaded glazing', 'Flexible work areas'],
  },
  {
    image: 'detail', type: 'Residential', name: 'Courtyard residence',
    alt: 'Sunlight crossing the stone surfaces of an intimate courtyard',
    brief: 'A quiet centre to the home',
    story: 'Here the courtyard sets the pace of the day. This residential brief considers rooms that borrow light from an open-air centre, sheltered outdoor seating, and a more private relationship with the street.',
    features: ['Courtyard home', 'Open-air living', 'Stone finishes'],
  },
]
export const esc = (s='') => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
export const slugOf = p => p.slug || p.name.toLowerCase().replaceAll(' ', '-')
export const pathOf = p => '/properties/'+encodeURIComponent(slugOf(p))+'/'
export const priceOf = p => {
 if (!Number.isFinite(p.price) || p.price <= 0) return ''
 const n = new Intl.NumberFormat('en-IN',{maximumFractionDigits:2})
 return p.price>=1e7?'₹'+n.format(p.price/1e7)+' Cr':p.price>=1e5?'₹'+n.format(p.price/1e5)+' Lakh':'₹'+n.format(p.price)
}
export const isSample = p => p.sample !== false
export function propertyCard(p) {
 const keywords=[p.name,p.developer,p.locality,p.city,p.type,p.configuration,...p.features].filter(Boolean).join(' ').toLowerCase()
 const facts=[p.configuration,p.carpetArea,p.status].filter(Boolean)
 return `<article class="project-card" data-category="${esc(p.type)}" data-price="${Number.isFinite(p.price)?esc(p.price):''}" data-stage="${esc(p.status)}" data-search="${esc(keywords)}">
 <a class="project-card-image" href="${pathOf(p)}" tabindex="-1" aria-hidden="true"><img loading="lazy" src="/images/${encodeURIComponent(p.image)}.webp" alt=""><span>${isSample(p)?'Sample project':esc(p.type)}</span></a>
 <div class="project-card-copy"><span class="project-type">${esc(p.type)}</span><h3><a href="${pathOf(p)}">${esc(p.name)}</a></h3>
 <p class="project-meta">${esc([p.developer,p.locality,p.city].filter(Boolean).join(' · ')||(isSample(p)?'Sample for preview': ''))}</p>
 ${facts.length?`<p class="project-facts">${facts.map(esc).join(' · ')}</p>`:''}
 <div class="project-card-foot"><strong>${priceOf(p)||(isSample(p)?'Not for sale':'Price on request')}</strong><a class="project-link" href="${pathOf(p)}" aria-label="View project: ${esc(p.name)}">View project ↗</a></div></div></article>`
}
