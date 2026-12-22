import { checkoutOrigin, stripeKeyMode } from '../serverless/checkoutPolicy.js'

// This deployment serves guest checkout. Accounts and support tickets live
// on the Express deployment, which exposes its own health endpoint.
export function storefrontHealth(environment) {
  const stripe = stripeKeyMode(environment)
  let checkoutReady = stripe === 'test-mode'
  try { checkoutOrigin(environment) } catch { checkoutReady = false }
  return { ok: true, stripe, checkoutReady, guestOnly: true }
}

export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  res.status(200).json(storefrontHealth(process.env))
}
