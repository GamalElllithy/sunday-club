import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Plus, X } from 'lucide-react'
import { useApp } from '../ctx'
import { IMG, dishById } from '../data'
gsap.registerPlugin(ScrollTrigger)

/** Big statement whose words light up as you scroll. */
export function Statement({ en, ar }: { en: string; ar: string }) {
  const { t, lang } = useApp()
  const ref = useRef<HTMLParagraphElement>(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.sw', { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'bottom 45%', scrub: true } })
    }, ref)
    return () => ctx.revert()
  }, [lang])
  return (
    <section className="px-[5vw] py-32">
      <p ref={ref} className="mx-auto max-w-6xl font-display text-[clamp(2rem,5.2vw,4.6rem)] font-black leading-[1.08] tracking-[-.03em]">
        {t(en, ar).split(' ').map((w, i) => <span key={i} className="sw inline-block pe-[.28em]">{w}</span>)}
      </p>
    </section>
  )
}

/** Dishes slide sideways while the section stays pinned (desktop). Native swipe on phones. */
export function SignatureScroll() {
  const { t, add, egp, lang } = useApp()
  const sec = useRef<HTMLElement>(null), track = useRef<HTMLDivElement>(null)
  const [n, setN] = useState(1)
  const ids = ['s1', 's2', 's5', 's6', 'k1', 'c1', 'b2', 's4']
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const dist = () => track.current!.scrollWidth - window.innerWidth + window.innerWidth * 0.1
      gsap.to(track.current, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: sec.current, pin: true, scrub: 0.8, start: 'top top', end: () => '+=' + dist(), invalidateOnRefresh: true,
        onUpdate: (s) => { setN(Math.min(ids.length, Math.floor(s.progress * ids.length) + 1)); gsap.set('.sig-bar', { scaleX: s.progress }) } } })
    })
    return () => mm.revert()
  }, [lang])
  return (
    <section ref={sec} className="relative bg-peach py-20 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:pb-0 lg:pt-20">
      <div className="mb-8 flex items-end justify-between gap-4 px-[5vw]">
        <div><span className="kick">{t('SIGNATURES', 'الأطباق المميزة')}</span><h2 className="h2 mt-4">{t('The ones everyone orders.', 'اللي كله بيطلبه.')}</h2></div>
        <div className="ltr-force hidden font-display text-6xl font-black text-zest lg:block">0{n}<span className="text-2xl text-cocoa/40">/0{ids.length}</span></div>
      </div>
      <div className="overflow-x-auto px-[5vw] pb-4 [scrollbar-width:none] lg:overflow-visible lg:pb-0">
        <div ref={track} dir="ltr" className="flex w-max gap-6 lg:ps-0">
          {ids.map((id, i) => {
            const d = dishById(id)
            return (
              <article key={id} dir={lang === 'ar' ? 'rtl' : 'ltr'} data-cursor={t('Add', 'أضف')} className="group w-[76vw] max-w-[400px] shrink-0 rounded-[36px] bg-milk p-3 shadow-[0_8px_0_rgba(43,24,16,.12)] transition-transform duration-500 hover:-translate-y-2 hover:-rotate-1 lg:w-[26vw]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[28px]"><img loading="lazy" decoding="async" src={d.img} alt={t(d.en, d.ar)} className="sig-img size-full object-cover" /><span className="absolute start-4 top-6 rounded-full bg-cocoa px-3 py-1 font-display text-sm font-bold text-butter">0{i + 1}</span></div>
                <div className="flex items-center justify-between gap-3 px-3 pb-3 pt-4">
                  <div><h3 className="font-display text-xl font-black leading-tight">{t(d.en, d.ar)}</h3><p className="text-sm font-bold text-zest">{egp(d.price)}</p></div>
                  <button aria-label="Add" onClick={() => add({ key: d.id, en: d.en, ar: d.ar, price: d.price })} className="grid size-12 shrink-0 place-items-center rounded-full bg-zest text-white transition hover:rotate-90 hover:scale-110 cursor-pointer"><Plus /></button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
      <div className="mx-[5vw] mt-8 hidden h-1.5 overflow-hidden rounded-full bg-cocoa/10 lg:block"><div className="sig-bar h-full origin-left scale-x-0 rounded-full bg-zest" /></div>
    </section>
  )
}

const STEPS = [
  { time: '08:00', img: IMG.croissant, bg: 'bg-butter', en: 'You arrive', ar: 'بتوصل', den: 'The door opens and the bakery smell finds you first. Pick the table with the best light.', dar: 'الباب بيتفتح وريحة المخبز بتسبقك. اختار الطاولة اللي فيها أحلى ضوء.' },
  { time: '09:30', img: IMG.panHoney, bg: 'bg-peach', en: 'You order slow', ar: 'بتطلب على مهل', den: 'Pancakes stacked high, honey on the side. Nobody is asking you to decide fast.', dar: 'بانكيك عالي وعسل على جنب. محدش بيستعجلك تقرر.' },
  { time: '11:00', img: IMG.latte2, bg: 'bg-pistachio', en: 'You linger', ar: 'بتقعد', den: 'Second coffee. A good book. A friend who needs to tell you everything.', dar: 'قهوة تانية. كتاب حلو. وصاحب عنده حكاية يحكيها.' },
  { time: '13:00', img: IMG.waffle, bg: 'bg-butter', en: 'One more round', ar: 'جولة كمان', den: 'Because a waffle after noon is still brunch. We decided.', dar: 'لأن الوافل بعد الضهر لسه برانش. إحنا قررنا.' },
]

/** A day at the club: pinned scroll story with a changing backdrop (desktop). Stacked cards on phones. */
export function SlowMorning() {
  const { t, lang } = useApp()
  const sec = useRef<HTMLElement>(null)
  const [a, setA] = useState(0)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      ScrollTrigger.create({ trigger: sec.current, pin: true, start: 'top top', end: '+=' + STEPS.length * 70 + '%', scrub: true, onUpdate: (s) => setA(Math.min(STEPS.length - 1, Math.floor(s.progress * STEPS.length))) })
    })
    return () => mm.revert()
  }, [lang])
  const s = STEPS[a]
  return (
    <>
      <section ref={sec} className={`relative hidden h-screen items-center overflow-hidden px-[5vw] transition-colors duration-700 lg:grid lg:grid-cols-2 ${s.bg}`}>
        <div>
          <span className="kick">{t('A SLOW MORNING', 'صباح هادي')}</span>
          <div key={a} className="popin">
            <div className="ltr-force mt-6 font-display text-[11vw] font-black leading-[.85] tracking-[-.05em] text-zest xl:text-[9rem]">{s.time}</div>
            <h3 className="mt-4 font-display text-5xl font-black tracking-tight">{t(s.en, s.ar)}</h3>
            <p className="mt-4 max-w-md text-xl">{t(s.den, s.dar)}</p>
          </div>
          <div className="mt-10 flex gap-2.5">{STEPS.map((_, i) => <span key={i} className={`h-2 rounded-full bg-cocoa transition-all duration-500 ${i === a ? 'w-14' : 'w-2 opacity-25'}`} />)}</div>
        </div>
        <div className="relative mx-auto aspect-[4/5] h-[72vh]">
          {STEPS.map((x, i) => (
            <div key={i} className={`absolute inset-0 overflow-hidden rounded-t-[999px] rounded-b-[44px] border-[6px] border-cocoa shadow-[0_14px_0_rgba(43,24,16,.18)] transition-all duration-700 ${i === a ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`} style={{ transform: i === a ? 'rotate(0)' : 'rotate(5deg) scale(.9)' }}>
              <img loading="lazy" decoding="async" src={x.img} alt="" className="size-full object-cover" />
            </div>
          ))}
        </div>
      </section>
      <section className="bg-butter px-[5vw] py-20 lg:hidden">
        <span className="kick">{t('A SLOW MORNING', 'صباح هادي')}</span>
        <div className="mt-8 grid gap-6">
          {STEPS.map((x, i) => (
            <div key={i} data-reveal className="overflow-hidden rounded-[32px] bg-milk shadow-[0_6px_0_rgba(43,24,16,.14)]">
              <img loading="lazy" decoding="async" src={x.img} alt="" className="aspect-[16/10] w-full object-cover" />
              <div className="p-6"><div className="ltr-force font-display text-5xl font-black text-zest">{x.time}</div><h3 className="mt-1 font-display text-2xl font-black">{t(x.en, x.ar)}</h3><p className="mt-1 opacity-80">{t(x.den, x.dar)}</p></div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

const SPOTS = [
  { x: 35, y: 38, id: 'b3' }, { x: 36, y: 79, id: 'b4' }, { x: 63, y: 66, id: 's5' }, { x: 54, y: 48, id: 'c1' }, { x: 76, y: 22, id: 'c3' },
]
/** Tap the hotspots on a real brunch table to meet the dishes. */
export function BrunchTable() {
  const { t, add, egp } = useApp()
  const [o, setO] = useState<number | null>(0)
  useEffect(() => { const f = (e: KeyboardEvent) => e.key === 'Escape' && setO(null); addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [])
  const d = o === null ? null : dishById(SPOTS[o].id)
  return (
    <section className="px-[5vw] py-28">
      <div className="mb-10 max-w-2xl" data-reveal><span className="kick">{t('THE BRUNCH TABLE', 'ترابيزة البرانش')}</span><h2 className="h2 mt-4">{t('Poke around the table.', 'لف على الترابيزة.')}</h2><p className="mt-4 text-lg opacity-80">{t('Tap a glowing dot to see what is on the table and add it to your order.', 'دوس على النقطة المنورة تشوف الطبق وضيفه لطلبك.')}</p></div>
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[40px] border-[6px] border-cocoa shadow-[0_14px_0_rgba(43,24,16,.16)]" data-reveal>
        <img loading="lazy" decoding="async" src={IMG.spread} alt="Brunch table" className="aspect-[3/2] w-full object-cover max-md:aspect-[4/5]" style={{ objectPosition: 'center' }} />
        {SPOTS.map((s, i) => (
          <button key={i} aria-label="Dish" onClick={() => setO(i)} className="group absolute z-10 -ms-5 -mt-5 grid size-10 place-items-center cursor-pointer" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
            <span className="absolute size-10 animate-ping rounded-full bg-butter/80" />
            <span className={`relative grid size-8 place-items-center rounded-full border-[3px] border-cocoa transition-all duration-300 ${o === i ? 'scale-125 bg-zest text-white' : 'bg-butter group-hover:scale-125'}`}><Plus size={16} /></span>
          </button>
        ))}
        {d && (
          <div key={o} className="popin absolute inset-x-3 bottom-3 flex items-center gap-4 rounded-[28px] bg-milk p-3 pe-5 shadow-[0_6px_0_rgba(43,24,16,.2)] md:inset-x-auto md:bottom-6 md:start-6 md:w-[380px]">
            <img loading="lazy" decoding="async" src={d.img} alt="" className="size-20 shrink-0 rounded-2xl object-cover" />
            <div className="min-w-0 flex-1"><b className="block font-display text-lg leading-tight">{t(d.en, d.ar)}</b><span className="text-sm font-bold text-zest">{egp(d.price)}</span></div>
            <button className="btn !px-4 !py-2.5 text-sm" onClick={() => add({ key: d.id, en: d.en, ar: d.ar, price: d.price })}><Plus size={16} /> {t('Add', 'أضف')}</button>
            <button aria-label="Close" onClick={() => setO(null)} className="absolute -end-2 -top-2 grid size-7 place-items-center rounded-full bg-cocoa text-cream cursor-pointer"><X size={14} /></button>
          </div>
        )}
      </div>
    </section>
  )
}

/** Animated counters. */
export function Stats() {
  const { t, num, lang } = useApp()
  const ref = useRef<HTMLDivElement>(null)
  const items = [
    { v: 18, s: '', en: 'dishes on the menu', ar: 'صنف في المنيو' },
    { v: 6, s: 'AM', en: 'first bake', ar: 'أول خبزة', arS: 'ص' },
    { v: 49, s: '', d: 10, en: 'average rating', ar: 'متوسط التقييم' },
    { v: 1200, s: '+', en: 'club members', ar: 'عضو في النادي' },
  ]
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.cnt').forEach((el) => {
        const end = +el.dataset.v!, d = +(el.dataset.d || 1), o = { n: 0 }
        gsap.to(o, { n: end, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, onUpdate: () => { const v = o.n / d; el.textContent = num(d > 1 ? v.toFixed(1) : Math.round(v).toLocaleString('en')) } })
      })
    }, ref)
    return () => ctx.revert()
  }, [lang])
  return (
    <section ref={ref} className="bg-pistachio px-[5vw] py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-10 text-center lg:grid-cols-4">
        {items.map((s) => (
          <div key={s.en} data-reveal><div className="font-display text-[clamp(3rem,7vw,5.5rem)] font-black leading-none text-blueberry"><span className="cnt" data-v={s.v} data-d={s.d || 1}>0</span>{lang === 'ar' && s.arS ? s.arS : s.s}</div><p className="mt-2 font-bold">{t(s.en, s.ar)}</p></div>
        ))}
      </div>
    </section>
  )
}
