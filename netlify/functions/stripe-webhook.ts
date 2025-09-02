
import Stripe from 'stripe'
import { createClient } from '@supabase/supabase-js'
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, { apiVersion: '2024-06-20' as any })

export const handler = async (event: any) => {
  const sig = event.headers['stripe-signature']
  if (!sig) return { statusCode: 400, body: 'No signature' }

  let stripeEvent: Stripe.Event
  try {
    stripeEvent = stripe.webhooks.constructEvent(event.body, sig, process.env.STRIPE_WEBHOOK_SECRET as string)
  } catch (err: any) {
    return { statusCode: 400, body: `Webhook Error: ${err.message}` }
  }

  if (stripeEvent.type === 'checkout.session.completed') {
    const session = stripeEvent.data.object as Stripe.Checkout.Session
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY as string
    const supabase = createClient(supabaseUrl, supabaseKey)

    const packId = session.metadata?.packId as string | undefined
    const userId = session.metadata?.userId as string | undefined
    const addOns = session.metadata?.addOns ? JSON.parse(session.metadata?.addOns) : []

    if (session.mode === 'subscription') {
      if (userId && packId) {
        await supabase.from('profiles').upsert({
          auth_user_id: userId,
          email: session.customer_email,
          current_plan: packId,
          addons: addOns
        }, { onConflict: 'auth_user_id' })
      }
    } else if (session.mode === 'payment') {
      const amount_total = (session.amount_total || 0) / 100
      await supabase.from('purchases').insert({
        user_id: null, // peut être relié via email → profile ultérieurement
        kind: 'oneoff_session',
        amount: amount_total,
        currency: session.currency?.toUpperCase() || 'EUR'
      })
    }
  }

  return { statusCode: 200, body: 'success' }
}
