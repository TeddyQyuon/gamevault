import { useSession } from '../../context/SessionContext.jsx'
import PaymentBrands from '../ui/PaymentBrands.jsx'
import { ArrowUpRight, Clock3 } from 'lucide-react'
import { Link } from 'react-router-dom'


export default function Footer() {
  const { guestOnly } = useSession()
  return (
    <footer className="store-footer">
      <div className="container-shell footer-grid">
        <div className="footer-intro">
          <Link className="store-brand" to="/" aria-label="GameVault home">
            <img src="/assets/storefront/gamevault-logo.svg" alt="" width="32" height="32" loading="lazy" decoding="async" />
            <span className="store-brand-wordmark">Game<span>Vault</span></span>
          </Link>
          <p>Games, memberships and digital essentials.<br />Find your next favourite.</p>
          <div className="footer-delivery"><Clock3 size={18} aria-hidden="true" /><span>Portfolio demo store<br /><small>Listings are samples. Nothing is delivered.</small></span></div>
        </div>
        <nav aria-label="Shop">
          <h2>Explore</h2>
          {[['/games', 'Games'], ['/subscriptions', 'Subscriptions'], ['/gift-cards', 'Gift cards'], ['/streaming', 'Streaming'], ['/deals', 'Deals']].map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
        </nav>
        <nav aria-label="Help">
          <h2>Here to help</h2>
          <Link to="/support">Help & delivery</Link>
          <Link to="/wishlist">Wishlist</Link>
          {!guestOnly && <Link to="/account/orders">Your orders</Link>}
          {!guestOnly && <Link to="/account">Your account</Link>}
          <Link to="/support#contact-support" className="footer-contact">{guestOnly ? 'Guest orders' : 'Contact support'} <ArrowUpRight size={14} aria-hidden="true" /></Link>
        </nav>
        <div className="footer-before-buy">
          <h2>Before you buy</h2>
          <p>Check the supported region, membership term, account requirements and delivery method on each listing.</p>
          <p>This is a portfolio demo. No real payments are taken and no codes or memberships are delivered.</p>
        </div>
      </div>
      <div className="container-shell footer-bottom">
        <div>
          <small>© {new Date().getFullYear()} GameVault. All rights reserved.</small>
          <p>All product names and logos belong to their respective owners.</p>
        </div>
        <div className="footer-payment-group">
          <span>Checkout with Stripe</span>
          <PaymentBrands />
        </div>
      </div>
    </footer>
  )
}
