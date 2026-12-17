import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft } from "@phosphor-icons/react";
import { AVAILABLE, LOT_BY_ID, STATS, lotLabel } from "../data/siteplan";
import { readJSON, writeJSON, STORAGE_KEYS } from "../lib/storage";
import { track } from "../lib/track";
import SiteMap from "../components/SiteMap";
import InquiryPanel from "../components/InquiryPanel";
import Footer from "../components/Footer";
import { Wordmark } from "../components/icons";

const valid = (ids) => [...new Set(ids)].filter((id) => AVAILABLE.has(id));

/** Selection from ?kavling=F-12,C2-5 (shared links) merged with the visitor's saved picks. */
function initialSelection() {
  const fromUrl = (new URLSearchParams(window.location.search).get("kavling") || "").split(",").map((s) => s.trim());
  const saved = readJSON(STORAGE_KEYS.selection, []);
  return valid([...(Array.isArray(saved) ? saved : []), ...fromUrl]);
}

export default function SitePlanPage() {
  const [sel, setSel] = useState(initialSelection);
  const [hover, setHover] = useState(null);
  const [announce, setAnnounce] = useState("");

  useEffect(() => {
    writeJSON(STORAGE_KEYS.selection, sel);
    const url = new URL(window.location.href);
    if (sel.length) url.searchParams.set("kavling", sel.join(","));
    else url.searchParams.delete("kavling");
    window.history.replaceState(null, "", url.pathname + url.search.replace(/%2C/g, ",") + url.hash);
  }, [sel]);

  const toggle = useCallback((id) => {
    if (!AVAILABLE.has(id)) return;
    const on = sel.includes(id);
    setAnnounce(`${lotLabel(LOT_BY_ID[id])} ${on ? "dihapus dari" : "ditambahkan ke"} pilihan`);
    track(on ? "lot_deselect" : "lot_select", { lot: id });
    setSel(on ? sel.filter((x) => x !== id) : [...sel, id]);
  }, [sel]);

  const selectedSet = useMemo(() => new Set(sel), [sel]);
  const lots = useMemo(() => sel.map((id) => LOT_BY_ID[id]), [sel]);
  const hoverText = hover && LOT_BY_ID[hover]
    ? `${lotLabel(LOT_BY_ID[hover])} · ${selectedSet.has(hover) ? "dipilih" : "tersedia"}`
    : "";

  return (
    <div className="sp-page page-enter">
      <main className="sp">
        <div className="sp__mapcol">
          <header className="sp__top">
            <div className="sp__brand">
              <a className="btn btn--ghost" href="/"><ArrowLeft size={16} aria-hidden="true" /> Beranda</a>
              <span className="sp__brandtext"><Wordmark /></span>
            </div>
            <p className="sp__note">Ilustrasi digambar ulang dari siteplan, bukan skala</p>
          </header>
          <p className="sp__hint">Cubit atau tekan + untuk memperbesar, geser untuk memindahkan peta</p>
          <SiteMap selected={selectedSet} onToggle={toggle} onHover={setHover} hover={hover} />
        </div>

        <aside className="sp__side" aria-label="Pilihan kavling dan formulir pertanyaan">
          <div className="sp__intro">
            <h1>Pilih kavling, lalu kirim pertanyaan</h1>
            <p>Klik kavling kuning untuk memilih. <strong>{STATS.available}</strong> dari {STATS.total} kavling masih tersedia.</p>
          </div>
          <ul className="legend" aria-label="Keterangan peta">
            <li><span className="sw sw--avail" aria-hidden="true" />Tersedia</li>
            <li><span className="sw sw--sel" aria-hidden="true" />Dipilih</li>
            <li><span className="sw sw--unavail" aria-hidden="true" />Tidak tersedia</li>
            <li><span className="sw sw--hatch" aria-hidden="true" />Fasos / Fasum</li>
          </ul>
          <p className="sp__hover">{hoverText || <span className="sp__hover-hint">Arahkan kursor atau ketuk kavling kuning untuk memilih.</span>}</p>
          <InquiryPanel lots={lots} onRemove={toggle} onClear={() => setSel([])} />
        </aside>
        <p className="sr-only" aria-live="polite">{announce}</p>
      </main>
      <Footer />
    </div>
  );
}
