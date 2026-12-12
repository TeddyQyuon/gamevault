import { useState } from 'react'
import { ARTWORK_STYLES, resolveArtworkSource } from '../../utils/artwork.js'
import { getBrand, brandFor } from '../../data/brands.js'
import BrandLogo from './BrandLogo.jsx'

export default function Artwork({ artKey, title, product, ratio = '16/10', className = '', src, fit, showcase = false, eager = false, decorative = false }) {
  const brand = product ? brandFor(product) : getBrand(artKey)
  const label = title || product?.title || brand?.name || 'GameVault'
  // Only self-hosted files are rendered. Remote merchant URLs cannot bypass the registry.
  const file = resolveArtworkSource(src, artKey, product)
  const style = ARTWORK_STYLES[artKey || product?.art] || brand || {}
  const [failedSource, setFailedSource] = useState('')
  const game = brand?.group === 'games'
  const objectFit = fit || style.fit || (file?.endsWith('.svg') ? 'contain' : 'cover')
  const native = brand && file === brand.logo
  const poster = game && native && showcase
  const studio = !game && native && showcase && brand.id !== 'default'
  const family = ['platform', 'gift-cards'].includes(brand?.group) ? 'gift'
    : ['music', 'video'].includes(brand?.group) ? 'media'
      : brand?.group === 'gaming' ? 'gaming' : 'creative'
  const padding = game ? '0%' : style.padding || '18%'
  return (
    <div data-provider={brand?.id} data-studio={studio ? family : undefined}
      className={`artwork ${game ? 'artwork--game' : 'artwork--brand'} ${className}`}
      style={{ aspectRatio: ratio, '--artwork-background': style.background || 'var(--color-artwork)', '--artwork-fit': objectFit, '--artwork-padding': padding }}>
      {game && objectFit === 'contain' && brand.hero && <img className="artwork-backdrop" src={brand.hero} alt="" aria-hidden="true" width="1920" height="620" loading={eager ? 'eager' : 'lazy'} decoding="async" />}
      {failedSource !== file ? (
        <span className="artwork-face">
          <img className="artwork-image" src={file}
            srcSet={poster ? `${file} 300w, ${brand.cover} 600w` : undefined}
            sizes={poster ? (eager ? '(max-width: 680px) 195px, 340px' : '(max-width: 540px) 46vw, 270px') : undefined}
            alt={decorative ? '' : `${label} product artwork`}
            width={game ? 600 : 480} height={game ? 900 : 480}
            loading={eager ? 'eager' : 'lazy'} decoding="async" fetchPriority={eager ? 'high' : 'auto'}
            onError={() => setFailedSource(file)} />
        </span>
      ) : (
        <span className="artwork-fallback">
          <BrandLogo brand={game ? 'steam' : 'default'} size={56} decorative />
          <span>{label}</span>
        </span>
      )}
    </div>
  )
}
