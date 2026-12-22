import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'fs'
import path from 'path'

test('PWA manifest: the linked manifest describes the current GameVault storefront', () => {
  const manifests = ['public/manifest.webmanifest']
  const html = fs.readFileSync(path.resolve('index.html'), 'utf8')
  assert.match(html, /rel="manifest" href="\/manifest\.webmanifest"/)

  for (const m of manifests) {
    const manifestPath = path.resolve(m)
    assert.ok(fs.existsSync(manifestPath), `${m} exists`)

    const content = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
    assert.equal(content.name, 'GameVault')
    assert.equal(content.short_name, 'GameVault')
    assert.equal(content.display, 'standalone')
    assert.equal(content.start_url, '/')
    assert.equal(content.scope, '/')
    assert.equal(content.theme_color, '#0f172a')
    assert.ok(Array.isArray(content.icons))
    assert.ok(content.icons.length >= 3)

    const has192 = content.icons.some((i) => i.sizes === '192x192')
    const has512 = content.icons.some((i) => i.sizes === '512x512')
    const hasMaskable = content.icons.some((i) => i.purpose === 'maskable')
    assert.ok(has192, `${m} contains 192x192 icon`)
    assert.ok(has512, `${m} contains 512x512 icon`)
    assert.ok(hasMaskable, `${m} contains maskable icon`)

    assert.ok(Array.isArray(content.shortcuts), `${m} contains shortcuts array`)
    assert.ok(content.shortcuts.length >= 3, `${m} has all 3 storefront shortcuts`)
    for (const url of ['/games', '/subscriptions', '/account/orders']) {
      assert.ok(content.shortcuts.some(shortcut => shortcut.url === url), `${m} contains ${url}`)
    }
  }
})

test('PWA service worker: valid file and offline fallback', () => {
  const swPath = path.resolve('public/sw.js')
  assert.ok(fs.existsSync(swPath), 'sw.js exists')

  const code = fs.readFileSync(swPath, 'utf8')
  assert.match(code, /CACHE_NAME/)
  assert.match(code, /addEventListener\('install'/)
  assert.match(code, /addEventListener\('fetch'/)
  assert.match(code, /NETWORK_OFFLINE/)
  assert.match(code, /Promise\.allSettled/)
})

test('PWA icons: all icon files exist on disk with valid byte headers', () => {
  const icon192 = path.resolve('public/icons/icon-192.png')
  const icon512 = path.resolve('public/icons/icon-512.png')
  const iconMaskable = path.resolve('public/icons/icon-maskable.png')
  const iconSvg = path.resolve('public/icons/icon.svg')

  assert.ok(fs.existsSync(icon192), 'icon-192.png exists')
  assert.ok(fs.existsSync(icon512), 'icon-512.png exists')
  assert.ok(fs.existsSync(iconMaskable), 'icon-maskable.png exists')
  assert.ok(fs.existsSync(iconSvg), 'icon.svg exists')

  // Check PNG signature [137, 80, 78, 71, 13, 10, 26, 10]
  const pngSig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
  assert.deepEqual(fs.readFileSync(icon192).subarray(0, 8), pngSig)
  assert.deepEqual(fs.readFileSync(icon512).subarray(0, 8), pngSig)
  assert.deepEqual(fs.readFileSync(iconMaskable).subarray(0, 8), pngSig)
})

test('HTML: index.html contains PWA meta tags and manifest link', () => {
  const htmlPath = path.resolve('index.html')
  const html = fs.readFileSync(htmlPath, 'utf8')

  assert.match(html, /rel="manifest"/)
  assert.match(html, /name="theme-color"/)
  assert.match(html, /name="apple-mobile-web-app-capable"/)
  assert.match(html, /name="mobile-web-app-capable"/)
  assert.match(html, /viewport-fit=cover/)
})
