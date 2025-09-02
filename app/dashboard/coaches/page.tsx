'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

function OneOffButton() {
  const [email, setEmail] = useState('');

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setEmail(data.user?.email || '');
    });
  }, []);

  async function buy() {
    if (!email) {
      alert("Connecte-toi d'abord.");
      return;
    }
    const res = await fetch('/api/checkout/oneoff', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    const d = await res.json();
    if (d.url) window.location.href = d.url;
  }

  return <button className="btn-primary" onClick={buy}>Payer 40 €</button>;
}

export default function Coaches() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Coachs partenaires</h1>
      <p>
        Des coachs sportifs réels partout dans le monde. Demande une rencontre
        pour un programme encore plus adapté.
      </p>

      <div className="card p-4 space-y-2">
        <p>Envoyer une demande :</p>
        <form
          action="https://formspree.io/f/example"
          method="POST"
          className="grid md:grid-cols-2 gap-2"
        >
          <input name="name" className="border p-2 rounded" placeholder="Ton prénom" />
          <input name="email" className="border p-2 rounded" placeholder="Ton email" />
          <textarea
            name="goal"
            className="border p-2 rounded md:col-span-2"
            placeholder="Ton objectif et ta ville"
          />
          <button className="btn-primary md:col-span-2">Envoyer</button>
        </form>
        <p className="text-sm opacity-70">
          Remplace l'URL Formspree par ton endpoint.
        </p>
      </div>

      <div className="card p-4 space-y-2">
        <h2 className="font-semibold">Acheter 1 séance réelle (40€)</h2>
        <OneOffButton />
      </div>
    </div>
  );
}
