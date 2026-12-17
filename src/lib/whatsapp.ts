import { type Lot, lotLabel } from "../data/siteplan";
import { SITE_URL, SITEPLAN_PATH } from "../data/site";

export function waUrl(number: string, text: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export const GREETING = "Halo, saya tertarik dengan Jatimulya Regency. Mohon info lebih lanjut.";

/** Normalise 08…, 8…, +62…, 62… (with spaces/dashes) to 62… digits. */
export function normalizePhone(raw: string): string {
  let d = (raw || "").replace(/\D/g, "");
  if (d.startsWith("62")) d = d.slice(2);
  else if (d.startsWith("0")) d = d.slice(1);
  return d ? "62" + d : "";
}

/** Indonesian error message, or "" when valid (mobile number, 10–13 digits in local 08… form). */
export function phoneError(raw: string): string {
  const v = (raw || "").trim();
  if (!v) return "Nomor WhatsApp wajib diisi.";
  if (/[^\d\s+\-().]/.test(v)) return "Nomor hanya boleh berisi angka, spasi, tanda + atau -.";
  const national = normalizePhone(v).slice(2);
  if (!national.startsWith("8")) return "Gunakan nomor ponsel Indonesia, contoh 0812 3456 7890.";
  const len = national.length + 1;
  if (len < 10 || len > 13) return "Nomor WhatsApp harus 10–13 digit, contoh 0812 3456 7890.";
  return "";
}

export function siteplanLink(ids: string[]): string {
  return `${SITE_URL}${SITEPLAN_PATH}${ids.length ? `?kavling=${ids.join(",")}` : ""}`;
}

export interface InquiryFields { name: string; phone: string; message?: string; }

/** WhatsApp message for the siteplan inquiry form (≈1,500 chars max). */
export function buildInquiryMessage(lots: Lot[], f: InquiryFields): string {
  const lines = ["Halo, saya tertarik dengan Jatimulya Regency.", ""];
  if (lots.length) {
    lines.push("*Kavling yang saya minati:*");
    lots.slice(0, 40).forEach((l, i) => lines.push(`${i + 1}. ${lotLabel(l)}`));
    if (lots.length > 40) lines.push(`…dan ${lots.length - 40} kavling lainnya (lihat link).`);
  } else {
    lines.push("Saya belum memilih kavling, mohon rekomendasinya.");
  }
  lines.push("", `*Nama:* ${f.name.trim()}`, `*No. WhatsApp:* ${normalizePhone(f.phone)}`);
  const msg = (f.message || "").trim().slice(0, 500);
  if (msg) lines.push(`*Pesan:* ${msg}`);
  lines.push("", `Link: ${siteplanLink(lots.map((l) => l.id))}`);
  return lines.join("\n");
}
