
import './globals.css'
import { ReactNode } from 'react'
import Link from 'next/link'
import { LocaleSwitcher } from '@/components/locale-switcher'
import { t } from '@/lib/i18n'

export const metadata = { title: process.env.NEXT_PUBLIC_APP_NAME || 'Files Le Coach' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr"><body>
      <header className="border-b bg-white sticky top-0 z-40">
        <div className="container flex items-center gap-4 py-4">
          <Link href="/" className="font-semibold text-xl">{t('brand')}</Link>
          <nav className="ml-auto flex items-center gap-4">
            <Link href="/pricing" className="link">{t('pricing')}</Link>
            <Link href="/login" className="link">{t('login')}</Link>
            <LocaleSwitcher />
          </nav>
        </div>
      </header>
      <main className="container py-6">{children}</main>
      <footer className="container py-10 text-sm opacity-70">© {new Date().getFullYear()} Files Le Coach</footer>
      <script dangerouslySetInnerHTML={{__html:`
        if(typeof window!=='undefined'&&!window.OneSignal){window.OneSignal=window.OneSignal||[];OneSignal.push(function(){OneSignal.init({appId:'${process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID||''}'});});}
      `}}/>
    </body></html>
  )
}
