
import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'

export async function POST(req: NextRequest) {
  const { packId, priceId, addOnPriceIds, userId, email } = await req.json()
  if (!priceId || !packId || !userId || !email) return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
  const origin = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

  const line_items: any[] = [{ price: priceId, quantity: 1 }]
  if (Array.isArray(addOnPriceIds)) {
    for (const pid of addOnPriceIds) { if (pid) line_items.push({ price: pid, quantity: 1 }) }
  }

  const discounts: any[] = []
  const hasVisioAddOn = Array.isArray(addOnPriceIds) && addOnPriceIds.includes('price_addon_visio_monthly_eur')
  if (hasVisioAddOn && packId === 'plus' && process.env.STRIPE_COUPON_PLUS_50) discounts.push({ coupon: process.env.STRIPE_COUPON_PLUS_50 })
  if (hasVisioAddOn && packId === 'premium' && process.env.STRIPE_COUPON_PREMIUM_100) discounts.push({ coupon: process.env.STRIPE_COUPON_PREMIUM_100 })

  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    client_reference_id: email,
    customer_email: email,
    line_items,
    discounts: discounts.length ? discounts : undefined,
    metadata: { packId, userId, email, addOns: JSON.stringify(addOnPriceIds || []) },
    success_url: `${origin}/dashboard?checkout=success`,
    cancel_url: `${origin}/pricing`
  })

  return NextResponse.json({ url: session.url })
}
