import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Heart, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useWishlist } from '../../context/WishlistContext.jsx'
import { displayOffer, variantInStock } from '../../utils/stock.js'
import { brandFor } from '../../data/brands.js'
import Artwork from '../ui/Artwork.jsx'
import { formatPrice } from '../../utils/format.js'
import useReducedMotion from '../../hooks/useReducedMotion.js'

export default function HeroCarousel({ products, loading = false }) {
  const { has, toggle } = useWishlist()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const touch = useRef(null)
  const reducedMotion = useReducedMotion()
  const count = products.length
  const selected = products[active % Math.max(count, 1)]
  const canRotate = count > 1 && !paused && !hovered && !focused && !reducedMotion
  useEffect(() => {
    if (!canRotate) return undefined
    const timer = window.setInterval(() => setActive((index) => (index + 1) % count), 8500)
    return () => window.clearInterval(timer)
  }, [canRotate, count])
  const move = (direction) => setActive((index) => (index + direction + count) % count)
  const onTouchEnd = (event) => {
    if (!touch.current || count < 2) return
    const current = event.changedTouches[0]
    const dx = current.clientX - touch.current.x
    const dy = current.clientY - touch.current.y
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1)
    touch.current = null
  }
  if (loading) return <section className="home-hero home-hero-loading ui-skeleton" aria-label="Loading featured games" aria-busy="true" />
  if (!selected) {
    return (
      <section className="home-hero home-hero-loading" aria-label="Featured products" aria-busy={loading}>
        <div>
          <p className="eyebrow">Welcome to GameVault</p>
          <h1>Explore GameVault</h1>
          <p>Browse games, memberships and digital gift cards.</p>
          <Link className="btn-primary" to="/games">
            Explore games <ArrowRight size={18} aria-hidden />
          </Link>
        </div>
      </section>
    )
  }
  const banner = brandFor(selected)?.hero
  const offer = displayOffer(selected)
  const saved = has(selected.id)
  const url = `/products/${selected.slug}`
  return (
    <section
      className="home-hero"
      aria-label="Featured products"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
      }}
      onTouchStart={(event) => {
        touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }
      }}
      onTouchEnd={onTouchEnd}
      onTouchCancel={() => {
        touch.current = null
      }}
    >
      <div className="hero-stage">
        <div className="home-hero-slide" role="group" aria-roledescription="slide"
          aria-label={`${(active % count) + 1} of ${count}: ${selected.title}`}>
          <Link className="home-hero-art" key={selected.id} to={url} aria-label={`Explore ${selected.title}`}
            data-art={selected.art} tabIndex={-1}>
            {banner
              ? <img className="hero-landscape" src={banner} alt="" width="1920" height="620" fetchPriority="high" />
              : <Artwork product={selected} src={selected.artworkPath} eager fit="contain" decorative />}
          </Link>
          <div className="home-hero-copy">
            <p className="eyebrow">Featured game</p>
            <h1>{selected.title}</h1>
            <p className="hero-genres">{selected.genres.join('  ·  ')}</p>
            <p className="home-hero-description">{selected.description}</p>
            <div className="home-hero-actions">
              <Link className="btn-primary" to={url}>
                View game <ArrowRight size={18} aria-hidden />
              </Link>
              <button className="hero-save" onClick={() => toggle(selected.id)} aria-pressed={saved}
                aria-label={saved ? `Remove ${selected.title} from wishlist` : `Save ${selected.title} to wishlist`}>
                <Heart size={20} fill={saved ? 'currentColor' : 'none'} aria-hidden />
              </button>
              <p className="home-hero-price">
                {!selected.isPreview && variantInStock(offer)
                  ? <>{selected.variants.length > 1 && <span>From </span>}{formatPrice(offer.priceCents)} <small>SGD</small></>
                  : 'Unavailable'}
              </p>
            </div>
          </div>
        </div>
        <p className="sr-only" aria-live={canRotate ? 'off' : 'polite'} aria-atomic="true">
          Featured product {(active % count) + 1} of {count}: {selected.title}
        </p>
        {count > 1 && (
          <div className="home-hero-buttons">
            <span aria-hidden>{String(active % count + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span>
            {!reducedMotion && (
              <button onClick={() => setPaused(value => !value)}
                aria-label={paused ? 'Start automatic slides' : 'Pause automatic slides'}>
                {paused ? <Play size={15} aria-hidden /> : <Pause size={15} aria-hidden />}
              </button>
            )}
            <button onClick={() => move(-1)} aria-label="Previous featured product"><ChevronLeft size={20} aria-hidden /></button>
            <button onClick={() => move(1)} aria-label="Next featured product"><ChevronRight size={20} aria-hidden /></button>
          </div>
        )}
      </div>
      {count > 1 && (
        <div className="hero-picks">
          {products.map((product, index) => (
            <button key={product.id} aria-label={`Show ${product.title}`} aria-pressed={index === active % count}
              onClick={() => setActive(index)}>
              <Artwork artKey={product.art} title={product.title} src={product.artworkPath} ratio="2/3" decorative />
              <span><strong>{product.title}</strong><small>{product.genres.slice(0, 2).join(' · ')}</small></span>
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
