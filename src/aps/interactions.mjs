export function activate(root) {
  const find = selector => root.querySelector(selector)
  const events = new AbortController()
  const on = (el, name, fn) => el?.addEventListener(name, fn, {signal:events.signal})
  const menu = find('.menu-toggle'), nav = find('nav')
  function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close':'Menu'}
  on(menu,'click',()=>toggle(!nav.classList.contains('open')))
  on(nav,'click',()=>toggle(false))
  on(document,'keydown',e=>{if(e.key==='Escape'&&nav?.classList.contains('open')){toggle(false);menu.focus()}})
  const catalogue = find('.catalogue'), filter = catalogue?.querySelector('.project-finder')
  if (filter) {
    const fields = [...filter.querySelectorAll('input,select')], cards = [...catalogue.querySelectorAll('.project-card')]
    function sync(){
      const params=new URLSearchParams(location.search)
      for(const field of fields) field.value=params.get(field.name)||''
      const data=new FormData(filter)
      const terms=String(data.get('q')||'').toLowerCase().trim().split(/\s+/).filter(Boolean)
      const type=data.get('type'), budget=data.get('budget'), stage=data.get('stage')
      let count=0
      for(const card of cards){
        const d=card.dataset
        const match=terms.every(term=>d.search.includes(term))&&(!type||type===d.category)&&(!stage||stage===d.stage)&&(!budget||(d.price!==''&&Number(d.price)<=Number(budget)))
        card.hidden=!match
        if(match) count++
      }
      find('.match-count').textContent=count+' '+(count===1?'project':'projects')
      find('.empty').hidden=count!==0
    }
    on(filter,'submit',e=>{
      e.preventDefault()
      const params=new URLSearchParams()
      for(const [k,v] of new FormData(filter)) if(v.trim()) params.set(k,v.trim())
      history.pushState(null,'',location.pathname+(params.size?'?'+params:''))
      sync()
    })
    on(window,'popstate',sync)
    sync()
  }
  const form=find('[data-enquiry]')
  if(form){
    const project = new URLSearchParams(location.search).get('project')
    if(project) form.elements.project.value=project.slice(0,120)
    form.querySelector('button').disabled=false
    on(form,'input',e=>{e.target.setCustomValidity('');find('.result').textContent=''})
    on(form,'submit',e=>{
      e.preventDefault()
      for(const key of ['name','reply']){const field=form.elements[key];if(!field.value.trim()){field.setCustomValidity('Please fill in this field.');field.reportValidity();return}}
      const data=new FormData(form)
      const content=['APS Group · Project enquiry','Project or developer: '+data.get('project'),'Name: '+data.get('name'),'Phone or email: '+data.get('reply'),'Requirements: '+data.get('message')].join('\n')
      const url=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}))
      const link=document.createElement('a')
      link.href=url;link.download='aps-project-enquiry.txt';link.click()
      setTimeout(()=>URL.revokeObjectURL(url),1000)
      find('.result').textContent='Brief downloaded. Nothing was sent to APS Group.'
    })
  }
  return ()=>events.abort()
}
