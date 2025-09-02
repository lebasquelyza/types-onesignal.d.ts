const Stripe = require('stripe');
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2024-06-20' });

exports.handler = async (event) => {
  if (event.httpMethod === 'GET') return { statusCode: 200, body: 'Stripe webhook OK' };
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };

  const sig = event.headers['stripe-signature'];
  const whsec = process.env.STRIPE_WEBHOOK_SECRET;
  if (!sig || !whsec) return { statusCode: 400, body: 'Missing signature or secret' };

  const raw = event.isBase64Encoded ? Buffer.from(event.body || '', 'base64') : Buffer.from(event.body || '');
  let evt;
  try { evt = stripe.webhooks.constructEvent(raw, sig, whsec); }
  catch (e) { return { statusCode: 400, body: `Webhook Error: ${e.message}` }; }

  if (evt.type === 'checkout.session.completed') {
    const s = evt.data.object;
    const packId = s.metadata?.packId || null;
    let userId = s.metadata?.userId || null;
    const email = s.customer_details?.email || s.metadata?.email || null;

    try {
      const sbUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      const service = process.env.SUPABASE_SERVICE_ROLE_KEY;

      if (!userId && email) {
        const q = await fetch(`${sbUrl}/rest/v1/profiles?select=id&email=eq.${encodeURIComponent(email)}`, {
          headers: { apikey: anon, Authorization: `Bearer ${service}` },
        });
        if (q.ok) {
          const rows = await q.json();
          userId = rows[0]?.id || null;
        }
      }

      if (userId && packId) {
        const res = await fetch(`${sbUrl}/rest/v1/profiles?id=eq.${encodeURIComponent(userId)}`, {
          method: 'PATCH',
          headers: {
            apikey: anon,
            Authorization: `Bearer ${service}`,
            'Content-Type': 'application/json',
            Prefer: 'return=representation',
          },
          body: JSON.stringify({ current_plan: packId }),
        });
        if (!res.ok) return { statusCode: 500, body: 'Supabase update failed' };
      }
    } catch {
      return { statusCode: 500, body: 'Server error' };
    }
  }
  return { statusCode: 200, body: 'ok' };
};
