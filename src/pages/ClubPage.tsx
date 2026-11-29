import { useState, type MouseEvent } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Cake, Gift, Sparkles, Sun } from 'lucide-react'
import { useApp } from '../ctx'
import { IMG, waLink } from '../data'
import PageHead from './PageHead'

export default function ClubPage() {
  const { t, num, say } = useApp()
  const [st, setSt] = useState(() => +(localStorage.getItem('sc_stamps') || 0))
  const bump = (v: number) => { setSt(v); localStorage.setItem('sc_stamps', String(v)); if (v === 6) say(t('🎉 Free coffee unlocked!', '🎉 قهوة على الحساب!')) }
  const tilt = (e: MouseEvent<HTMLDivElement>) => { const r = e.currentTarget.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; e.currentTarget.style.transform = `perspective(800px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)` }

  const schema = z.object({
    name: z.string().min(2, t('Enter your name', 'اكتب اسمك')),
    phone: z.string().regex(/^\+?[0-9\s-]{8,15}$/, t('Enter a valid phone number', 'اكتب رقم موبايل صحيح')),
    email: z.string().email(t('Enter a valid email', 'اكتب إيميل صحيح')).or(z.literal('')),
    birthday: z.string().optional(),
  })
  type F = z.infer<typeof schema>
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<F>({ resolver: zodResolver(schema), defaultValues: { name: '', phone: '', email: '', birthday: '' } })
  const submit = (v: F) => { window.open(waLink(`Hi Sunday Club! I'd like to join the Club ☀\nName: ${v.name}\nPhone: ${v.phone}${v.email ? `\nEmail: ${v.email}` : ''}${v.birthday ? `\nBirthday: ${v.birthday}` : ''}`), '_blank'); say(t('Welcome to the Club!', 'أهلا بيك في النادي!')); reset() }
  const perks = [{ i: <Gift />, en: 'Free coffee every 6th visit', ar: 'قهوة مجانية كل ٦ زيارات' }, { i: <Cake />, en: 'Birthday pancake stack on us', ar: 'ستاك بانكيك هدية في عيد ميلادك' }, { i: <Sparkles />, en: 'First look at seasonal specials', ar: 'أول من يجرب الأطباق الموسمية' }]
  return (
    <>
      <PageHead kick={t('MEMBERS ONLY', 'للأعضاء')} title={t('Join the Club. Every 6th coffee is on us.', 'انضم للنادي. كل قهوة سادسة علينا.')} img={IMG.latte3} />
      <section className="grid items-center gap-14 px-[5vw] py-16 lg:grid-cols-2">
        <div data-reveal onMouseMove={tilt} onMouseLeave={(e) => (e.currentTarget.style.transform = '')} className="rounded-[34px] bg-blueberry p-8 text-butter shadow-[0_14px_0_rgba(43,24,16,.18)] transition-transform duration-150">
          <div className="flex items-center justify-between font-display text-3xl font-black"><span className="ltr-force">Sunday<i className="text-pistachio">Club</i></span><span className="font-sans text-xs tracking-[.2em]">{t('MEMBER CARD', 'كارت العضو')}</span></div>
          <div className="my-7 grid grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => {
              const on = i < st, free = i === 5
              return <button key={i} onClick={() => st < 6 && bump(st + 1)} className={`grid aspect-square place-items-center rounded-full border-[3px] transition hover:-rotate-6 hover:scale-105 cursor-pointer ${on ? `stampin border-solid ${free ? 'border-pistachio bg-pistachio text-cocoa' : 'border-butter bg-butter text-cocoa'}` : 'border-dashed border-butter/60'}`}>
                {free ? <b className="text-sm">{t('FREE', 'مجانًا')}</b> : <Sun size={36} className={on ? '' : 'opacity-0'} />}
              </button>
            })}
          </div>
          <p className="text-center font-bold">{st >= 6 ? t('🎉 Your free coffee is ready!', '🎉 قهوتك المجانية جاهزة!') : t(`${6 - st} more to your free coffee`, `باقي ${num(6 - st)} للقهوة المجانية`)}</p>
        </div>
        <div>
          <p className="text-lg" data-reveal>{t('Tap a circle to stamp the card. Your progress saves on your phone.', 'دوس على دايرة عشان تختم الكارت. التقدم بيتحفظ على موبايلك.')}</p>
          <ul className="my-6">{perks.map((p) => <li key={p.en} data-reveal className="flex items-center gap-4 border-b-2 border-dotted border-cocoa/20 py-3.5 font-medium"><span className="text-zest">{p.i}</span>{t(p.en, p.ar)}</li>)}</ul>
          <button className="chip !border-0" onClick={() => bump(0)}>{t('Reset card', 'ابدأ كارت جديد')}</button>
          <form onSubmit={handleSubmit(submit)} noValidate className="mt-10 grid gap-4 rounded-[32px] bg-milk p-7 shadow-[0_0_0_2px_rgba(43,24,16,.08)] sm:grid-cols-2" data-reveal>
            <h3 className="font-display text-2xl font-extrabold sm:col-span-2">{t('Become a member', 'بقى عضو')}</h3>
            <label className="grid gap-1.5 text-sm font-bold">{t('Name', 'الاسم')}<input className="field" {...register('name')} />{errors.name && <em className="text-xs not-italic text-zest">{errors.name.message}</em>}</label>
            <label className="grid gap-1.5 text-sm font-bold">{t('Phone', 'الموبايل')}<input className="field ltr-force" inputMode="tel" {...register('phone')} />{errors.phone && <em className="text-xs not-italic text-zest">{errors.phone.message}</em>}</label>
            <label className="grid gap-1.5 text-sm font-bold">{t('Email (optional)', 'الإيميل (اختياري)')}<input className="field ltr-force" {...register('email')} />{errors.email && <em className="text-xs not-italic text-zest">{errors.email.message}</em>}</label>
            <label className="grid gap-1.5 text-sm font-bold">{t('Birthday (optional)', 'تاريخ الميلاد (اختياري)')}<input type="date" className="field" {...register('birthday')} /></label>
            <button disabled={isSubmitting} className="btn sm:col-span-2">{t('Join on WhatsApp', 'انضم على واتساب')}</button>
          </form>
        </div>
      </section>
    </>
  )
}
