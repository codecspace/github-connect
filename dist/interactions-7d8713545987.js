import {setupGallery} from '/motion-fb67e3bd6d35.js'
export function activate(root) {
  const find = selector => root.querySelector(selector)
  const events=new AbortController()
  const on=(el,name,fn)=>el?.addEventListener(name,fn,{signal:events.signal})
  const menu=find('.menu-toggle'),nav=find('nav')
  const toggle=open=>{nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close':'Menu'}
  on(menu,'click',()=>toggle(!nav.classList.contains('open')))
  on(nav,'click',()=>toggle(false))
  on(document,'keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}})
  setupGallery(find('.hero'),events.signal)
  root.querySelectorAll('[data-property]').forEach(button=>{
    const dialog=find('#dossier-'+button.dataset.property)
    on(button,'click',()=>{dialog.showModal();document.documentElement.classList.add('viewing-property')})
    on(dialog.querySelector('.close-dossier'),'click',()=>dialog.close())
    on(dialog.querySelector('a'),'click',()=>dialog.close())
    on(dialog,'click',e=>{if(e.target===dialog)dialog.close()})
    on(dialog,'close',()=>document.documentElement.classList.remove('viewing-property'))
  })
  let saved = new Set()
  try {
    const stored = JSON.parse(localStorage.getItem('aps.saved') || '[]')
    if (Array.isArray(stored)) saved = new Set(stored.filter(id => typeof id === 'string'))
  } catch { /* Storage can be unavailable in a private browsing session. */ }
  const saveButtons = [...root.querySelectorAll('[data-save]')]
  const catalogue = find('.catalogue')
  const search = catalogue?.querySelector('.finder')
  const shortlist = find('[data-shortlist]')
  function syncFilters() {
    if (!catalogue) return
    const params = new URLSearchParams(location.search)
    for (const key of ['q','type','budget']) search.elements[key].value = params.get(key) || ''
    shortlist.setAttribute('aria-pressed', String(params.get('saved') === '1'))
    renderCollection()
  }
  function renderCollection() {
    for (const button of saveButtons) {
      const selected = saved.has(button.dataset.save)
      button.setAttribute('aria-pressed', String(selected))
    }
    if (!catalogue) return
    let count = 0
    const { q, type, budget } = search.elements
    for (const card of catalogue.querySelectorAll('[data-category]')) {
      const { category, price, search: keywords } = card.dataset
      const matches = keywords.includes(q.value.trim().toLowerCase()) &&
        (!type.value || category === type.value) &&
        (!budget.value || (price !== '' && Number(price) <= Number(budget.value))) &&
        (shortlist.getAttribute('aria-pressed') !== 'true' || saved.has(card.querySelector('[data-save]').dataset.save))
      card.hidden = !matches
      if (matches) count++
    }
    find('.match-count').textContent = count + (count === 1 ? ' property' : ' properties')
    find('.empty').hidden = count > 0
    shortlist.textContent = 'Saved properties (' + saved.size + ')'
  }
  function applyFilters() {
    const params = new URLSearchParams(new FormData(search))
    for (const key of ['q','type','budget']) if (!params.get(key)) params.delete(key)
    if (shortlist.getAttribute('aria-pressed') === 'true') params.set('saved','1')
    history.pushState(null,'',location.pathname + (params.size ? '?' + params : ''))
    renderCollection()
  }
  on(search,'submit',e=>{e.preventDefault();applyFilters()})
  on(shortlist,'click',()=>{
    shortlist.setAttribute('aria-pressed',String(shortlist.getAttribute('aria-pressed') !== 'true'))
    applyFilters()
  })
  on(window,'popstate',syncFilters)
  for (const button of saveButtons) on(button,'click',()=>{
    const id = button.dataset.save
    if (saved.has(id)) saved.delete(id)
    else saved.add(id)
    try { localStorage.setItem('aps.saved',JSON.stringify([...saved])) } catch {}
    renderCollection()
  })
  if (catalogue) syncFilters()
  else renderCollection()

  const calculator = find('.loan-panel')
  if (calculator) {
    const money = new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0})
    const recalculate = () => {
      const fields = [...calculator.querySelectorAll('input')]
      const valid = fields.every(input => input.value !== '' && input.validity.valid)
      const [loan,annual,years] = fields.map(input => input.valueAsNumber)
      const rate = annual / 1200
      const months = years * 12
      const emi = rate ? loan * rate / -Math.expm1(-months * Math.log1p(rate)) : loan / months
      find('#emi-value').textContent = valid ? money.format(emi) : '—'
      find('#interest-total').textContent = valid ? 'Total interest over ' + years + ' years · ' + money.format(Math.max(0,emi * months - loan)) : 'Enter a valid amount, rate and tenure.'
    }
    on(calculator,'input',recalculate)
    recalculate()
  }
  const form=find('[data-enquiry]')
  if(form){
    const interest = new URLSearchParams(location.search).get('interest')
    if(interest==='residential'||interest==='commercial')form.elements.namedItem('interest').value=interest[0].toUpperCase()+interest.slice(1)+' advisory'
    const property = new URLSearchParams(location.search).get('property')
    if (property) form.elements.message.value = 'I am interested in ' + property + '. '
    form.querySelector('button').disabled=false
    on(form,'input',e=>{e.target.setCustomValidity('');find('.result').textContent=''})
    on(form,'submit',e=>{e.preventDefault()
      for(const key of ['name','message']){const input=form.elements.namedItem(key);if(!input.value.trim()){input.setCustomValidity('Please enter '+(key==='name'?'your name':'your enquiry')+'.');input.reportValidity();return}}
      const data = new FormData(form)
      const brief = ['APS Group | Property enquiry',data.get('name'),data.get('email'),data.get('interest'),'',data.get('message')].join('\n')
      if (form.dataset.inbox) {
        const subject = encodeURIComponent('APS Group · ' + data.get('interest'))
        location.href = 'mailto:' + form.dataset.inbox + '?subject=' + subject + '&body=' + encodeURIComponent(brief)
        find('.result').textContent = 'Continue in your email app to send the enquiry.'
        return
      }
      const url = URL.createObjectURL(new Blob([brief],{type:'text/plain;charset=utf-8'}))
      const download = document.createElement('a')
      download.href = url
      download.download = 'aps-property-brief.txt'
      download.click()
      setTimeout(()=>URL.revokeObjectURL(url),1000)
      find('.result').textContent='Your brief is ready to share. Download requested.'
    })
  }
  let practiceObserver
  const sequence=find('.practice-sequence')
  if(sequence && 'IntersectionObserver' in window){
    practiceObserver=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting)sequence.classList.toggle('commercial',entry.target.dataset.practice==='commercial')
    },{rootMargin:'-40% 0px -15% 0px'})
    sequence.querySelectorAll('[data-practice]').forEach(el=>practiceObserver.observe(el))
  }
  let observer
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('arrive');observer.unobserve(entry.target)}}))
    root.querySelectorAll('.section-title,.lead>div,.property-photo,.practice-detail>div,.field-notes>div,.property-story aside,.firm-intro>div,.principles article').forEach(el=>observer.observe(el))
  }
  return ()=>{events.abort();observer?.disconnect();practiceObserver?.disconnect();document.documentElement.classList.remove('viewing-property')}
}
