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
export const slugOf = p => p.slug || p.name.toLowerCase().replaceAll(' ', '-')
export const priceOf = p => p.price == null ? '' : new Intl.NumberFormat('en-IN', {style:'currency',currency:'INR',maximumFractionDigits:0}).format(p.price)
export function saveButton(p) {
  return `<button class="save-property" type="button" data-save="${slugOf(p)}" aria-label="Save ${p.name}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg></button>`
}
export function propertyCard(p) {
  return `<article class="property-card" data-category="${p.type}" data-price="${p.price ?? ''}" data-search="${[p.name,p.locality,p.city,p.type,...p.features].filter(Boolean).join(' ').toLowerCase()}">
    <button type="button" data-property="${slugOf(p)}" aria-haspopup="dialog" aria-label="View property brief: ${p.name}">
      <span class="property-photo"><img loading="lazy" src="/images/${p.image}.webp" alt="${p.alt}"><span class="photo-tag">${p.sample === false ? p.type : 'Concept study'}</span></span>
      <span class="property-caption"><span>${p.type}</span><strong>${p.name}</strong><small>${[p.locality,priceOf(p)].filter(Boolean).join(' · ') || p.brief}</small></span>
    </button>${saveButton(p)}<a class="story-link" href="/properties/${slugOf(p)}/">Explore property <span aria-hidden="true">↗</span></a></article>`
}
export function propertyDialog(p) {
  return `<dialog class="dossier" id="dossier-${slugOf(p)}" aria-labelledby="title-${slugOf(p)}">
    <div class="dossier-layout"><img src="/images/${p.image}.webp" loading="lazy" alt="${p.alt}">
    <div class="dossier-copy"><p class="sample-label">${p.sample === false ? 'Property' : 'Sample property'} · ${p.type}</p><h2 id="title-${slugOf(p)}">${p.name}</h2>
    <h3>${p.brief}</h3><p>${p.story}</p><ul>${p.features.map(x=>'<li>'+x+'</li>').join('')}</ul>
    <small>${p.sample === false ? [p.locality,priceOf(p),p.possession].filter(Boolean).join(' · ') : 'Illustrative study. Location, price and availability are unconfirmed.'}</small>
    <a class="under" href="/properties/${slugOf(p)}/">Read the full property story</a></div></div>
    <button class="close-dossier" type="button" aria-label="Close property brief" autofocus>×</button></dialog>`
}
export function imageSelector() {
  return '<div class="image-selector" aria-label="Choose an architectural view">'+properties.map((p,i)=>
    `<button type="button" data-view="${i}" aria-label="Show ${p.name}" aria-pressed="${i===0}"><img src="/images/${p.image}.webp" alt=""><span>${p.name}</span></button>`
  ).join('')+'</div>'
}
