import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

//GA4
const GA_ID = "G-8D17Z5HEZ3"; 

export const metadata: Metadata = {
  // PENTING: Menggunakan domain asli
  metadataBase: new URL("https://daraecreativedm.vercel.app"),

  title: {
    default: "Darae Creative | Jasa IT & Digital Creative",
    template: "%s | Darae Creative",
  },

  description:
    "Mitra digital terpercaya untuk transformasi bisnis Anda. Spesialis Web Development, Aplikasi Android, dan Digital Creative.",

  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },

  // menambahkan GSC (pastikan pakai kode aslimu)
  verification: {
    google: "15BqmRaH14FPpArn-2vgTrMFMxFgLvQ0ooeW12kwLVI",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Darae Creative",
  url: "https://daraecreativedm.vercel.app",
  logo: "https://daraecreativedm.vercel.app/icon.png",
  description:
    "Mitra digital terpercaya untuk transformasi bisnis Anda. Spesialis Web Development, Aplikasi Android, dan Digital Creative.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bandung",
    addressRegion: "Jawa Barat",
    addressCountry: "ID",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+62-821-1708-8846",
    contactType: "customer service",
    availableLanguage: "Indonesian",
  },
  //link medsos aktif
  sameAs: ["https://www.tiktok.com/@darae.ctc?_r=1&_t=ZS-9CKbSmZyaZw"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className={inter.className}>
        {/* Google Analytics 4 (gtag.js) - otomatis disuntikkan ke <head> oleh Next.js */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="beforeInteractive"
        />
        <Script id="google-analytics" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>

        <Providers>
          {/* Perhatikan: Di sini TIDAK ADA Navbar, Footer, atau Salju.
              Layout ini "netral". Halaman User akan dapat hiasan dari (public)/layout.tsx
              Halaman Admin akan tetap bersih.
            */}
          {children}
        </Providers>
      </body>
    </html>
  );
}