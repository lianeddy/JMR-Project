import { Phone, Envelope, MapPin } from "@phosphor-icons/react";
import { ADDRESS, EMAIL, PHONES, SITEPLAN_PATH } from "../data/site";
import { GREETING, waUrl } from "../lib/whatsapp";
import { track } from "../lib/track";
import { WhatsAppGlyph } from "./icons";

/** Landing-page contact: plain WhatsApp chat, no lot selection (that happens on the siteplan page). */
export default function Contact() {
  return (
    <section id="kontak" className="section" aria-labelledby="kontak-h">
      <div className="contact">
        <div className="contact__info">
          <div className="section__intro">
            <h2 id="kontak-h">Tim Pemasaran Siap Membantu Anda</h2>
            <p>Tanyakan unit, harga, dan cara pembelian. Kami siap membalas lewat WhatsApp.</p>
          </div>
          <ul className="contact__list">
            {PHONES.map((p) => (
              <li key={p.wa}><Phone size={20} aria-hidden="true" /><a href={`tel:+${p.wa}`}>{p.display}</a></li>
            ))}
            <li><Envelope size={20} aria-hidden="true" /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><MapPin size={20} aria-hidden="true" /><span>{ADDRESS.full}</span></li>
          </ul>
        </div>
        <div className="contact__card">
          <h3>Chat langsung via WhatsApp</h3>
          <p>Tekan tombol di bawah, WhatsApp akan terbuka dengan pesan pembuka. Tim kami membalas di jam kerja.</p>
          {PHONES.map((p, i) => (
            <a
              key={p.wa}
              className={`btn btn--lg btn--block ${i === 0 ? "btn--solid" : "btn--outline"}`}
              href={waUrl(p.wa, GREETING)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("wa_click", { source: "contact", plotCount: 0 })}
            >
              <WhatsAppGlyph size={18} /> Chat {p.display}
            </a>
          ))}
          <p className="contact__hint">
            Sudah tahu kavling yang Anda incar? <a href={SITEPLAN_PATH}>Pilih di peta kavling</a> dan kirim pertanyaan dari sana.
          </p>
        </div>
      </div>
    </section>
  );
}
