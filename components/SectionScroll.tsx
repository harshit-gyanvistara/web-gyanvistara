"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { SECTIONS } from "@/lib/site";

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "auto", block: "start" });
};

/** Scrolls to the section named by a clean URL such as /faq. */
export default function SectionScroll() {
  const path = usePathname();
  useEffect(() => {
    const id = path.replace(/^\//, "");
    if (!(SECTIONS as readonly string[]).includes(id)) return;
    scrollTo(id);
  }, [path]);

  // Same-page navigation without a reload: /faq → push the clean URL and let the effect scroll.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a");
      if (!a || a.target || a.origin !== location.origin) return;
      const onHome = location.pathname === "/" || (SECTIONS as readonly string[]).includes(location.pathname.slice(1));
      if (!onHome || !(SECTIONS as readonly string[]).includes(a.pathname.slice(1))) return;
      e.preventDefault();
      if (a.pathname !== location.pathname) history.pushState(null, "", a.pathname);
      scrollTo(a.pathname.slice(1));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
