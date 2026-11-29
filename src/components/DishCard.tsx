import { Plus } from 'lucide-react'
import { useApp } from '../ctx'
import type { Dish } from '../data'

export default function DishCard({ d, reveal = true }: { d: Dish; reveal?: boolean }) {
  const { t, lang, egp, add } = useApp()
  return (
    <article data-reveal={reveal ? '' : undefined} className="group flex flex-col rounded-[28px] bg-milk p-3.5 pb-5 shadow-[0_0_0_2px_rgba(43,24,16,.08)] transition-all duration-300 hover:-translate-y-2.5 hover:-rotate-1 hover:shadow-[0_0_0_3px_var(--color-cocoa),0_16px_0_-4px_rgba(43,24,16,.12)]">
      <div className="relative aspect-[1.15] overflow-hidden rounded-[20px]">
        <img src={d.img} alt={d.en} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1" />
        {d.tag && <span className="absolute start-3 top-3 rounded-full bg-pistachio px-3 py-1 text-xs font-bold">{lang === 'ar' ? d.tag[1] : d.tag[0]}</span>}
      </div>
      <h4 className="mt-3.5 font-display text-xl font-extrabold leading-tight">{t(d.en, d.ar)}</h4>
      <p className="mt-1 flex-1 text-[15px] opacity-75 max-sm:hidden">{t(d.den, d.dar)}</p>
      <div className="mt-3.5 flex items-center justify-between">
        <span className="text-lg font-bold">{egp(d.price)}</span>
        <button aria-label="Add" onClick={() => add({ key: d.id, en: d.en, ar: d.ar, price: d.price })} className="grid size-11 place-items-center rounded-full bg-butter shadow-[0_3px_0_rgba(43,24,16,.25)] transition hover:rotate-90 hover:scale-110 hover:bg-zest hover:text-white cursor-pointer"><Plus size={22} /></button>
      </div>
    </article>
  )
}
