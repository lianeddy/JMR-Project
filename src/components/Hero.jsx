import { ArrowRight } from "@phosphor-icons/react";
import { PHONES, SITEPLAN_PATH } from "../data/site";
import { GREETING, waUrl } from "../lib/whatsapp";
import { track } from "../lib/track";
import { WhatsAppGlyph } from "./icons";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <h1 className="hero__h1">
        Cepat ke Mana Saja,<br /><span className="hero__accent">Nyaman Setiap Hari</span>
      </h1>
      <p className="hero__p">
        Kavling siap bangun di Tambun Selatan, Bekasi — lokasi strategis dekat tol dan LRT. Bangun rumah idaman sesuai keinginan Anda.
      </p>
      <div className="hero__ctas">
        <a className="btn btn--solid btn--lg" href={SITEPLAN_PATH}>
          Pilih Kavling di Peta <ArrowRight size={16} weight="bold" aria-hidden="true" />
        </a>
        <a
          className="btn btn--outline btn--lg"
          href={waUrl(PHONES[0].wa, GREETING)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("wa_click", { source: "hero", plotCount: 0 })}
        >
          <WhatsAppGlyph size={18} /> Tanya via WhatsApp
        </a>
      </div>
    </section>
  );
}
