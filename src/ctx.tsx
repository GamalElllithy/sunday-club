import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

type Lang = 'en' | 'ar'
export interface CartLine { key: string; en: string; ar: string; note?: string; price: number; qty: number }

interface Ctx {
  lang: Lang; toggleLang: () => void; t: (en: string, ar: string) => string; num: (n: number | string) => string; egp: (n: number) => string
  cart: CartLine[]; add: (l: Omit<CartLine, 'qty'>) => void; step: (key: string, d: number) => void; clear: () => void
  total: number; count: number; open: boolean; setOpen: (b: boolean) => void; toast: string; say: (s: string) => void
}
const C = createContext<Ctx>(null as unknown as Ctx)
export const useApp = () => useContext(C)

const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩'

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('sc_lang') as Lang) || 'en')
  const [cart, setCart] = useState<CartLine[]>(() => { try { return JSON.parse(localStorage.getItem('sc_cart') || '[]') } catch { return [] } })
  const [open, setOpen] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'; localStorage.setItem('sc_lang', lang) }, [lang])
  useEffect(() => { localStorage.setItem('sc_cart', JSON.stringify(cart)) }, [cart])
  useEffect(() => { if (!toast) return; const id = setTimeout(() => setToast(''), 2000); return () => clearTimeout(id) }, [toast])

  const t = useCallback((en: string, ar: string) => (lang === 'ar' ? ar : en), [lang])
  const num = useCallback((n: number | string) => (lang === 'ar' ? String(n).replace(/\d/g, (d) => AR_DIGITS[+d]) : String(n)), [lang])
  const egp = useCallback((n: number) => `${num(n)} ${lang === 'ar' ? 'جنيه' : 'EGP'}`, [lang, num])
  const say = useCallback((s: string) => setToast(s), [])
  const add = useCallback((l: Omit<CartLine, 'qty'>) => {
    setCart((c) => { const f = c.find((x) => x.key === l.key); return f ? c.map((x) => (x.key === l.key ? { ...x, qty: x.qty + 1 } : x)) : [...c, { ...l, qty: 1 }] })
    setToast(lang === 'ar' ? `اتضاف: ${l.ar}` : `Added: ${l.en}`)
  }, [lang])
  const step = useCallback((key: string, d: number) => setCart((c) => c.map((x) => (x.key === key ? { ...x, qty: x.qty + d } : x)).filter((x) => x.qty > 0)), [])
  const clear = useCallback(() => setCart([]), [])
  const total = useMemo(() => cart.reduce((s, l) => s + l.price * l.qty, 0), [cart])
  const count = useMemo(() => cart.reduce((s, l) => s + l.qty, 0), [cart])

  const value: Ctx = { lang, toggleLang: () => setLang((l) => (l === 'en' ? 'ar' : 'en')), t, num, egp, cart, add, step, clear, total, count, open, setOpen, toast, say }
  return <C.Provider value={value}>{children}</C.Provider>
}
