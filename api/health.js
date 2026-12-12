import { checkoutOrigin } from '../serverless/checkoutPolicy.js'

// This deployment serves guest checkout. Accounts and support tickets live
// on the Express deployment, which exposes its own health endpoint.
export function storefrontHealth(environment) {
  const key = environment.STRIPE_SECRET_KEY || ''
  const stripe = /^[sr]k_test_.+/.test(key) ? 'test-mode'
    : /^[sr]k_live_.+/.test(key) ? 'live' : 'unconfigured'
  let checkoutReady = stripe !== 'unconfigured'
  try { checkoutOrigin(environment) } catch { checkoutReady = false }
  return { ok: true, stripe, checkoutReady, guestOnly: true }
}

export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  res.status(200).json(storefrontHealth(process.env))
}
