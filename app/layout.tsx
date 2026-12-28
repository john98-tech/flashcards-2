import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Sans_Arabic } from 'next/font/google'
import { AmbientBackground } from '@/components/fx/ambient-background'
import { CursorFx } from '@/components/fx/cursor-fx'
import { SoundEngine } from '@/components/fx/sound-engine'
import { OnboardingTour } from '@/components/onboarding-tour'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { FacebookButton } from '@/components/facebook-button'
import { FeedbackWidget } from '@/components/feedback-widget'
import { MobileContactMenu } from '@/components/mobile-contact-menu'
import { getSession } from '@/lib/auth'
import './globals.css'
import './studyhub.css'

const plex = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plex',
})

const SITE_URL = 'https://kartwketab.vercel.app'

export const metadata: Metadata = {
  title: {
    default: 'Kart w Ketab | فلاش كاردز طبية',
    template: '%s | Kart w Ketab',
  },
  description:
    'ذاكر المواد الطبية بذكاء مع الفلاش كاردز، والتسميع بالكتابة، والمراجعة اليومية، وتقارير تساعدك تثبّت المعلومات.',
  applicationName: 'Kart w Ketab',
  generator: 'Next.js',
  keywords: ['فلاش كاردز', 'طب', 'مذاكرة', 'flashcards', 'medical', 'study', 'kart w ketab', 'كارت وكتاب'],
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: 'Kart w Ketab | فلاش كاردز طبية',
    description:
      'ذاكر المواد الطبية بذكاء مع الفلاش كاردز، والتسميع بالكتابة، والمراجعة اليومية، وتقارير تساعدك تثبّت المعلومات.',
    url: SITE_URL,
    siteName: 'Kart w Ketab',
    type: 'website',
    locale: 'ar_EG',
    images: [{ url: '/logo.png', width: 512, height: 512, alt: 'Kart w Ketab logo' }],
  },
  twitter: {
    card: 'summary',
    title: 'Kart w Ketab | فلاش كاردز طبية',
    description:
      'ذاكر المواد الطبية بذكاء مع الفلاش كاردز، والتسميع بالكتابة، والمراجعة اليومية.',
    images: ['/logo.png'],
  },
  icons: {
    icon: [{ url: '/favicon.svg?v=2', type: 'image/svg+xml' }],
    shortcut: '/favicon.svg?v=2',
    apple: '/logo.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: '#000000',
}

const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('kart-theme');var dark=t!=='light';document.documentElement.classList.toggle('dark',dark);var m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute('content',dark?'#000000':'#f8f5ef')}}catch(e){document.documentElement.classList.add('dark')}})();`

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const session = await getSession()

  return (
    <html lang="ar" dir="rtl" className={plex.variable} suppressHydrationWarning>
      <head>
        {/* Google AdSense */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7153763763309075"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-sans antialiased">
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <AmbientBackground />
        {children}
        {session && (
          <OnboardingTour
            userId={session.id}
            completed={session.onboardingCompleted}
            isAdmin={session.isAdmin}
          />
        )}
        <WhatsAppButton />
        <FacebookButton />
        <FeedbackWidget />
        <MobileContactMenu />
        <CursorFx />
        <SoundEngine />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
