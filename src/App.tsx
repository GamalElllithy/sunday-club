import { HashRouter, Route, Routes } from 'react-router-dom'
import { AppProvider, useApp } from './ctx'
import Nav from './components/Nav'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import { useAnimations, useSmoothScroll } from './components/Scroll'
import { Link } from 'react-router-dom'
import Home from './pages/Home'
import MenuPage from './pages/MenuPage'
import BuildPage from './pages/BuildPage'
import ClubPage from './pages/ClubPage'
import ReservePage from './pages/ReservePage'
import StoryPage from './pages/StoryPage'
import ExperiencePage from './pages/ExperiencePage'
import { Cursor, PageWipe, Preloader, Progress } from './components/Fx'

function Shell() {
  const { toast, setOpen, t } = useApp()
  useSmoothScroll(); useAnimations()
  return (
    <>
      <Preloader /><PageWipe /><Progress /><Cursor />
      <Nav />
      <main className="overflow-x-clip">
        <Routes>
          <Route path="/" element={<Home />} /><Route path="/menu" element={<MenuPage />} /><Route path="/build" element={<BuildPage />} />
          <Route path="/club" element={<ClubPage />} /><Route path="/reserve" element={<ReservePage />} /><Route path="/story" element={<StoryPage />} /><Route path="/experience" element={<ExperiencePage />} /><Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2.5 bg-cream/95 px-[5vw] py-2.5 shadow-[0_-2px_0_rgba(43,24,16,.08)] backdrop-blur lg:hidden">
        <Link to="/reserve" className="btn flex-1 !py-2.5 text-sm">{t('Book', 'احجز')}</Link>
        <button onClick={() => setOpen(true)} className="btn btn-dark flex-1 !py-2.5 text-sm">{t('Order', 'اطلب')}</button>
      </div>
      <div className={`fixed bottom-24 start-1/2 z-[120] -translate-x-1/2 rounded-full bg-cocoa px-6 py-3.5 font-bold text-butter transition-all duration-500 lg:bottom-8 ${toast ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-24 opacity-0'}`}>{toast}</div>
    </>
  )
}
export default function App() { return <HashRouter><AppProvider><Shell /></AppProvider></HashRouter> }
