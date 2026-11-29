import { useState } from 'react'
import { Minus, Plus, X } from 'lucide-react'
import { useApp } from '../ctx'
import { waLink } from '../data'

export default function CartDrawer() {
  const { open, setOpen, cart, step, total, egp, num, t, clear, say } = useApp()
  const [name, setName] = useState('')
  const [type, setType] = useState('pickup')
  const send = () => {
    if (!cart.length) return say(t('Add something first', 'ضيف حاجة الأول'))
    const label = { pickup: 'Pickup', dine: 'Dine in', deliver: 'Delivery' }[type]
    const msg = `Hi Sunday Club! New order ☀\n${cart.map((c) => `• ${c.qty} × ${c.en}${c.note ? ` (${c.note})` : ''} — ${c.price * c.qty} EGP`).join('\n')}\nTotal: ${total} EGP\nType: ${label}\nName: ${name || '-'}`
    window.open(waLink(msg), '_blank')
  }
  return (
    <>
      <div onClick={() => setOpen(false)} className={`fixed inset-0 z-[90] bg-cocoa/45 transition-opacity duration-300 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`} />
      <aside className={`fixed inset-y-0 end-0 z-[100] flex w-[min(430px,100vw)] flex-col bg-cream p-6 transition-transform duration-500 ease-out ${open ? 'translate-x-0' : 'translate-x-[110%] rtl:-translate-x-[110%]'} rounded-s-[36px]`} aria-hidden={!open}>
        <div className="mb-3 flex items-center justify-between"><h3 className="font-display text-2xl font-extrabold">{t('Your order', 'طلبك')}</h3><button onClick={() => setOpen(false)} className="chip" aria-label="Close"><X size={16} /></button></div>
        <div className="flex-1 overflow-auto">
          {cart.length === 0 ? <p className="py-16 text-center opacity-70">{t('Your order is empty. Add something good ☀', 'الطلب فاضي. ضيف حاجة حلوة ☀')}</p> : cart.map((c) => (
            <div key={c.key} className="flex items-center gap-3 border-b-2 border-dotted border-cocoa/20 py-3">
              <div className="flex-1 font-bold leading-tight">{t(c.en, c.ar)}{c.note && <small className="block font-normal opacity-65">{c.note}</small>}<small className="block font-normal opacity-65">{egp(c.price)} × {num(c.qty)}</small></div>
              <div className="flex items-center gap-2"><button className="grid size-8 place-items-center rounded-full bg-butter" onClick={() => step(c.key, -1)}><Minus size={14} /></button><b>{num(c.qty)}</b><button className="grid size-8 place-items-center rounded-full bg-butter" onClick={() => step(c.key, 1)}><Plus size={14} /></button></div>
            </div>
          ))}
        </div>
        <div className="grid gap-2.5 pt-4">
          <div className="flex justify-between text-xl font-bold"><span>{t('Total', 'الإجمالي')}</span><b>{egp(total)}</b></div>
          <input className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder={t('Your name', 'اسمك')} />
          <select className="field" value={type} onChange={(e) => setType(e.target.value)}><option value="pickup">{t('Pickup', 'استلام')}</option><option value="dine">{t('Dine in', 'في المكان')}</option><option value="deliver">{t('Delivery', 'توصيل')}</option></select>
          <button className="btn" onClick={send}>{t('Send order on WhatsApp', 'ابعت الطلب على واتساب')}</button>
          {cart.length > 0 && <button className="text-sm underline opacity-70" onClick={clear}>{t('Clear order', 'امسح الطلب')}</button>}
        </div>
      </aside>
    </>
  )
}
