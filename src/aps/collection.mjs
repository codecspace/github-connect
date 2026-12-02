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
export function propertyCard(p) {
  return `<article class="property-card" data-category="${p.type}">
    <button type="button" data-property="${p.image}" aria-haspopup="dialog" aria-label="View sample property: ${p.name}">
      <span class="property-photo"><img loading="lazy" src="/images/${p.image}.webp" alt="${p.alt}"><span class="open-icon" aria-hidden="true">+</span></span>
      <span class="property-caption"><span>${p.type} concept</span><strong>${p.name}</strong><small>${p.brief}</small></span>
    </button><a class="story-link" href="/properties/${p.name.toLowerCase().replaceAll(' ','-')}/">Read property story</a></article>`
}
export function propertyDialog(p) {
  return `<dialog class="dossier" id="dossier-${p.image}" aria-labelledby="title-${p.image}">
    <div class="dossier-layout"><img src="/images/${p.image}.webp" loading="lazy" alt="${p.alt}">
    <div class="dossier-copy"><p class="sample-label">Sample property · ${p.type}</p><h2 id="title-${p.image}">${p.name}</h2>
    <h3>${p.brief}</h3><p>${p.story}</p><ul>${p.features.map(x=>'<li>'+x+'</li>').join('')}</ul>
    <small>Illustrative concept for review. Pricing, location and availability have not been supplied.</small>
    <a class="under" href="/properties/${p.name.toLowerCase().replaceAll(' ','-')}/">Read the full property story</a></div></div>
    <button class="close-dossier" type="button" aria-label="Close property brief" autofocus>×</button></dialog>`
}
export function imageSelector() {
  return '<div class="image-selector" aria-label="Choose an architectural view">'+properties.map((p,i)=>
    `<button type="button" data-view="${i}" aria-label="Show ${p.name}" aria-pressed="${i===0}"><img src="/images/${p.image}.webp" alt=""><span>${p.name}</span></button>`
  ).join('')+'</div>'
}
