import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Devanagari } from "next/font/google";
import "@/styles/ds/tokens.css";
import "@/styles/ds/components.css";
import "@/styles/ds/illustrations.css";
import { SITE } from "@/lib/site";
import { faq } from "@/lib/faq";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const deva = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["600"], variable: "--font-deva", display: "swap" });

// Restores the saved theme and motion choice before the first paint.
const restore = `try{for(const k of ["theme","motion"]){const v=localStorage.getItem("gv-"+k);if(v)document.documentElement.dataset[k]=v}}catch(e){}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Gyanvistara — The AI teaching assistant for your school",
  description: "Lesson plans, worksheets, question papers and more in minutes. Gyanvistara gives every teacher back their evenings.",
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
  },
  twitter: { card: "summary_large_image", title: "Gyanvistara — Teach more. Prepare less." },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Gyanvistara",
      url: SITE,
      logo: `${SITE}/logo.png`,
      telephone: "+91-9667377685",
      email: "harshit.gyanvistara@gmail.com",
      sameAs: ["https://www.instagram.com/gyanvistara.ai", "https://www.facebook.com/share/19Kyf7PJpz/"],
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
      </body>
    </html>
  );
}
