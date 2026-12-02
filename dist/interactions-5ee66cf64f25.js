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
  root.querySelectorAll('.filters button').forEach(btn=>on(btn,'click',()=>{
    root.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
    root.querySelectorAll('[data-category]').forEach(card=>card.hidden=btn.textContent!=='All properties'&&card.dataset.category!==btn.textContent)
  }))
  const form=find('form')
  if(form){
    const interest = new URLSearchParams(location.search).get('interest')
    if(interest==='residential'||interest==='commercial')form.elements.namedItem('interest').value=interest[0].toUpperCase()+interest.slice(1)+' advisory'
    form.querySelector('button').disabled=false
    on(form,'input',e=>{e.target.setCustomValidity('');find('.result').textContent=''})
    on(form,'submit',e=>{e.preventDefault()
      for(const key of ['name','message']){const input=form.elements.namedItem(key);if(!input.value.trim()){input.setCustomValidity('Please enter '+(key==='name'?'your name':'your enquiry')+'.');input.reportValidity();return}}
      find('.result').textContent='Preview complete. Your enquiry passed validation. No message was sent or saved.'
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
