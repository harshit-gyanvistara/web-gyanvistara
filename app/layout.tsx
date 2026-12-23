import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Devanagari } from "next/font/google";
import "@/styles/ds/tokens.css";
import "@/styles/ds/components.css";
import "@/styles/ds/illustrations.css";
import { SITE } from "@/lib/site";
import { faq } from "@/lib/faq";
import Analytics from "@/components/Analytics";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const deva = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["600"], variable: "--font-deva", display: "swap" });

// Restores the saved theme and motion choice before the first paint.
const restore = `try{for(const k of ["theme","motion"]){const v=localStorage.getItem("gv-"+k);if(v)document.documentElement.dataset[k]=v}}catch(e){}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Gyanvistara — AI Teaching Assistant for CBSE & ICSE Schools",
  description: "AI teaching assistant for Indian schools. Draft lesson plans, worksheets and question papers for CBSE, ICSE and state boards in minutes, in English and Hindi.",
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Gyanvistara — Teach more. Prepare less.",
    description: "The AI teaching assistant that drafts, plans and organises so teachers can teach.",
    type: "website",
    siteName: "Gyanvistara",
    url: "/",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gyanvistara — Teach more. Prepare less.",
    description: "The AI teaching assistant that drafts, plans and organises so teachers can teach.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "Gyanvistara",
      url: SITE,
      logo: `${SITE}/logo.png`,
      description: "AI teaching assistant for Indian schools: lesson plans, worksheets, question papers, calendar, tasks and staff roster.",
      areaServed: "IN",
      telephone: "+91-9667377685",
      email: "harshit.gyanvistara@gmail.com",
      contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: "harshit.gyanvistara@gmail.com", telephone: "+91-9667377685", availableLanguage: ["English", "Hindi"] },
      sameAs: ["https://www.instagram.com/gyanvistara.ai", "https://www.facebook.com/share/19Kyf7PJpz/"],
    },
    { "@type": "WebSite", "@id": `${SITE}/#website`, url: SITE, name: "Gyanvistara", inLanguage: "en-IN", publisher: { "@id": `${SITE}/#organization` } },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE}/#app`,
      name: "Gyanvistara",
      applicationCategory: "EducationalApplication",
      operatingSystem: "iOS, Android",
      description: "AI teaching assistant that drafts lesson plans, worksheets and question papers aligned to CBSE, ICSE and state boards, in English and Hindi.",
      audience: { "@type": "Audience", audienceType: "Teachers, principals and school administrators" },
      publisher: { "@id": `${SITE}/#organization` },
    },
    { "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${deva.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restore }} />
      </head>
      <body className="ds">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
