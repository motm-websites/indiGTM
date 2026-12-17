import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { siteConfig, contactInfo, socialLinks } from "@/content/site";
import { LeadFormProvider } from "@/components/lead-form/LeadFormContext";
import { LeadFormModal } from "@/components/lead-form/LeadFormModal";
import { PlanEntryFab } from "@/components/lead-form/PlanEntryFab";
import { ScrollManager } from "@/components/scroll/ScrollManager";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const SITE_URL = "https://www.indigtm.com";
const CANONICAL_BASE_URL = "https://indigtm.com";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  slogan: siteConfig.tagline,
  description: siteConfig.description,
  url: SITE_URL,
  email: contactInfo.email,
  telephone: contactInfo.phones[0],
  address: {
    "@type": "PostalAddress",
    streetAddress: contactInfo.address,
    addressCountry: "IN",
  },
  sameAs: socialLinks.map((s) => s.href),
  parentOrganization: {
    "@type": "Organization",
    name: "MOTM Technologies",
  },
};

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(CANONICAL_BASE_URL),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}>
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-PZ78X5GT');`,
          }}
        />
        {/* End Google Tag Manager */}
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-L95CQ1YHMF" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-L95CQ1YHMF');`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col section-bg" suppressHydrationWarning>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PZ78X5GT"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <LeadFormProvider>
          <ScrollManager>
            <Navbar />
            <main className="flex-1 pt-24">{children}</main>
            <Footer />
          </ScrollManager>
          <LeadFormModal />
          <PlanEntryFab />
        </LeadFormProvider>
      </body>
    </html>
  );
}
