# GameVault storefront artwork

## Game art

Each game in `src/data/brands.js` maps to one Steam app ID. The 300 × 450 JPEG is the compact cover. The 600 × 900 WebP is the high-density cover. The 1920 × 620 WebP is the landscape image used by the carousel and the product backdrop. All come from the publisher's Steam library assets. WebP copies retain the original dimensions and composition. The storefront renders titles and controls separately.

Record download URLs, dimensions and the SHA-256 of each shipped WebP in `public/assets/storefront/sources.json`. Check the game, region and edition against the supplier listing. Review new seasonal artwork before replacing existing files. Test all four slides at 320, 390, 930 and 1440 pixels wide. Keep faces clear of the title and controls.

## Digital products

The catalogue pairs each service's original image with a separate branded backdrop. The digital gift card layouts are GameVault illustrations. They do not represent scans of physical cards. The provider files are served unchanged. Keep logos out of generated textures. Check supplier marketing permissions and replace illustrations with approved SKU artwork when supplied.

The four ChatGPT backgrounds in `public/assets/storefront/studio` are 900-pixel WebP exports. Their prompts share the opening paragraph below. Each subsequent paragraph is a separate ending.

> Square 1:1 full-bleed abstract studio photograph for a premium digital retail collection. A single sophisticated graphic texture fills the entire square edge to edge. Luxurious minimal art direction like a limited edition gift card surface. MONOCHROME graphite and silver only, a high-end material study lit with a hard studio softbox and subtle edge highlights. Rich blacks, controlled glimmer, no artificial glow. Composition crucial: central 60 percent quiet, smooth dark gradient negative space for an official logo to be composited later, brightest details at the very edges. No text, no lettering, no marks, no logos, no people, no framing, no border, no object mockups, no actual card, no watermark.

### gift

> A sculptural flowing folded ribbon of brushed iridescent aluminium silk catches the light along the bottom right and top left corners. Long diagonals, silver highlights and tasteful deep charcoal shadows, sensual curves and fine texture. Looks like a finely foil-embossed luxury gift wrap up close.

### gaming

> Ultra crisp geometric diagonals made from overlapping machined bevelled dark titanium plates and perforated matte black mesh. Wide oblique diagonal shadow bands with striking thin silver chamfered edges framing the lower left and upper right corners, a high-end gaming console design language.

### media

> An elegantly twisting sculptural wave of extremely fine black vinyl fins, like an architectural soundwave arcing from the upper right to the lower left along the bottom border. Silky highlights tracing the edges of parallel ribs. Beautiful tactile high contrast chiaroscuro, like high-end audio equipment advertising.

### creative

> An abstract macro close-up of elegant frosted optical glass sheets, faceted bevelled shapes of translucent graphite crystal, soft refracted light and narrow white caustics. Large bold angular planes. Forms rise mainly from the bottom-right corner and top-left. Museum quality Swiss graphic design.

## Release checks

Run `npm test`, `npm run lint` and `npm run build`. Inspect the catalogue, product page, search, wishlist, cart and order summary in both themes. Check mobile and desktop for contrast, cropping and layout shifts. Confirm distribution permissions, supplier authorization and fulfilment for every listing before accepting payments. See [Go-live runbook](GO_LIVE.md).
