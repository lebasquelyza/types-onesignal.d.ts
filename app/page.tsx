
'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { t } from '@/lib/i18n'
export default function Home(){
  const [firstName,setFirstName]=useState<string|null>(null)
  useEffect(()=>{setFirstName(localStorage.getItem('first_name'))},[])
  return (<div className="space-y-6">
    <div className="rounded-2xl p-10 bg-gradient-to-br from-brand to-black text-white">
      <h1 className="text-3xl md:text-5xl font-bold mb-2">Le coach sportif artificiel qui t'accompagne 24/7</h1>
      <p className="opacity-90 max-w-2xl">Séances sur-mesure, conseils nutrition et suivi de progrès.</p>
      <div className="mt-6 flex gap-3">
        <Link href="/register" className="btn-accent">{t('register')}</Link>
        <Link href="/pricing" className="btn-primary">{t('pricing')}</Link>
      </div>
    </div>
    <div className="card p-6">
      <h2 className="text-2xl font-semibold">{firstName ? t('greet',{name:firstName}) : 'Bienvenue'}</h2>
      <p className="mt-2">Profite de ta <strong>séance offerte</strong> (une seule fois par adresse email).</p>
      <div className="mt-4"><Link href="/dashboard" className="btn-primary">Aller au tableau de bord</Link></div>
    </div>
  </div>)
}
