import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Minus, Plus } from 'lucide-react'
import { useApp } from '../ctx'
import { IMG, waLink } from '../data'
import PageHead from './PageHead'

const TIMES = Array.from({ length: 30 }, (_, i) => { const m = 8 * 60 + i * 30; const h = Math.floor(m / 60); return `${h % 12 || 12}:${m % 60 ? '30' : '00'} ${h < 12 ? 'AM' : 'PM'}` })
const today = () => new Date().toISOString().slice(0, 10)

export default function ReservePage() {
  const { t, num, say } = useApp()
  const schema = z.object({
    name: z.string().min(2, t('Enter your name', 'اكتب اسمك')),
    phone: z.string().regex(/^\+?[0-9\s-]{8,15}$/, t('Enter a valid phone number', 'اكتب رقم موبايل صحيح')),
    date: z.string().min(1, t('Pick a date', 'اختار التاريخ')).refine((d) => d >= today(), t('Date is in the past', 'التاريخ فات')),
    time: z.string(), guests: z.number().min(1).max(20), notes: z.string().max(200).optional(),
  })
  type F = z.infer<typeof schema>
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<F>({ resolver: zodResolver(schema), defaultValues: { name: '', phone: '', date: today(), time: '11:00 AM', guests: 2, notes: '' } })
  const g = watch('guests')
  const submit = (v: F) => { window.open(waLink(`Hi Sunday Club! Table request ☀\nName: ${v.name}\nPhone: ${v.phone}\nDate: ${v.date}\nTime: ${v.time}\nGuests: ${v.guests}${v.notes ? `\nNotes: ${v.notes}` : ''}`), '_blank'); say(t('Great! Finish on WhatsApp', 'تمام! كمّل على واتساب')) }
  const err = (m?: string) => m && <em className="text-xs not-italic text-zest">{m}</em>
  return (
    <>
      <PageHead kick={t('RESERVATIONS', 'الحجز')} title={t('Save your table.', 'احجز طاولتك.')} sub={t('Tell us when and how many. We confirm on WhatsApp.', 'قولنا امتى وكام فرد. وبنأكد على واتساب.')} img={IMG.cafe} />
      <section className="px-[5vw] py-16">
        <form onSubmit={handleSubmit(submit)} noValidate className="grid max-w-3xl gap-5 rounded-[36px] bg-milk p-8 shadow-[0_0_0_2px_rgba(43,24,16,.08)] sm:grid-cols-2" data-reveal>
          <label className="grid gap-1.5 text-sm font-bold">{t('Name', 'الاسم')}<input className="field" {...register('name')} />{err(errors.name?.message)}</label>
          <label className="grid gap-1.5 text-sm font-bold">{t('Phone', 'الموبايل')}<input className="field ltr-force" inputMode="tel" {...register('phone')} />{err(errors.phone?.message)}</label>
          <label className="grid gap-1.5 text-sm font-bold">{t('Date', 'التاريخ')}<input type="date" min={today()} className="field" {...register('date')} />{err(errors.date?.message)}</label>
          <label className="grid gap-1.5 text-sm font-bold">{t('Time', 'الوقت')}<select className="field" {...register('time')}>{TIMES.map((x) => <option key={x}>{x}</option>)}</select></label>
          <div className="grid gap-1.5 text-sm font-bold">{t('Guests', 'عدد الأفراد')}
            <div className="flex items-center justify-between rounded-2xl border-2 border-cocoa/15 bg-cream p-1.5">
              <button type="button" aria-label="-" className="grid size-10 place-items-center rounded-full bg-butter transition hover:scale-110" onClick={() => setValue('guests', Math.max(1, g - 1))}><Minus size={16} /></button>
              <b className="text-xl">{num(g)}</b>
              <button type="button" aria-label="+" className="grid size-10 place-items-center rounded-full bg-butter transition hover:scale-110" onClick={() => setValue('guests', Math.min(20, g + 1))}><Plus size={16} /></button>
            </div>
          </div>
          <label className="grid gap-1.5 text-sm font-bold sm:col-span-2">{t('Occasion or notes', 'مناسبة أو ملاحظات')}<input className="field" placeholder={t('Birthday, high chair, window seat...', 'عيد ميلاد، كرسي أطفال، جنب الشباك...')} {...register('notes')} /></label>
          <button className="btn sm:col-span-2">{t('Send reservation on WhatsApp', 'ابعت الحجز على واتساب')}</button>
        </form>
      </section>
    </>
  )
}
