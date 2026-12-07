import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { useApp } from '../ctx'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <Link to="/" aria-label="Sunday Club" className={`ltr-force group relative inline-flex items-baseline gap-1 pl-8 font-display text-[clamp(19px,6.2vw,26px)] leading-none ${className}`}>
      <span className="absolute left-0 top-1/2 -mt-3.5 size-6 rounded-full bg-butter shadow-[0_0_0_3px_var(--color-zest)] transition-transform duration-700 group-hover:rotate-180 group-hover:scale-110" />
      <b className="font-black tracking-[-.03em]">Sunday</b><i className="font-extrabold text-zest">Club</i>
    </Link>
  )
}

export default function Nav() {
  const { t, lang, toggleLang, count, setOpen } = useApp()
  const [solid, setSolid] = useState(false)
  const [menu, setMenu] = useState(false)
  const loc = useLocation()
  useEffect(() => { const f = () => setSolid(window.scrollY > 40); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f) }, [])
  useEffect(() => setMenu(false), [loc.pathname])
  const links: [string, string, string][] = [['/menu', 'Menu', 'المنيو'], ['/story', 'Story', 'حكايتنا'], ['/experience', 'Experience', 'التجربة'], ['/build', 'Stack Builder', 'ابني بانكيكك'], ['/club', 'Club Card', 'كارت النادي'], ['/reserve', 'Reserve', 'احجز']]
  return (
    <header className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-2 px-3 py-3.5 transition-all sm:gap-4 sm:px-[5vw] duration-300 ${solid ? 'bg-cream/90 shadow-[0_2px_0_rgba(43,24,16,.06)] backdrop-blur-md' : ''}`}>
      <Logo />
      <nav className={`fixed inset-y-0 end-0 z-[60] flex w-[72vw] max-w-80 flex-col gap-5 bg-butter px-8 pb-10 pt-28 font-display text-2xl transition-transform duration-500 lg:static lg:w-auto lg:max-w-none lg:translate-x-0 lg:flex-row lg:gap-8 lg:bg-transparent lg:p-0 lg:font-sans lg:text-base lg:font-bold ${menu ? 'translate-x-0' : lang === 'ar' ? '-translate-x-[110%]' : 'translate-x-[110%]'}`} style={lang === 'ar' && !menu ? { insetInlineEnd: 'auto', left: 0 } : undefined}>
        {links.map(([to, en, ar]) => (
          <NavLink key={to} to={to} className={({ isActive }) => `group relative py-1 ${isActive ? 'text-zest' : ''}`}>
            {t(en, ar)}<span className="absolute inset-x-0 -bottom-0.5 h-[3px] origin-left scale-x-0 rounded bg-zest transition-transform duration-300 group-hover:scale-x-100" />
          </NavLink>
        ))}
      </nav>
      <div className="flex items-center gap-1.5 sm:gap-2.5">
        <button onClick={toggleLang} className="chip" aria-label="Language">{lang === 'en' ? 'AR' : 'EN'}</button>
        <span className="hidden lg:block"><Link to="/reserve" className="btn !px-5 !py-2.5 text-sm">{t('Book a table', 'احجز طاولة')}</Link></span>
        <button onClick={() => setOpen(true)} aria-label="Cart" className="relative grid size-10 place-items-center sm:size-11 rounded-full bg-butter transition hover:-rotate-12 hover:scale-110 cursor-pointer">
          <ShoppingBag size={20} />
          {count > 0 && <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-zest px-1 text-xs font-bold text-white">{count}</span>}
        </button>
        <button onClick={() => setMenu((m) => !m)} aria-label="Menu" className="z-[70] grid size-10 place-items-center sm:size-11 rounded-full bg-cocoa text-cream lg:hidden cursor-pointer">{menu ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
    </header>
  )
}
