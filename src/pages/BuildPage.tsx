import { useMemo, useState } from 'react'
import { useApp } from '../ctx'
import { IMG } from '../data'
import PageHead from './PageHead'

const BASES = [{ en: 'Classic', ar: 'كلاسيك', p: 90 }, { en: 'Buttermilk', ar: 'بتر ميلك', p: 100 }, { en: 'Red Velvet', ar: 'ريد فيلفت', p: 115 }, { en: 'Matcha', ar: 'ماتشا', p: 115 }]
const LAYERS = [3, 4, 5]
const TOPS = [{ en: 'Strawberry', ar: 'فراولة', p: 15 }, { en: 'Blueberry', ar: 'توت أزرق', p: 15 }, { en: 'Banana', ar: 'موز', p: 10 }, { en: 'Butter', ar: 'زبدة', p: 5 }, { en: 'Pistachio', ar: 'فستق', p: 20 }, { en: 'Whipped cream', ar: 'كريمة', p: 10 }]
const SAUCES = [{ en: 'Maple', ar: 'قيقب', p: 0, c: '#B5541C' }, { en: 'Chocolate', ar: 'شوكولاتة', p: 10, c: '#4a2418' }, { en: 'Honey', ar: 'عسل', p: 10, c: '#F0A80F' }, { en: 'Caramel', ar: 'كراميل', p: 10, c: '#D98A2B' }]
const BASE_COLOR = ['#F3BE72', '#EDB766', '#C8453F', '#9CC96B']
const PHOTOS = [IMG.panHoney, IMG.panBlue, IMG.panRed, IMG.frenchToast]

export default function BuildPage() {
  const { t, lang, egp, add, say } = useApp()
  const [base, setBase] = useState(0), [layers, setLayers] = useState(0), [tops, setTops] = useState<number[]>([]), [sauce, setSauce] = useState(0)
  const price = useMemo(() => BASES[base].p + layers * 15 + tops.reduce((s, i) => s + TOPS[i].p, 0) + SAUCES[sauce].p, [base, layers, tops, sauce])
  const L = lang === 'ar' ? 'ar' : 'en'
  const toggle = (i: number) => setTops((c) => (c.includes(i) ? c.filter((x) => x !== i) : c.length < 3 ? [...c, i] : (say(t('Max 3 toppings', '٣ توبينج بس')), c)))
  const n = LAYERS[layers]
  const note = [BASES[base].en, `${n} layers`, ...tops.map((i) => TOPS[i].en), SAUCES[sauce].en].join(', ')
  const Opt = ({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) => <button onClick={onClick} className={`chip !px-5 !py-2.5 !bg-milk ${on ? '!bg-cocoa !text-butter' : ''}`}>{children}</button>
  return (
    <>
      <PageHead kick={t('SIGNATURE', 'سيجنتشر')} title={t('Build your own stack.', 'ابني بانكيكك بنفسك.')} sub={t('Pick, stack, drizzle. Your price updates live.', 'اختار، رصّ، وزوّد الصوص. السعر بيتحدث على طول.')} img={IMG.panHoney} />
      <section className="grid items-start gap-12 px-[5vw] py-16 lg:grid-cols-[1fr_1.1fr]">
        <div className="top-24 overflow-hidden rounded-[40px] border-[6px] border-cocoa bg-butter lg:sticky">
          <div className="relative aspect-[4/3]">
            <img loading="lazy" decoding="async" key={base} src={PHOTOS[base]} alt="Pancakes" className="popin size-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 bg-gradient-to-t from-cocoa/85 to-transparent p-5 pt-16">
              {tops.map((i) => <span key={i} className="popin rounded-full bg-butter px-3 py-1 text-sm font-bold">{TOPS[i][L]}</span>)}
              <span className="rounded-full px-3 py-1 text-sm font-bold text-white" style={{ background: SAUCES[sauce].c }}>{SAUCES[sauce][L]}</span>
            </div>
          </div>
          <div className="flex items-end justify-between gap-4 p-6">
            <div>
              <div className="flex items-end gap-1.5" aria-label={`${n} layers`}>
                {Array.from({ length: n }).map((_, i) => <span key={i} className="popin block h-5 w-16 rounded-full border-[3px] border-cocoa" style={{ background: BASE_COLOR[base], animationDelay: `${i * 60}ms` }} />)}
              </div>
              <p className="mt-2 text-sm font-bold">{t(`${BASES[base].en} · ${n} layers`, `${BASES[base].ar} · ${n} طبقات`)}</p>
            </div>
            <div className="text-end"><small className="font-bold">{t('Your stack', 'طلبك')}</small><div className="font-display text-4xl font-black">{egp(price)}</div></div>
          </div>
        </div>
        <div>
          <h3 className="mb-3 font-display text-2xl font-extrabold">{t('1. Pick a base', '١. اختار القاعدة')}</h3>
          <div className="flex flex-wrap gap-2.5">{BASES.map((b, i) => <Opt key={i} on={base === i} onClick={() => setBase(i)}>{b[L]} · {egp(b.p)}</Opt>)}</div>
          <h3 className="mb-3 mt-8 font-display text-2xl font-extrabold">{t('2. Layers', '٢. عدد الطبقات')}</h3>
          <div className="flex flex-wrap gap-2.5">{LAYERS.map((l, i) => <Opt key={l} on={layers === i} onClick={() => setLayers(i)}>{l}{i ? ` +${egp(i * 15)}` : ''}</Opt>)}</div>
          <h3 className="mb-3 mt-8 font-display text-2xl font-extrabold">{t('3. Toppings (up to 3)', '٣. التوبينج (لحد ٣)')}</h3>
          <div className="flex flex-wrap gap-2.5">{TOPS.map((x, i) => <Opt key={i} on={tops.includes(i)} onClick={() => toggle(i)}>{x[L]} +{egp(x.p)}</Opt>)}</div>
          <h3 className="mb-3 mt-8 font-display text-2xl font-extrabold">{t('4. Drizzle', '٤. الصوص')}</h3>
          <div className="flex flex-wrap gap-2.5">{SAUCES.map((x, i) => <Opt key={i} on={sauce === i} onClick={() => setSauce(i)}>{x[L]}{x.p ? ` +${egp(x.p)}` : ''}</Opt>)}</div>
          <button className="btn mt-10" onClick={() => add({ key: `custom-${note}`, en: 'Custom Stack', ar: 'ستاك مخصص', note, price })}>{t('Add stack to order', 'أضف للطلب')} · {egp(price)}</button>
        </div>
      </section>
    </>
  )
}
