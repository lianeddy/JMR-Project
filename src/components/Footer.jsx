import { ADDRESS, SITE_NAME } from "../data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer__name">{SITE_NAME}</p>
      <p className="footer__tag">Kavling siap bangun di Tambun Selatan, Bekasi.</p>
      <p className="footer__addr">{ADDRESS.full} · © {new Date().getFullYear()} {SITE_NAME}</p>
    </footer>
  );
}
