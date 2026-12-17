/** Site-wide content: navigation, facilities, distances, contacts. */

export interface Facility { icon: string; title: string; text: string; }
export interface Distance { icon: string; place: string; dist: string; }
export interface Inspiration { src: string; alt: string; caption: string; }

export const SITE_URL = "https://jatimulyaregency.id";
export const SITE_NAME = "Jatimulya Regency";
export const SITEPLAN_PATH = "/peta-kavling/";

/** Landing-page nav. `href` starting with "#" scrolls within the landing page. */
export const NAV_LINKS: { label: string; href: string }[] = [
  { label: "Fasilitas", href: "#fasilitas" },
  { label: "Lokasi", href: "#lokasi" },
  { label: "Inspirasi", href: "#inspirasi" },
  { label: "Peta Kavling", href: SITEPLAN_PATH },
  { label: "Kontak", href: "#kontak" },
];

export const FACILITIES: Facility[] = [
  { icon: "road", title: "Jalan Kawasan Teduh & Rapi", text: "Jalan aspal mulus dengan pepohonan rindang di sepanjang kawasan, nyaman untuk jalan kaki dan bersepeda." },
  { icon: "train", title: "10 Menit ke Tol & LRT", text: "Pintu Tol Bekasi Timur dan Stasiun LRT Jatimulya dapat ditempuh singkat dari gerbang perumahan." },
  { icon: "leaf", title: "Ruang Terbuka Hijau", text: "Taman kawasan dan jalur pejalan kaki yang teduh untuk aktivitas keluarga." },
  { icon: "mosque", title: "Masjid JMR", text: "Fasilitas ibadah lengkap di dalam kawasan perumahan untuk kenyamanan warga." },
];

export const FACILITY_HIGHLIGHTS: string[] = [
  "Sertifikat SHM per Unit",
  "Listrik Token 1300–2200 VA",
  "Air Bersih PDAM & Sumur Bor",
  "Serah Terima Kunci Tepat Waktu",
];

export const DISTANCES: Distance[] = [
  { icon: "road", place: "Pintu Tol Bekasi Timur", dist: "2,6 km" },
  { icon: "train", place: "LRT Jati Mulya", dist: "2,8 km" },
  { icon: "hospital", place: "RS Ananda Tambun Selatan", dist: "1 km" },
  { icon: "shop", place: "Bekasi Trade Center Mall 2", dist: "2,8 km" },
  { icon: "hospital", place: "Mitra Keluarga Bekasi", dist: "3,2 km" },
  { icon: "train", place: "Stasiun Kereta Bekasi Timur", dist: "4,8 km" },
];

/** Design ideas shown on the landing page. Illustrations only: plots are sold without a building. */
export const INSPIRATIONS: Inspiration[] = [
  { src: "/images/inspirasi-1.jpg", alt: "Rumah satu lantai berfasad putih dengan kusen kayu dan carport kanopi hitam", caption: "Fasad putih bersih dengan aksen kayu dan carport kanopi" },
  { src: "/images/inspirasi-2.jpg", alt: "Rumah satu lantai dengan teras bertiang kayu, taman depan dan carport", caption: "Teras bertiang kayu dengan taman depan yang hijau" },
  { src: "/images/inspirasi-3.jpg", alt: "Rumah dengan panel kayu vertikal di samping pintu dan carport rangka hitam", caption: "Panel kayu vertikal untuk tampilan hangat dan modern" },
  { src: "/images/inspirasi-4.jpg", alt: "Rumah satu lantai beratap metal dengan pintu kayu dan taman kecil", caption: "Atap metal ringan dengan pintu kayu dan halaman rumput" },
];

export const ADDRESS = {
  street: "Jl. Toyogiri Sel. No.61-62",
  locality: "Jatimulya, Tambun Selatan",
  postalCode: "17510",
  full: "Jl. Toyogiri Sel. No.61-62, Jatimulya, Tambun Selatan, Bekasi 17510",
};

export const MAPS_URL = "https://maps.google.com/?q=Jatimulya+Regency+Bekasi";

export interface Phone { wa: string; display: string; }

/** Marketing numbers. The first one receives inquiries sent from the siteplan page. */
export const PHONES: Phone[] = [
  { wa: "6281219900123", display: "0812 1990 0123" },
  { wa: "6282112608210", display: "0821 1260 8210" },
];

export const EMAIL = "regencyjatimulya@gmail.com";
