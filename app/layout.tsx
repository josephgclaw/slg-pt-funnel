import type { Metadata } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import Script from "next/script";
import { headers } from "next/headers";
import { PRODUCTION_PIXEL_HOSTS, isProductionPixelHost, requestHostname } from "./lib/pixel-hosts";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-bebas" });

export const metadata: Metadata = {
  title: "Private Muay Thai Training | Soul Lab Gym Townsville",
  description: "Book a private 1-on-1 Muay Thai session with WMO State Champion Joseph Gabiola. Personalised coaching in Townsville. Limited spots available.",
  openGraph: {
    title: "Private Muay Thai Training | Soul Lab Gym",
    description: "1-on-1 coaching with a WMO State Champion. Book your session today.",
    url: "https://pt.soullabgym.com",
    siteName: "Soul Lab Gym",
    images: [{ url: "/og-pt.jpg", width: 1200, height: 630, alt: "Joseph Gabiola holding pads at Soul Lab Gym" }],
  },
  metadataBase: new URL("https://pt.soullabgym.com"),
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Pixel only on production hostnames (never previews / localhost).
  const pixelAllowed = isProductionPixelHost(requestHostname(await headers()));
  return (
    <html lang="en" className={`${inter.variable} ${bebas.variable}`}>
      <body className={inter.className}>
        {/* Meta Pixel (production hostnames only) */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            if (${JSON.stringify(PRODUCTION_PIXEL_HOSTS)}.indexOf(window.location.hostname.toLowerCase().replace(/\\.$/, '')) !== -1) {
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '2559980727754440');
            fbq('track', 'PageView');
            }
          `}
        </Script>
        {pixelAllowed && (
          <noscript>
            <img height="1" width="1" style={{ display: "none" }}
              src="https://www.facebook.com/tr?id=2559980727754440&ev=PageView&noscript=1"
              alt=""
            />
          </noscript>
        )}
        {children}
      </body>
    </html>
  );
}
