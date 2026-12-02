import { useEffect, useRef } from 'react'
import { page, descriptions } from './pages.mjs'
import { activate } from './interactions.mjs'
import type { View } from './pages.mjs'
export function head(view: View) {
  const [title, description] = descriptions[view]
  return {meta: [{title}, {name:'description',content:description},{property:'og:title',content:title},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'},{property:'og:image',content:'/images/residence.webp'}],links:[{rel:'stylesheet',href:'/aps.css'},{rel:'icon',href:'/aps-mark.svg'}]}
}
export function Presentation({view}: {view: View}) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => { if(root.current) return activate(root.current) }, [view])
  return <div ref={root} dangerouslySetInnerHTML={{__html:page(view)}} />
}
