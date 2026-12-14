import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";

export default function LegalShell({ title, updated, kicker, children }: { title: string; updated?: string; kicker?: string; children: React.ReactNode }) {
  return (
    <>
      <SiteNav />
      <main className="ds-prose" id="main">
        {kicker && <p className="ds-kicker">{kicker}</p>}
        <h1>{title}</h1>
        {updated && <p className="upd">Last updated {updated}</p>}
        {children}
      </main>
      <Footer />
    </>
  );
}
