import { Link } from 'react-router-dom'
import { Cake, Laptop, ShoppingBag, Users } from 'lucide-react'
import { useApp } from '../ctx'
import { IMG } from '../data'
import PageHead from './PageHead'

export default function ExperiencePage() {
  const { t } = useApp()
  const cards = [
    { i: <Users />, img: IMG.spread, c: 'bg-butter', en: 'Friday brunch', ar: 'برانش الجمعة', den: 'Long tables, shared plates and a playlist that does not rush. Bring the whole group.', dar: 'ترابيزات طويلة وأطباق للمشاركة وبلاي ليست هادية. هات الشلة كلها.' },
    { i: <Cake />, img: IMG.crepe, c: 'bg-peach', en: 'Celebrations', ar: 'مناسباتك', den: 'Birthdays, small engagements, just-because. Tell us and we bring the candle with the crepes.', dar: 'أعياد ميلاد وخطوبات صغيرة وأي سبب. قولنا ونجيب الشمعة مع الكريب.' },
    { i: <Laptop />, img: IMG.latte3, c: 'bg-pistachio', en: 'Work from the club', ar: 'شغل من النادي', den: 'Fast wifi, a plug at every window seat and coffee refills that arrive before you notice.', dar: 'واي فاي سريع وفيشة عند كل شباك وقهوة بتيجي قبل ما تاخد بالك.' },
    { i: <ShoppingBag />, img: IMG.bread, c: 'bg-butter', en: 'Take it home', ar: 'خده معاك', den: 'Warm loaves, croissant boxes and cold brew for the road. Order ahead on WhatsApp.', dar: 'عيش سخن وبوكس كرواسون وكولد برو للطريق. اطلب قبلها على واتساب.' },
  ]
  return (
    <>
      <PageHead kick={t('THE EXPERIENCE', 'التجربة')} title={t('Pick your kind of Sunday.', 'اختار أحدك.')} sub={t('Same table, four ways to spend it.', 'نفس الطاولة، وأربع طرق تقضيها.')} img={IMG.cafe} />
      <section className="grid gap-6 px-[5vw] py-20 md:grid-cols-2">
        {cards.map((c) => (
          <article key={c.en} data-reveal data-cursor={t('Hi', 'أهلا')} className={`group overflow-hidden rounded-[40px] ${c.c} shadow-[0_8px_0_rgba(43,24,16,.14)] transition duration-500 hover:-translate-y-2 hover:-rotate-1`}>
            <div className="overflow-hidden"><img src={c.img} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-110" /></div>
            <div className="p-8"><div className="mb-4 grid size-12 place-items-center rounded-full bg-cocoa text-butter transition group-hover:rotate-12">{c.i}</div><h2 className="font-display text-3xl font-black">{t(c.en, c.ar)}</h2><p className="mt-2 max-w-md text-lg opacity-85">{t(c.den, c.dar)}</p></div>
          </article>
        ))}
      </section>
      <section className="px-[5vw] pb-10 text-center"><Link to="/reserve" className="btn">{t('Reserve a table', 'احجز طاولة')}</Link></section>
    </>
  )
}
