
# Files Fitness App — v3 (Prod-ready starter)
- Next.js 14 + Tailwind
- Supabase (auth + DB)
- Stripe (abonnements + add-ons + achat ponctuel 40€)
- Coupons auto (Plus -50% visio, Premium -100% visio) via env
- Web push OneSignal + CRON Netlify
- FR/EN (bouton)
- Gating par plan (`<PlanGate>`)
- Séance offerte sécurisée (API + DB)

## Déploiement
1. Supabase → clés + exécuter `supabase.sql`
2. Stripe → Products/Prices (packs, add-ons, oneoff) + env
3. Netlify → variables d'env (voir `.env.example`), plugin Next.js, webhook Stripe → `/.netlify/functions/stripe-webhook`
4. OneSignal → appId + REST key

## IDs à renseigner
- `config/packs.ts` : `priceId` pour chaque pack/add-on
- `config/oneoff.ts` : `priceId` pour la séance 40€ (mode payment)

## Accès par plan
Utilise `<PlanGate minPlan="plus|premium">` dans les pages/sections réservées.
