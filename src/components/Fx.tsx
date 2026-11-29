import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import { useApp } from '../ctx'

export let introDone = false
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** First-load intro: a sun rises, the wordmark lands, the curtain lifts. */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: () => { introDone = true; gsap.set(root.current, { display: 'none' }) } })
      tl.from('.pl-sun', { yPercent: 120, duration: 1, ease: 'power3.out' })
        .from('.pl-word span', { yPercent: 120, duration: 0.7, stagger: 0.12, ease: 'power4.out' }, 0.35)
        .to('.pl-sun', { scale: 1.1, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 1.0)
        .to(root.current, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, 1.7)
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <div ref={root} className="fixed inset-0 z-[300] grid place-items-center overflow-hidden bg-butter">
      <div className="pl-sun absolute bottom-0 left-1/2 size-[70vmin] -translate-x-1/2 translate-y-1/2 rounded-full bg-zest" />
      <div className="pl-word ltr-force relative z-10 font-display text-[clamp(3rem,11vw,8rem)] font-black leading-none tracking-[-.04em]">
        <span className="inline-block overflow-hidden"><span className="inline-block">Sunday</span></span>
        <span className="inline-block overflow-hidden"><i className="inline-block text-blueberry">Club</i></span>
      </div>
    </div>
  )
}

/** Colour wipe on every route change. */
export function PageWipe() {
  const { pathname } = useLocation()
  const el = useRef<HTMLDivElement>(null)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    gsap.fromTo(el.current, { yPercent: 0, display: 'block' }, { yPercent: -100, duration: 0.8, ease: 'power4.inOut', onComplete: () => { gsap.set(el.current, { display: 'none' }) } })
  }, [pathname])
  return <div ref={el} className="pointer-events-none fixed inset-0 z-[200] hidden bg-zest"><div className="absolute inset-x-0 bottom-0 h-24 translate-y-full rounded-b-[100%] bg-zest" /></div>
}

/** Thin scroll progress bar. */
export function Progress() {
  const bar = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const f = () => { const h = document.documentElement.scrollHeight - innerHeight; if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})` }
    addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f)
  }, [])
  return <div ref={bar} className="fixed inset-x-0 top-0 z-[80] h-1 origin-left scale-x-0 bg-blueberry rtl:origin-right" />
}

/** Cursor blob (mouse only) and magnetic buttons. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const { t } = useApp()
  const label = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || reduced()) return
    const x = gsap.quickTo(dot.current, 'x', { duration: 0.35, ease: 'power3' }), y = gsap.quickTo(dot.current, 'y', { duration: 0.35, ease: 'power3' })
    gsap.set(dot.current, { opacity: 0 })
    const move = (e: PointerEvent) => {
      gsap.to(dot.current, { opacity: 1, duration: 0.2 }); x(e.clientX); y(e.clientY)
      const tg = e.target as HTMLElement
      const big = tg.closest?.('a,button,[data-hot]')
      const txt = (tg.closest?.('[data-cursor]') as HTMLElement | null)?.dataset.cursor || ''
      gsap.to(dot.current!.firstElementChild, { scale: txt ? 4.2 : big ? 2.4 : 1, duration: 0.3, ease: 'power3.out' })
      if (label.current) label.current.textContent = txt
      const m = tg.closest?.('.btn') as HTMLElement | null
      document.querySelectorAll<HTMLElement>('.btn').forEach((b) => { if (b !== m) gsap.to(b, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,.5)', overwrite: 'auto' }) })
      if (m) { const r = m.getBoundingClientRect(); gsap.to(m, { x: (e.clientX - r.left - r.width / 2) * 0.22, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.3 }) }
    }
    addEventListener('pointermove', move); return () => removeEventListener('pointermove', move)
  }, [])
  void t
  return <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[250] hidden [@media(pointer:fine)]:block"><div className="-ms-2.5 -mt-2.5 grid size-5 place-items-center rounded-full bg-zest/85 mix-blend-multiply"><span ref={label} className="absolute whitespace-nowrap text-[5px] font-bold text-cocoa" /></div></div>
}
