// Server components. Import the two CSS layers once, in the page or layout that uses them.
import type { ReactNode } from "react";

export function Button({ href, children, size }: { href: string; children: ReactNode; size?: "sm" }) {
  return <a href={href} className={size ? "ds-btn ds-btn-sm" : "ds-btn"}>{children}</a>;
}

export function GhostLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} className="ds-ghost">{children} <i aria-hidden>→</i></a>;
}

export function Nav({ brand, links, end }: { brand: ReactNode; links: [string, string][]; end: ReactNode }) {
  return (
    <nav className="ds-nav" aria-label="Main">
      <a href="/" className="ds-brand">{brand}</a>
      <div className="ds-navlinks">{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div>
      <div className="ds-navend">{end}</div>
    </nav>
  );
}

/** Two-tone headline: first line in foreground, second muted. */
export function Headline({ as: Tag = "h2", first, second }: { as?: "h1" | "h2"; first: string; second: string }) {
  return <Tag className={Tag === "h1" ? "ds-display" : "ds-title"}>{first} <span>{second}</span></Tag>;
}

export function Stats({ items }: { items: [string, string][] }) {
  return <div className="ds-stats">{items.map(([value, label]) => <div key={label}><b>{value}</b><small>{label}</small></div>)}</div>;
}

export function Window({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <div className="ds-window">
      <div className="ds-windowbar"><i /><i /><i /><span>{title}</span>{note && <em>{note}</em>}</div>
      {children}
    </div>
  );
}

export function Status({ tone, children }: { tone?: "ok" | "info" | "warn"; children: ReactNode }) {
  return <span className="ds-status" data-tone={tone}>{children}</span>;
}

export function Notes({ items }: { items: [string, string, ReactNode?][] }) {
  return <div className="ds-notes">{items.map(([title, text, art]) => <div key={title}>{art}<h3>{title}</h3><p>{text}</p></div>)}</div>;
}

export function Faq({ items }: { items: [string, string][] }) {
  return <>{items.map(([q, a]) => <details key={q} className="ds-faq"><summary>{q}</summary><p className="ds-text">{a}</p></details>)}</>;
}

export function Footer({ about, columns }: { about: ReactNode; columns: [string, [string, string][]][] }) {
  return (
    <footer className="ds-footer">
      <div>{about}</div>
      {columns.map(([title, links]) => (
        <div key={title}>
          <h4>{title}</h4>
          <ul>{links.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}</ul>
        </div>
      ))}
    </footer>
  );
}
