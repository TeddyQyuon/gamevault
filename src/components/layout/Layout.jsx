import { useEffect, useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { Toasts } from '../ui/feedback.jsx'
import CartDrawer from '../cart/CartDrawer.jsx'
import { pageTitle } from '../../utils/pageTitle.js'

export default function Layout() {
  const { pathname, search, hash } = useLocation()
  const navigation = useNavigationType()
  const page = new URLSearchParams(search).get('page')
  const previous = useRef(null)
  useLayoutEffect(() => {
    const key = JSON.stringify([pathname, page, hash])
    if (previous.current === key) return
    previous.current = key
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
      return
    }
    if (navigation === 'POP') return
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname, page, hash, navigation])
  useEffect(() => { document.title = pageTitle(pathname) }, [pathname])
  const home = pathname === '/'
  const calm = pathname.startsWith('/checkout') || pathname.startsWith('/orders')
  return (
    <div className="app-backdrop min-h-screen">
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} className={`page-main${home ? ' page-main-home' : ' container-shell py-6'}`}>
        <div key={pathname} className={calm ? 'route-static' : 'route-enter'}><Outlet /></div>
      </main>
      <Footer />
      <CartDrawer />
      <Toasts />
    </div>
  )
}
