import { useEffect, useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

let lenis: Lenis | null = null

/** Smooth scrolling (Lenis) wired into GSAP ScrollTrigger. */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis?.raf(time * 1000)
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(tick); lenis?.destroy(); lenis = null }
  }, [])
}

/** Scroll-to-top on route change + reveal and parallax animations (ScrollTrigger). */
export function useAnimations() {
  const { pathname } = useLocation()
  useLayoutEffect(() => {
    lenis ? lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0)
    const ctx = gsap.context(() => {
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 90%', once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, stagger: 0.09, ease: 'power3.out', overwrite: true }),
      })
      gsap.set('[data-reveal]', { opacity: 0, y: 40 })
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const s = parseFloat(el.dataset.parallax || '40')
        gsap.fromTo(el, { yPercent: -s / 2 }, { yPercent: s / 2, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
      gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
        gsap.from(el.children, { yPercent: 110, opacity: 0, duration: 1, stagger: 0.12, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
      })
    })
    const r = setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => { clearTimeout(r); ctx.revert() }
  }, [pathname])
}
