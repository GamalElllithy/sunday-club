import { useState } from 'react'
import { useApp } from '../ctx'
import { CATS, DISHES, IMG, type Cat } from '../data'
import DishCard from '../components/DishCard'
import PageHead from './PageHead'

export default function MenuPage() {
  const { t, lang } = useApp()
  const [cat, setCat] = useState<Cat | 'all'>('all')
  const list = DISHES.filter((d) => cat === 'all' || d.cat === cat)
  return (
    <>
      <PageHead kick={t('THE MENU', 'المنيو')} title={t('Made slow. Served warm.', 'بنعملها على مهل. وبنقدمها سخنة.')} sub={t('Tap + to add to your order. Orders go straight to WhatsApp, no sign-up.', 'دوس + عشان تضيف للطلب. الطلب بيروح واتساب على طول من غير تسجيل.')} img={IMG.spread} />
      <section className="px-[5vw] py-16">
        <div className="mb-8 flex flex-wrap gap-2.5">
          {CATS.map((c) => <button key={c.id} onClick={() => setCat(c.id)} className={`chip !px-5 !py-2.5 ${cat === c.id ? 'on' : ''}`}>{lang === 'ar' ? c.ar : c.en}</button>)}
        </div>
        <div key={cat} className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 xl:grid-cols-4">
          {list.map((d, i) => <div key={d.id} className="popin flex" style={{ animationDelay: `${i * 45}ms` }}><div className="flex w-full"><DishCard d={d} reveal={false} /></div></div>)}
        </div>
      </section>
    </>
  )
}
