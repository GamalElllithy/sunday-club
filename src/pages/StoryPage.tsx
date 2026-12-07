import { Link } from 'react-router-dom'
import { useApp } from '../ctx'
import { IMG } from '../data'
import PageHead from './PageHead'
import { Statement, Stats } from '../components/Sections'

export default function StoryPage() {
  const { t } = useApp()
  const ch = [
    { n: '01', img: IMG.croissant2, bg: 'bg-cream', en: 'It starts at dawn', ar: 'بتبدأ مع الفجر', den: 'Before the doors open, the ovens are already going. Croissants get three days of folding. Sourdough gets a whole night. We do not skip steps, we just start earlier.', dar: 'قبل ما الباب يتفتح، الأفران بتكون شغالة. الكرواسون ياخد ٣ أيام طي، والسوردو ليلة كاملة. مبنقفزش خطوات، بنبدأ بدري بس.' },
    { n: '02', img: IMG.latte3, bg: 'bg-peach', en: 'Coffee is a ritual', ar: 'القهوة طقس', den: 'Every morning we dial the grinder in again, because beans change and so does the weather. A good cup is a small promise kept.', dar: 'كل صباح بنظبط الطاحونة من جديد، لأن البن بيتغير زي الجو. الكوباية الحلوة وعد صغير بنوفيه.' },
    { n: '03', img: IMG.cafe, bg: 'bg-pistachio', en: 'A club, not a crowd', ar: 'نادي مش زحمة', den: 'We named it a club because regulars became friends, and friends became the reason we stay open late on Sundays.', dar: 'سميناه نادي لأن الزبائن بقوا أصحاب، والأصحاب بقوا سبب إننا نفضل فاتحين لآخر الأحد.' },
  ]
  return (
    <>
      <PageHead kick={t('OUR STORY', 'حكايتنا')} title={t('Slow food for fast lives.', 'أكل هادي لحياة سريعة.')} sub={t('How a Sunday habit became a cafe.', 'إزاي عادة يوم الأحد بقت كافيه.')} img={IMG.spread} />
      <Statement en="We believe the best part of the day is the part nobody schedules. So we made a place that gives it back." ar="إحنا مؤمنين إن أحلى جزء في اليوم هو اللي محدش بيحطه في جدول. فعملنا مكان يرجعهولك." />
      {ch.map((c, i) => (
        <section key={c.n} className={`${c.bg} px-[5vw] py-20`}>
          <div className={`mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 ${i % 2 ? 'lg:[&>div:first-child]:order-2' : ''}`}>
            <div data-reveal className="overflow-hidden rounded-t-[999px] rounded-b-[40px] border-[6px] border-cocoa shadow-[0_14px_0_rgba(43,24,16,.16)]"><img loading="lazy" decoding="async" data-parallax="12" src={c.img} alt="" className="aspect-[4/5] size-full scale-[1.15] object-cover" /></div>
            <div><div className="ltr-force font-display text-8xl font-black text-zest" data-reveal>{c.n}</div><h2 className="h2 mt-2" data-reveal>{t(c.en, c.ar)}</h2><p className="mt-5 max-w-lg text-lg" data-reveal>{t(c.den, c.dar)}</p></div>
          </div>
        </section>
      ))}
      <Stats />
      <section className="bg-blueberry px-[5vw] py-24 text-center text-butter">
        <blockquote className="mx-auto max-w-4xl font-display text-[clamp(1.8rem,4.4vw,3.6rem)] font-black leading-tight" data-reveal>{t('“Come hungry. Leave slower.”', '«تعالى جعان. وامشي أهدى.»')}</blockquote>
        <Link to="/reserve" className="btn mt-10" data-reveal>{t('Save your table', 'احجز طاولتك')}</Link>
      </section>
    </>
  )
}
