import { PRODUCTS } from '../data/products.js'

const SITE = 'GameVault'
const TITLES = {
  '/games': 'Games', '/gift-cards': 'Gift cards', '/deals': 'Deals', '/search': 'Search',
  '/subscriptions': 'Subscriptions', '/wishlist': 'Wishlist', '/cart': 'Cart', '/checkout': 'Checkout',
  '/checkout/cancel': 'Payment cancelled', '/login': 'Log in', '/register': 'Create account',
  '/support': 'Help', '/account': 'Account', '/admin': 'Admin',
}

// Each route needs its own title: it names the tab, the history entry and the
// page a screen reader announces.
export function pageTitle(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/') return `${SITE} — Digital marketplace demo`
  if (path.startsWith('/products/')) {
    const product = PRODUCTS.find(item => item.slug === path.slice('/products/'.length))
    return `${product?.title || 'Product'} · ${SITE}`
  }
  if (path.startsWith('/orders/')) return `Order status · ${SITE}`
  if (path.startsWith('/account/')) return `Account · ${SITE}`
  return `${TITLES[path] || 'Page not found'} · ${SITE}`
}
