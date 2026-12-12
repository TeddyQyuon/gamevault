import test from 'node:test'
import assert from 'node:assert/strict'
import { storefrontHealth } from '../api/health.js'
import { displayOffer } from '../src/utils/stock.js'
import { PRODUCTS } from '../src/data/products.js'
import { getProducts } from '../src/services/catalogService.js'

test('display price uses the cheapest available option without reordering editions', () => {
  const variants = [
    { priceCents: 100, stock: 0 },
    { priceCents: 400, stock: 1 },
    { priceCents: 300, inStock: true, stockMode: 'on_demand' },
  ]
  assert.equal(displayOffer({ variants }), variants[2])
  assert.equal(variants[0].priceCents, 100)
  assert.equal(displayOffer({ variants: variants.slice(0, 1) }), variants[0])
  assert.equal(displayOffer({ variants: [] }), null)
})

test('catalogue search matches platform, title and region together', async t => {
  t.mock.method(globalThis, 'fetch', async () => Response.json({ products: PRODUCTS }))
  const games = await getProducts({ q: 'Steam   ELDEN', category: 'games' })
  assert.deepEqual(games.map(p => p.slug), ['elden-ring'])
  const cards = await getProducts({ q: 'Singapore steam', category: 'gift-cards' })
  assert.equal(cards.length, 1)
  assert.match(cards[0].title, /Steam Wallet/)
  assert.deepEqual(await getProducts({ q: 'nintendo elden' }), [])
})

test('guest deployment does not report payments ready without valid configuration', () => {
  assert.equal(storefrontHealth({}).checkoutReady, false)
  const settings = { STRIPE_SECRET_KEY: 'sk_test_fixture', CLIENT_URL: 'https://example.com' }
  assert.deepEqual(storefrontHealth(settings), { ok: true, guestOnly: true, stripe: 'test-mode', checkoutReady: true })
  assert.equal(storefrontHealth({ ...settings, CLIENT_URL: 'broken' }).checkoutReady, false)
  assert.equal(storefrontHealth({ STRIPE_SECRET_KEY: 'sk_live_fixture' }).stripe, 'live')
})
