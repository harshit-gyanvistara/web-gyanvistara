"use client";
// The only components that need JavaScript.
import { useEffect, useId, useState, type KeyboardEvent, type ReactNode } from "react";

export function Tabs({ label, tabs }: { label: string; tabs: { name: string; content: ReactNode }[] }) {
  const [on, setOn] = useState(0);
  const id = useId();
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (on + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
    setOn(next);
    (e.currentTarget.children[next] as HTMLElement).focus();
  };
  return (
    <>
      <div className="ds-tabs" role="tablist" aria-label={label} onKeyDown={onKey}>
        {tabs.map((t, i) => (
          <button key={t.name} id={`${id}-t${i}`} type="button" role="tab" aria-selected={i === on} aria-controls={`${id}-p`} tabIndex={i === on ? 0 : -1} className="ds-tab" onClick={() => setOn(i)}>{t.name}</button>
        ))}
      </div>
      <div id={`${id}-p`} role="tabpanel" aria-labelledby={`${id}-t${on}`} style={{ marginTop: 22 }}>{tabs[on].content}</div>
    </>
  );
}

export function CopyBlock({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="ds-code">
      <code>{text}</code>
      <button type="button" className="ds-copy" onClick={() => navigator.clipboard.writeText(text).then(() => { setDone(true); setTimeout(() => setDone(false), 1500); })}>
        {done ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

/** Numbered table of contents that highlights the section in view. */
export function Toc({ items }: { items: [string, string][] }) {
  const [active, setActive] = useState(items[0][0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-20% 0px -70% 0px" },
    );
    items.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [items]);
  return (
    <aside className="ds-toc" aria-label="On this page">
      {items.map(([id, name], i) => (
        <a key={id} href={`#${id}`} aria-current={active === id}><span>{String(i + 1).padStart(2, "0")}</span>{name}</a>
      ))}
    </aside>
  );
}

/** Theme and motion switches. The choice is stored and restored by the script in app/layout.tsx. */
export function ThemeControls() {
  const [theme, setTheme] = useState("dark");
  const [motion, setMotion] = useState("on");
  useEffect(() => {
    const d = document.documentElement.dataset;
    setTheme(d.theme ?? "dark");
    setMotion(d.motion ?? "on");
  }, []);
  const save = (key: "theme" | "motion", value: string) => {
    document.documentElement.dataset[key] = value;
    try { localStorage.setItem(`gv-${key}`, value); } catch {}
    (key === "theme" ? setTheme : setMotion)(value);
  };
  return (
    <div className="ds-tabs">
      <button type="button" className="ds-tab" onClick={() => save("motion", motion === "on" ? "off" : "on")}>
        {motion === "on" ? "Pause" : "Play"} motion
      </button>
      <button type="button" className="ds-tab" onClick={() => save("theme", theme === "dark" ? "light" : "dark")}>
        {theme === "dark" ? "Light" : "Dark"} theme
      </button>
    </div>
  );
}
