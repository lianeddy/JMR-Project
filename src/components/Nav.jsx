import { useEffect, useRef, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { NAV_LINKS, SITEPLAN_PATH } from "../data/site";
import { Wordmark } from "./icons";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const burgerRef = useRef(null);
  const menuRef = useRef(null);

  // Mobile menu: Esc closes, focus moves in, closes when resized to desktop.
  useEffect(() => {
    if (!open) return undefined;
    menuRef.current?.querySelector("a")?.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === "Escape") { setOpen(false); burgerRef.current?.focus(); }
    };
    const mql = window.matchMedia("(min-width: 60.01rem)");
    const onMq = (e) => { if (e.matches) setOpen(false); };
    document.addEventListener("keydown", onKey);
    mql.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      mql.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <header className="site-header">
      <p className="banner">
        Kavling terbatas — <a href={SITEPLAN_PATH}>lihat peta kavling tersedia →</a>
      </p>
      <nav className="nav" aria-label="Navigasi utama">
        <div className="nav__inner">
          <a href="#top" className="nav__brand" aria-label="Jatimulya Regency, kembali ke atas"><Wordmark /></a>
          <div className="nav__links">
            {NAV_LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </div>
          <div className="nav__actions">
            <a className="btn btn--solid nav__cta" href={SITEPLAN_PATH}>Lihat Peta Kavling</a>
            <button
              ref={burgerRef}
              type="button"
              className="nav__burger"
              aria-label={open ? "Tutup menu" : "Buka menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X size={20} /> : <List size={20} />}
            </button>
          </div>
        </div>
        {open && (
          <div className="nav__menu" id="mobile-menu" ref={menuRef}>
            {NAV_LINKS.filter((l) => l.href !== SITEPLAN_PATH).map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
            ))}
            <a className="btn btn--solid btn--block" href={SITEPLAN_PATH}>Lihat Peta Kavling</a>
          </div>
        )}
      </nav>
    </header>
  );
}
