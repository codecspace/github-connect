/** The first view is rendered in HTML. Playback only begins after activation. */
export function setupGallery(hero, signal) {
  if (!hero) return
  const frames = Array.from(hero.querySelectorAll('.gallery-frame'))
  const selectors = Array.from(hero.querySelectorAll('[data-view]'))
  const counter = hero.querySelector('.counter')
  const caption = hero.querySelector('.frame-caption')
  const toggle = hero.querySelector('.playback')
  const meter = hero.querySelector('.play-meter i')
  const preference = matchMedia('(prefers-reduced-motion: reduce)')
  const duration = 7500
  let current = 0
  let playing = !preference.matches
  let visible = true
  let timer
  let progress

  function schedule() {
    clearTimeout(timer)
    progress?.cancel()
    const running = playing && visible && !document.hidden
    toggle.textContent = playing ? 'Ⅱ' : '▶'
    toggle.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow')
    hero.classList.toggle('gallery-playing', running && !preference.matches)
    if (!running) return
    if (!preference.matches) {
      progress = meter.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}], {duration,fill:'forwards'})
    }
    timer = setTimeout(() => select(current + 1), duration)
  }
  function select(index) {
    current = (index + frames.length) % frames.length
    frames.forEach((frame,i) => frame.classList.toggle('is-current',i === current))
    selectors.forEach((button,i) => button.setAttribute('aria-pressed',String(i === current)))
    counter.firstChild.textContent = String(current + 1).padStart(2,'0') + ' '
    caption.textContent = frames[current].dataset.caption
    schedule()
  }
  function manual(index) {
    playing = false
    select(index)
  }
  for (const button of selectors) button.addEventListener('click',()=>manual(Number(button.dataset.view)),{signal})
  for (const button of hero.querySelectorAll('[data-step]')) {
    button.addEventListener('click',()=>manual(current + Number(button.dataset.step)),{signal})
  }
  toggle.addEventListener('click',()=>{playing = !playing; schedule()},{signal})
  preference.addEventListener('change',()=>{playing = !preference.matches; schedule()},{signal})
  document.addEventListener('visibilitychange',schedule,{signal})
  const observer = new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()})
  observer.observe(hero)
  signal.addEventListener('abort',()=>{clearTimeout(timer);progress?.cancel();observer.disconnect()},{once:true})
  schedule()
}
