
'use client'
import { packs, addons } from '@/config/packs'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'

function fmtEUR(n: number) {
  try { return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(n) }
  catch { return n + ' €' }
}

export default function PricingPage() {
  const [selectedAddons, setSelectedAddons] = useState<string[]>([])
  const [userEmail, setUserEmail] = useState<string>('')
  const [userId, setUserId] = useState<string>('')

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      const u = data.user
      if (u) { setUserEmail(u.email || ''); setUserId(u.id) }
    })
  }, [])

  function toggleAddon(id: string) {
    setSelectedAddons(a => a.includes(id) ? a.filter(x => x!==id) : [...a, id])
  }

  async function checkout(packId: string, priceId?: string) {
    if (!userId || !userEmail) { alert('Connecte-toi d\'abord.'); return }
    if (!priceId) { alert('Renseigne les priceId Stripe dans config/packs.ts'); return }
    const addOnPriceIds = addons.filter(a => selectedAddons.includes(a.id)).map(a => a.priceId).filter(Boolean)
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ packId, priceId, addOnPriceIds, userId, email: userEmail })
    })
    const data = await res.json()
    if (data.url) window.location.href = data.url
    else alert('Erreur de paiement.')
  }

  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-3 gap-4">
        {packs.map(p => (
          <div key={p.id} className="card p-6">
            <h2 className="text-xl font-semibold">{p.name}</h2>
            <p className="opacity-80 mb-4">{p.description}</p>
            {'price' in p && typeof p.price === 'number' && (
              <div className="text-2xl font-bold">{fmtEUR(p.price)}</div>
            )}
            <button className="btn-primary mt-4" onClick={()=>checkout(p.id, (p as any).priceId)}>Choisir</button>
          </div>
        ))}
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold mb-2">Options Coaching+</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {addons.map(a => (
            <label key={a.id} className="border rounded-xl p-4 flex items-start gap-3 cursor-pointer">
              <input type="checkbox" checked={selectedAddons.includes(a.id)} onChange={()=>toggleAddon(a.id)} className="mt-1" />
              <div>
                <div className="font-medium">{a.name}</div>
                <div className="text-sm opacity-80">{a.description}</div>
                {'price' in a && typeof a.price === 'number' && <div className="mt-1">{fmtEUR(a.price)} / mois</div>}
              </div>
            </label>
          ))}
        </div>
        <p className="text-sm opacity-70 mt-3">La sélection d'options ajoute des abonnements supplémentaires au panier Stripe.</p>
      </div>

      <div className="text-sm opacity-70">
        Note : la <strong>séance réelle à 40€</strong> est un achat ponctuel (mode paiement unique) visible dans la page Coachs.
      </div>
    </div>
  )
}
