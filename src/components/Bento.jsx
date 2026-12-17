import { Train, Mosque, Check, ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { ADDRESS, DISTANCES, FACILITIES, FACILITY_HIGHLIGHTS, MAPS_URL, SITEPLAN_PATH } from "../data/site";
import { STATS } from "../data/siteplan";
import { useInView } from "../hooks/useInView";
import Img from "./Img";

// Decorative mini siteplan for the teaser card: gold = available, light = selected, dark = not available.
const TEASER = "aadaadsdaadd" + "dadaaddadsad";

export default function Bento() {
  const [ref, visible] = useInView({ threshold: 0.05 });
  const cell = (cls, i) => ({ className: `cell ${cls} ${visible ? "in" : ""}`, style: { "--i": i } });
  const [jalan, tol, taman, masjid] = FACILITIES;

  return (
    <section className="section bento-wrap" aria-label="Fasilitas dan lokasi">
      <div className="bento" ref={ref}>
        <article {...cell("s22 cell--photo", 0)}>
          <Img src="/images/hero-kavling.jpg" alt="Kavling siap bangun Jatimulya Regency" width="844" height="1500" loading="eager" fetchPriority="high" />
          <div className="cell__scrim" />
          <p className="cell__caption"><strong>{ADDRESS.street}</strong>{ADDRESS.locality}, Bekasi</p>
        </article>

        <article {...cell("s21 cell--stat", 1)}>
          <p className="stat"><span className="stat__fig">{STATS.available}</span> kavling tersedia</p>
          <p className="stat__sub">Siap bangun, SHM per unit · <a href={SITEPLAN_PATH}>lihat di peta</a></p>
        </article>

        <article id="fasilitas" {...cell("s21 cell--photo", 2)}>
          <Img src="/images/fasilitas-jalan.jpg" alt={jalan.title} width="1500" height="844" loading="lazy" />
          <div className="cell__scrim" />
          <div className="cell__overlay"><h3>{jalan.title}</h3><p>{jalan.text}</p></div>
        </article>

        <article {...cell("cell--text", 3)}>
          <Train size={22} aria-hidden="true" />
          <h3>{tol.title}</h3>
          <p>{tol.text}</p>
        </article>

        <article {...cell("s12 cell--photo", 4)}>
          <Img src="/images/fasilitas-taman.jpg" alt={taman.title} width="1125" height="2000" loading="lazy" />
          <div className="cell__scrim" />
          <div className="cell__overlay"><h3>{taman.title}</h3><p>{taman.text}</p></div>
        </article>

        <article {...cell("s22 cell--teaser", 5)}>
          <div className="teaser__text">
            <h3>Pilih sendiri kavling Anda dari siteplan</h3>
            <p>Lihat semua blok, tandai kavling yang Anda minati, lalu kirim pertanyaan ke marketing langsung dari peta.</p>
          </div>
          <div className="teaser__grid" aria-hidden="true">
            {TEASER.split("").map((c, i) => <span key={i} className={`tg tg--${c}`} />)}
          </div>
          <a className="btn btn--gold btn--lg teaser__cta" href={SITEPLAN_PATH}>
            Buka Peta Kavling <ArrowRight size={16} weight="bold" aria-hidden="true" />
          </a>
        </article>

        <article {...cell("cell--text", 6)}>
          <Mosque size={22} aria-hidden="true" />
          <h3>{masjid.title}</h3>
          <p>{masjid.text}</p>
        </article>

        <article {...cell("s21 cell--list", 7)}>
          <h3>Legalitas &amp; Utilitas</h3>
          <ul className="facts">
            {FACILITY_HIGHLIGHTS.map((t) => <li key={t}><Check size={18} aria-hidden="true" />{t}</li>)}
          </ul>
        </article>

        <article {...cell("s22 cell--list", 8)}>
          <h3>Dekat dengan Semua Kebutuhan</h3>
          <ul className="dists">
            {DISTANCES.map((d) => <li key={d.place}><span>{d.place}</span><span className="dists__val">{d.dist}</span></li>)}
          </ul>
        </article>

        <article id="lokasi" {...cell("s21 cell--photo", 9)}>
          <Img src="/images/lokasi-lingkungan.jpg" alt="Lingkungan Jatimulya Regency" width="2000" height="1125" loading="lazy" />
          <div className="cell__scrim" />
          <div className="cell__overlay">
            <h3>Perumahan Jatimulya Regency</h3>
            <p>{ADDRESS.full}</p>
            <a className="cell__link" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
              Buka di Google Maps <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
