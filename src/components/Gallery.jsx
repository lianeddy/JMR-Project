import { ArrowRight } from "@phosphor-icons/react";
import { INSPIRATIONS, SITEPLAN_PATH } from "../data/site";
import Img from "./Img";

export default function Gallery() {
  return (
    <section id="inspirasi" className="section" aria-labelledby="inspirasi-h">
      <div className="section__head section__head--row">
        <div className="section__intro">
          <h2 id="inspirasi-h">Rumah yang bisa Anda bangun di sini</h2>
          <p>Kavling siap bangun memberi Anda kebebasan menentukan desain. Berikut beberapa ide rumah satu lantai yang pas untuk ukuran kavling di Jatimulya Regency.</p>
        </div>
        <a className="btn btn--outline btn--lg" href={SITEPLAN_PATH}>
          Cari kavling yang pas <ArrowRight size={16} weight="bold" aria-hidden="true" />
        </a>
      </div>
      <div className="gallery">
        {INSPIRATIONS.map((g) => (
          <figure key={g.src} className="gallery__item">
            <Img src={g.src} alt={g.alt} width="1248" height="832" loading="lazy" />
            <figcaption>{g.caption}</figcaption>
          </figure>
        ))}
      </div>
      <p className="gallery__note">Ilustrasi desain sebagai inspirasi. Kavling dijual tanpa bangunan.</p>
    </section>
  );
}
