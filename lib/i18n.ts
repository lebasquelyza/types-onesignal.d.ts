
import fr from '@/messages/fr.json'
import en from '@/messages/en.json'
export type Locale='fr'|'en'
const dict:Record<Locale,any>={fr,en}
export function getLocale():Locale{if(typeof window==='undefined')return (process.env.NEXT_PUBLIC_DEFAULT_LOCALE as Locale)||'fr';return (localStorage.getItem('locale') as Locale)||'fr'}
export function setLocale(loc:Locale){if(typeof window==='undefined')return;localStorage.setItem('locale',loc);window.location.reload()}
export function t(key:string,params?:Record<string,string|number>){const loc=getLocale();const val=key.split('.').reduce((o:any,k)=>o?.[k],dict[loc])??key;if(!params)return val;return Object.entries(params).reduce((acc,[k,v])=>acc.replace(new RegExp(`{${k}}`,'g'),String(v)),val)}
