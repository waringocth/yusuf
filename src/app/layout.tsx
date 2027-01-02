import VisitTracking from '@/components/VisitTracking';
import type { Metadata } from 'next';
import './globals.css';
import { Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google';
import { getSettings } from '@/app/actions/settings';

const sans = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'], display: 'swap', variable: '--font-jakarta',
});
const display = Playfair_Display({
  subsets: ['latin', 'latin-ext'], display: 'swap', variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: {
    default: 'Kılınç Turizm | 33 Yıllık Tecrübe ile Hac, Umre ve Kültür Turları',
    template: '%s | Kılınç Turizm',
  },
  description:
    'TÜRSAB üye numarası 18086 olan Kılınç Turizm’in 2027 Ramazan ve Şevval umresi programlarını, oda fiyatlarını, hac ve kültür turlarını inceleyin.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/favicon-96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon.svg?v=2', sizes: 'any', type: 'image/svg+xml' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
  },
  keywords: [
    'Umre', 'Hac', 'Kılınç Turizm', 'Ramazan Umresi 2027', 'Şevval Umresi 2027', 'TÜRSAB 18086',
    'Umre Fiyatları', 'Kültür Turu', 'Balkan Turu', 'Hac Programı 2026',
  ],
  openGraph: {
    title: 'Kılınç Turizm | Hac, Umre ve Kültür Turları',
    description: 'Kılınç Turizm’in 33 yıllık tecrübesiyle hac ve umre yolculuğunuzu planlayın. TÜRSAB Üye No 18086.',
    type: 'website',
    locale: 'tr_TR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kılınç Turizm',
    description: '33 yıllık tecrübeyle Hac, Umre ve Kültür Turları.',
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let settings: Record<string, string> = {};
  try {
    settings = await getSettings();
  } catch {
    // Settings table may not exist yet (before db push), fail silently
  }

  const configuredGtm = settings.gtm_id?.trim() || 'GTM-5F67S8MR';
  const gtmId = /^GTM-[A-Z0-9]+$/.test(configuredGtm) ? configuredGtm : null;
  const metaPixelId = settings.meta_pixel_id;

  return (
    <html lang="tr" className={[sans.variable, display.variable].join(" ")}>
      <head>
        {/* Google Tag Manager */}
        {gtmId && (
          <script
            dangerouslySetInnerHTML={{
              __html: `if(!location.pathname.startsWith('/admin'))(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`,
            }}
          />
        )}

        {/* Meta Pixel */}
        {metaPixelId && (
          <script
            dangerouslySetInnerHTML={{
              __html: `if(!location.pathname.startsWith('/admin')){!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${metaPixelId}');
fbq('track', 'PageView');}`,
            }}
          />
        )}
      </head>
      <body>
        <VisitTracking />
        {/* GTM NoScript fallback */}
        {gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
        )}

        {children}
      </body>
    </html>
  );
}
