import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { pageTitle } from '../src/utils/pageTitle.js'

test('routes have distinct titles and products are named', () => {
  assert.equal(pageTitle('/products/elden-ring'), 'Elden Ring · GameVault')
  assert.equal(pageTitle('/products/missing'), 'Product · GameVault')
  assert.equal(pageTitle('/games/'), 'Games · GameVault')
  assert.equal(pageTitle('/nowhere'), 'Page not found · GameVault')
  const titles = ['/', '/games', '/cart', '/checkout', '/support'].map(pageTitle)
  assert.equal(new Set(titles).size, titles.length)
})

test('demo listings never promise a delivery time', async () => {
  const files = ['data/products.js', 'data/faqs.js', 'services/catalogService.js', 'components/layout/Header.jsx',
    'components/layout/Footer.jsx', 'components/cart/CartDrawer.jsx', 'pages/ProductDetails.jsx', 'pages/Checkout.jsx']
  for (const file of files) {
    const text = await readFile(new URL('../src/' + file, import.meta.url), 'utf8')
    assert.doesNotMatch(text, /within 1 hour|instant code delivery/i, file)
  }
})
