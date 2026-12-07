import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'; import 'swiper/css/pagination'; 
import { ArrowUpRight, Coffee, Croissant, Sun, Wheat, Star } from 'lucide-react'
import { useApp } from '../ctx'
import { IMG } from '../data'
import Marquee from '../components/Marquee'
import { introDone } from '../components/Fx'
import { BrunchTable, SignatureScroll, SlowMorning, Statement, Stats } from '../components/Sections'

export default function Home() {
  const { t, add, egp } = useApp()
  const hero = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' }, delay: introDone ? 0 : 1.9 })
      tl.from('.h-sun', { yPercent: 70, scale: 0.7, opacity: 0, duration: 2 })
        .from('.h-line > span', { yPercent: 115, duration: 1.1, stagger: 0.15 }, 0.2)
        .from('.h-fade', { y: 24, opacity: 0, duration: 0.8, stagger: 0.1 }, 0.8)
        .from('.h-arch', { clipPath: 'inset(100% 0 0 0 round 999px)', duration: 1.3 }, 0.3)
        .from('.h-float', { scale: 0, rotate: -40, duration: 0.9, stagger: 0.15, ease: 'back.out(1.8)' }, 1)
      gsap.to('.h-float', { y: (i) => (i % 2 ? -18 : 18), repeat: -1, yoyo: true, duration: 3, ease: 'sine.inOut', stagger: 0.4 })
      const move = (e: MouseEvent) => {
        const x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5
        gsap.to('.h-arch img', { x: x * -18, y: y * -18, duration: 0.8 })
        gsap.to('.h-sun', { x: x * 30, duration: 1.2 })
      }
      window.addEventListener('mousemove', move)
      return () => window.removeEventListener('mousemove', move)
    }, hero)
    return () => ctx.revert()
  }, [])

  const features = [
    { i: <Croissant />, en: 'Baked at dawn', ar: 'بيتخبز مع الفجر', den: 'Croissants laminated for three days, sourdough proofed overnight.', dar: 'كرواسون معمول على ٣ أيام وسوردو متخمر طول الليل.' },
    { i: <Coffee />, en: 'Coffee, properly', ar: 'قهوة بجد', den: 'Specialty beans, dialed in every morning, poured slow.', dar: 'بن مختص بيتظبط كل صباح وبيتقدم على مهل.' },
    { i: <Wheat />, en: 'Real ingredients', ar: 'مكونات حقيقية', den: 'Seasonal fruit, real butter, honey and nothing artificial.', dar: 'فواكه الموسم، زبدة حقيقية وعسل من غير أي صناعي.' },
    { i: <Sun />, en: 'No rush. Ever.', ar: 'مفيش استعجال', den: 'Stay for the third coffee. Bring a book. Linger.', dar: 'خليك للقهوة التالتة. هات كتاب. اقعد براحتك.' },
  ]
    const gallery = [IMG.spread, IMG.panRed, IMG.croissant, IMG.cafe, IMG.latte2, IMG.waffle, IMG.fruit, IMG.frenchToast, IMG.panBlue]
  const reviews = [
    { en: '“The pancakes are criminal. Fluffy, buttery, gone in 4 minutes.”', ar: '«البانكيك جريمة. هش وبالزبدة وخلص في ٤ دقايق.»', n: 'Salma' },
    { en: '“Best flat white in town and nobody rushes you. Stayed 3 hours.”', ar: '«أحلى فلات وايت في البلد ومحدش بيستعجلك. قعدت ٣ ساعات.»', n: 'Omar' },
    { en: '“Our Friday brunch spot now. The bakery smell alone is worth it.”', ar: '«بقت مكان برانش الجمعة بتاعنا. ريحة المخبز لوحدها تستاهل.»', n: 'Nour & Hana' },
    { en: '“That waffle. I think about it weekly.”', ar: '«الوافل ده. بفكر فيه كل أسبوع.»', n: 'Karim' },
  ]

  return (
    <>
      <section ref={hero} className="relative grid min-h-screen items-center gap-6 overflow-hidden bg-butter px-[5vw] pb-24 pt-32 lg:grid-cols-[1.05fr_.95fr]">
        <div className="h-sun pointer-events-none absolute -bottom-[30vw] -end-[12vw] aspect-square w-[70vw] max-w-[900px]">
          <div className="spin-slow absolute inset-0 rounded-full" style={{ background: 'repeating-conic-gradient(rgba(255,255,255,.38) 0 6deg, transparent 6deg 18deg)', WebkitMask: 'radial-gradient(circle, transparent 30%, #000 31%)', mask: 'radial-gradient(circle, transparent 30%, #000 31%)' }} />
          <div className="absolute inset-[12%] rounded-full bg-zest" />
        </div>
        <div className="relative z-10">
          <h1 className="ltr-force font-display text-[clamp(4.4rem,12.5vw,11.5rem)] font-black leading-[.86] tracking-[-.045em]">
            <span className="h-line block overflow-hidden pb-2"><span className="block">Sunday</span></span>
            <span className="h-line block overflow-hidden pb-4"><span className="block italic font-extrabold text-zest">Club<em className="not-italic text-blueberry">.</em></span></span>
          </h1>
          <p className="h-fade mt-6 text-[clamp(.9rem,1.5vw,1.3rem)] font-bold tracking-[.2em] rtl:tracking-normal">{t('GOOD FOOD. SLOW MORNINGS.', 'أكل حلو. صباحات هادية.')}</p>
          <p className="h-fade mt-3.5 max-w-lg text-lg">{t('Premium brunch and all-day cafe. Fluffy pancakes, golden waffles, warm bakery and coffee worth waiting for.', 'برانش فاخر وكافيه طول اليوم. بانكيك هش، وافل دهبي، مخبوزات سخنة وقهوة تستاهل الانتظار.')}</p>
          <div className="h-fade mt-8 flex flex-wrap gap-4">
            <Link to="/menu" className="btn">{t('See the menu', 'شوف المنيو')}</Link>
            <Link to="/reserve" className="btn btn-ghost">{t('Reserve a table', 'احجز طاولة')}</Link>
          </div>
        </div>
        <div className="relative z-10 mx-auto w-full max-w-[520px] lg:max-w-none lg:justify-self-end">
          <div className="h-arch mx-auto aspect-[4/5] w-[min(440px,86%)] overflow-hidden rounded-t-[999px] rounded-b-[40px] border-[6px] border-cocoa bg-milk shadow-[0_14px_0_rgba(43,24,16,.18)]">
            <img fetchPriority="high" decoding="async" src={IMG.hero} alt="Brunch spread" className="size-full scale-110 object-cover" />
          </div>
          <div className="h-float absolute -start-2 top-[14%] size-28 overflow-hidden rounded-full border-4 border-cocoa lg:size-36"><img loading="lazy" decoding="async" src={IMG.panBlue} alt="" className="size-full object-cover" /></div>
          <div className="h-float absolute -end-2 bottom-[12%] size-28 overflow-hidden rounded-full border-4 border-cocoa lg:size-36"><img loading="lazy" decoding="async" src={IMG.latte} alt="" className="size-full object-cover" /></div>
          <div className="wob whitespace-pre-line absolute end-[2%] top-[4%] grid size-24 place-items-center rounded-full bg-blueberry text-center text-sm font-bold leading-tight text-butter shadow-[0_6px_0_rgba(43,24,16,.2)] lg:size-28">{t('No rush.\nSeriously.', 'مفيش\nاستعجال')}</div>
        </div>
      </section>
      <Marquee />

      <Statement en="Good food, slow mornings, and a table that never asks you to hurry." ar="أكل حلو، صباحات هادية، وطاولة عمرها ما تقولك استعجل." />
      <SignatureScroll />
      <SlowMorning />
      <BrunchTable />
      <section className="grid items-center gap-14 px-[5vw] pt-28 lg:grid-cols-2">
        <div className="relative" data-reveal>
          <div className="aspect-[4/3] overflow-hidden rounded-[40px] border-[6px] border-cocoa"><img loading="lazy" decoding="async" data-parallax="14" src={IMG.cafe} alt="Sunday Club interior" className="size-[120%] max-w-none -translate-y-[8%] object-cover" /></div>
          <div className="wob whitespace-pre-line absolute -bottom-6 end-4 grid size-28 place-items-center rounded-full bg-pistachio text-center text-sm font-bold leading-tight shadow-[0_6px_0_rgba(43,24,16,.2)]">{t('Open\nall day', 'مفتوح\nطول اليوم')}</div>
        </div>
        <div>
          <span className="kick" data-reveal>{t('OUR STORY', 'حكايتنا')}</span>
          <h2 className="h2 mt-4" data-reveal>{t('Every day should feel like Sunday.', 'كل يوم لازم يحس إنه أحد.')}</h2>
          <p className="mt-5 max-w-xl text-lg opacity-85" data-reveal>{t('Sunday Club is for people who refuse to rush mornings. You are not a customer here, you are a member. Come for the pancakes, stay for the light.', 'صنداي كلاب لناس بترفض تستعجل الصباح. هنا مش زبون، إنت عضو. تعالى عشان البانكيك، وابقى عشان الجو.')}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {features.map((f) => (
              <div key={f.en} data-reveal className="group rounded-3xl bg-milk p-5 shadow-[0_0_0_2px_rgba(43,24,16,.08)] transition hover:-translate-y-1.5 hover:-rotate-1">
                <div className="mb-3 grid size-11 place-items-center rounded-full bg-butter transition group-hover:rotate-12 group-hover:bg-zest group-hover:text-white">{f.i}</div>
                <b className="font-display text-lg">{t(f.en, f.ar)}</b><p className="mt-1 text-[15px] opacity-75">{t(f.den, f.dar)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative mt-28 overflow-hidden rounded-t-[60px] bg-blueberry px-[5vw] py-24 text-butter">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="kick !bg-butter !text-blueberry" data-reveal>{t('SEASONAL SPECIAL', 'الطبق الموسمي')}</span>
            <h2 className="h2 mt-4" data-reveal>{t('Strawberry Cloud Crêpes', 'كريب فراولة كلاود')}</h2>
            <p className="my-6 max-w-md text-xl text-white" data-reveal>{t('Paper-thin crêpes, whipped cream and the sweetest strawberries of the season. Here until the berries run out.', 'كريب رفيع جدًا، كريمة مخفوقة وأحلى فراولة في الموسم. موجود لحد ما الفراولة تخلص.')}</p>
            <button data-reveal className="btn" onClick={() => add({ key: 's6', en: 'Strawberry Cloud Crêpes', ar: 'كريب فراولة كلاود', price: 165 })}>{t('Add for', 'أضف بـ')} {egp(165)}</button>
          </div>
          <div className="relative mx-auto aspect-square w-[min(480px,90%)]" data-reveal>
            <div className="spin-slow absolute -inset-6 rounded-full border-[3px] border-dashed border-butter/60" />
            <img loading="lazy" decoding="async" src={IMG.crepe} alt="Strawberry crêpes" className="float size-full rounded-full border-[6px] border-butter object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-peach px-[5vw] py-24">
        <div className="mb-10" data-reveal><span className="kick">{t('FROM THE KITCHEN', 'من المطبخ')}</span><h2 className="h2 mt-4">{t('Eat with your eyes first.', 'كل بعينك الأول.')}</h2></div>
        <div className="grid auto-rows-[200px] grid-cols-2 gap-4 md:auto-rows-[260px] md:grid-cols-4">
          {gallery.map((g, i) => (
            <div key={i} data-reveal className={`group overflow-hidden rounded-[28px] border-2 border-cocoa/10 ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
              <img src={g} alt="" loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-110 group-hover:brightness-110" />
            </div>
          ))}
        </div>
      </section>

      <Stats />
      <section className="px-[5vw] py-24">
        <div className="mb-10" data-reveal><h2 className="h2">{t('Sunday people say', 'ناس الأحد بتقول')}</h2></div>
        <Swiper modules={[Autoplay, Pagination]} spaceBetween={20} slidesPerView={1.1} pagination={{ clickable: true }} autoplay={{ delay: 4200, disableOnInteraction: false }} breakpoints={{ 700: { slidesPerView: 2.1 }, 1100: { slidesPerView: 3 } }} className="!pb-12" dir={document.documentElement.dir}>
          {reviews.map((r) => (
            <SwiperSlide key={r.n} className="!h-auto"><blockquote className="h-full rounded-[28px] bg-milk p-8 shadow-[0_0_0_2px_rgba(43,24,16,.08)]">
              <div className="mb-3 flex gap-1 text-zest">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={18} fill="currentColor" />)}</div>
              <p className="font-display text-xl font-semibold leading-snug">{t(r.en, r.ar)}</p><cite className="mt-4 block text-sm font-bold not-italic text-zest">{r.n}</cite>
            </blockquote></SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="grid gap-5 px-[5vw] md:grid-cols-3">
        {[
          { to: '/build', img: IMG.panHoney, c: 'bg-butter', en: 'Build your stack', ar: 'ابني بانكيكك', den: 'Pick the base, layers and toppings.', dar: 'اختار القاعدة والطبقات والتوبينج.' },
          { to: '/club', img: IMG.latte3, c: 'bg-pistachio', en: 'Join the Club', ar: 'انضم للنادي', den: 'Every 6th coffee is on us.', dar: 'كل قهوة سادسة علينا.' },
          { to: '/reserve', img: IMG.spread, c: 'bg-peach', en: 'Save your table', ar: 'احجز طاولتك', den: 'Brunch is better with a table waiting.', dar: 'البرانش أحلى والطاولة مستنياك.' },
        ].map((c) => (
          <Link key={c.to} to={c.to} data-reveal className={`group relative flex min-h-80 flex-col justify-end overflow-hidden rounded-[32px] p-7 ${c.c}`}>
            <img loading="lazy" decoding="async" src={c.img} alt="" className="absolute inset-0 size-full object-cover opacity-90 transition duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-cocoa/80 via-cocoa/10 to-transparent" />
            <div className="relative text-cream"><h3 className="font-display text-3xl font-black">{t(c.en, c.ar)}</h3><p className="mt-1 opacity-90">{t(c.den, c.dar)}</p>
              <span className="mt-4 grid size-12 place-items-center rounded-full bg-butter text-cocoa transition group-hover:rotate-45"><ArrowUpRight /></span></div>
          </Link>
        ))}
      </section>
      
    </>
  )
}
