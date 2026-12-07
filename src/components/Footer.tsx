import { Link } from 'react-router-dom'
import { useApp } from '../ctx'

export default function Footer() {
  const { t } = useApp()
  return (
    <footer className="mt-24 rounded-t-[60px] bg-cocoa px-[5vw] pb-24 pt-20 text-center text-cream lg:pb-14">
      <div className="ltr-force font-display text-[clamp(2.4rem,14vw,12rem)] font-black leading-[.9] tracking-[-.045em] text-butter">Sunday<i className="text-zest">Club</i></div>
      <p className="mt-5 text-xl">{t('Good food. Slow mornings.', 'أكل حلو. صباحات هادية.')}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2 font-bold">
        <Link to="/menu" className="hover:text-butter">{t('Menu', 'المنيو')}</Link><Link to="/story" className="hover:text-butter">{t('Story', 'حكايتنا')}</Link><Link to="/experience" className="hover:text-butter">{t('Experience', 'التجربة')}</Link><Link to="/build" className="hover:text-butter">{t('Stack Builder', 'ابني بانكيكك')}</Link><Link to="/club" className="hover:text-butter">{t('Club Card', 'كارت النادي')}</Link><Link to="/reserve" className="hover:text-butter">{t('Reserve', 'احجز')}</Link>
      </div>
    </footer>
  )
}
