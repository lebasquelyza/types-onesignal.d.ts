'use client'
import { getLocale,setLocale } from '@/lib/i18n'
export function LocaleSwitcher(){const loc=typeof window!=='undefined'?getLocale():'fr';const next=loc==='fr'?'en':'fr';return <button onClick={()=>setLocale(next)} className='btn'>{next.toUpperCase()}</button>}