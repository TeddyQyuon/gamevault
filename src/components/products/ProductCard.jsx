import { useState } from 'react'
import { createPortal } from 'react-dom'
import { Modal } from '../ui/feedback.jsx'
import { formatPrice } from '../../utils/format.js'
import { Link } from 'react-router-dom'
import { Heart, ShoppingCart, Mail, KeyRound, Globe } from 'lucide-react'
import Artwork from '../ui/Artwork.jsx'
import BrandLogo from '../ui/BrandLogo.jsx'
import { Price } from '../ui/displays.jsx'
import { platformBrandsFor } from '../../data/brands.js'
import { minPrice, productInStock } from '../../data/products.js'
import { useCart } from '../../context/CartContext.jsx'
import { useWishlist } from '../../context/WishlistContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { displayOffer, variantInStock } from '../../utils/stock.js'

export function ProductCard({ product }) {
  const { add } = useCart()
  const { has, toggle } = useWishlist()
  const { notify } = useToast()
  const inStock = !product.isPreview && productInStock(product)
  const cheap = displayOffer(product)
  const [choosing, setChoosing] = useState(false)
  const multiple = product.variants.length > 1
  const wished = has(product.id)
  const discount = !product.isPreview && cheap.compareAtCents > cheap.priceCents
    ? Math.round((1 - cheap.priceCents / cheap.compareAtCents) * 100) : 0
  const game = product.category === 'games'
  const platforms = platformBrandsFor(product)

  function quickAdd(variant) {
    if (add(variant.id)) {
      setChoosing(false)
      notify(`${product.title} · ${variant.label} added`, 'success')
    } else notify('Unable to add this offer. Check availability and cart quantity.', 'error')
  }

  return (
    <article className={`market-product-card ${game ? 'product-card--game' : 'product-card--brand'} ${inStock ? '' : 'product-card--unavailable'}`}>
      <div className="product-image-wrap">
        <Link to={`/products/${product.slug}`} className="product-art-link" aria-label={`View ${product.title}`}>
          <Artwork showcase artKey={product.art} title={product.title} ratio={game ? '2/3' : '1/1'} src={product.artworkPath} fit={product.artworkFit} />
        </Link>
      </div>
      <div className="product-card-body">
        <div className="product-card-meta">
          {!inStock ? <span className="product-unavailable-label">Unavailable</span>
            : discount ? <span className="product-discount">−{discount}%</span>
              : <span className="product-card-type">{game ? 'Game' : product.category === 'subscriptions' ? 'Membership' : 'Gift card'}</span>}
          {inStock && platforms.length > 0 && <span className="product-platforms" aria-label="Platforms">
            {platforms.slice(0, 3).map(platform => <BrandLogo key={platform.id} brand={platform} size={22} />)}
          </span>}
          <button type="button" className={`product-heart ${wished ? 'wished' : ''}`}
            onClick={() => toggle(product.id)}
            aria-label={`${wished ? 'Remove' : 'Save'} ${product.title} ${wished ? 'from' : 'to'} wishlist`}
            aria-pressed={wished}>
            <Heart size={18} fill={wished ? 'currentColor' : 'none'} aria-hidden="true" />
          </button>
        </div>
        <Link className="product-title" to={`/products/${product.slug}`}><h3>{product.title}</h3></Link>
        <p className="product-card-region"><Globe size={12} aria-hidden="true" />{product.regions?.join(' · ') || 'See region details'}</p>
        <p className="product-card-edition">{multiple ? `${product.variants.length} options` : cheap.label}</p>
        {product.fulfilment === 'manual' ? <span className="product-delivery"><Mail size={13} aria-hidden="true" /> 1h email delivery</span>
          : product.fulfilment === 'code_inventory' ? <span className="product-delivery"><KeyRound size={13} aria-hidden="true" /> Instant code after payment</span>
            : <span className="product-delivery product-delivery--neutral"><KeyRound size={13} aria-hidden="true" /> Check delivery details</span>}
        <div className="product-card-price">{multiple && <small>From </small>}<Price cents={cheap.priceCents} compareAt={cheap.compareAtCents} size="sm" showDiscount={false} /></div>
        <div className="product-card-actions">
          <Link to={`/products/${product.slug}`} className="product-buy-button" aria-label={`View ${product.title} offer`}>View offer</Link>
          <button type="button" className="product-cart-button" disabled={!inStock} onClick={() => multiple ? setChoosing(true) : quickAdd(cheap)}
            aria-label={multiple ? `Choose options for ${product.title}` : `Add ${product.title} to cart`}
            title={!inStock ? 'Unavailable' : multiple ? 'Choose options' : 'Add to cart'}>
            <ShoppingCart size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
      {choosing && createPortal(
        <Modal open onClose={() => setChoosing(false)} title={product.title}>
          <p className="my-4 text-sm text-[var(--color-muted)]">Choose an option to add to your cart · {product.regions.join(' / ')}</p>
          {product.variants.map(variant => (
            <button className="offer-choice" key={variant.id} disabled={!variantInStock(variant)}
              onClick={() => quickAdd(variant)}>
              <span>{variant.label}</span>
              <strong>{variantInStock(variant) ? formatPrice(variant.priceCents) : 'Sold out'}</strong>
              <ShoppingCart size={17} aria-hidden />
            </button>
          ))}
        </Modal>, document.body
      )}
    </article>
  )
}

export function CategoryTile({ title, blurb, to, icon }) {
  return <Link to={to} className="card flex items-center gap-3 p-4"><span aria-hidden="true">{icon}</span><span><strong>{title}</strong><span className="block text-sm text-[var(--color-muted)]">{blurb}</span></span></Link>
}
export function minPriceDisplay(product) { return minPrice(product) }
