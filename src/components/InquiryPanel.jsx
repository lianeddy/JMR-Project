import { useId, useState } from "react";
import { X } from "@phosphor-icons/react";
import { lotLabel } from "../data/siteplan";
import { PHONES } from "../data/site";
import { buildInquiryMessage, phoneError, waUrl } from "../lib/whatsapp";
import { track } from "../lib/track";
import { WhatsAppGlyph } from "./icons";

/** Inquiry form on the siteplan page. Nothing typed here is stored. */
export default function InquiryPanel({ lots, onRemove, onClear }) {
  const uid = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [touched, setTouched] = useState({});

  const nameErr = name.trim().length < 2 ? "Nama lengkap wajib diisi." : "";
  const phoneErr = phoneError(phone);
  const valid = !nameErr && !phoneErr;
  const showErr = (k, err) => (touched[k] && err ? err : "");

  function onSubmit(e) {
    e.preventDefault();
    setTouched({ name: true, phone: true });
    if (!valid) {
      document.getElementById(nameErr ? `${uid}-name` : `${uid}-phone`)?.focus();
      return;
    }
    track("wa_click", { source: "siteplan", plotCount: lots.length });
    window.open(waUrl(PHONES[0].wa, buildInquiryMessage(lots, { name, phone, message })), "_blank", "noopener,noreferrer");
  }

  const field = (k, err) => ({
    id: `${uid}-${k}`,
    onBlur: () => setTouched((t) => ({ ...t, [k]: true })),
    "aria-invalid": showErr(k, err) ? true : undefined,
    "aria-describedby": showErr(k, err) ? `${uid}-${k}-err` : undefined,
  });

  return (
    <form className="inquiry" onSubmit={onSubmit} noValidate>
      <div className="inquiry__head">
        <h2>Kirim pertanyaan</h2>
        <span className="inquiry__count">{lots.length} kavling</span>
      </div>

      <fieldset className="inquiry__picked">
        <legend>Kavling yang Anda minati</legend>
        {lots.length ? (
          <ul className="chips">
            {lots.map((l) => (
              <li key={l.id} className="chip-sel">
                {lotLabel(l)}
                <button type="button" onClick={() => onRemove(l.id)} aria-label={`Hapus ${lotLabel(l)} dari pilihan`}>
                  <X size={12} weight="bold" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="inquiry__empty">Belum ada. Klik kavling kuning di peta, atau kirim saja dan tim kami bantu rekomendasikan.</p>
        )}
      </fieldset>

      <div className="field">
        <label htmlFor={`${uid}-name`}>Nama lengkap</label>
        <input type="text" autoComplete="name" placeholder="Budi Santoso" value={name} onChange={(e) => setName(e.target.value)} {...field("name", nameErr)} />
        {showErr("name", nameErr) && <p id={`${uid}-name-err`} className="field__err">{nameErr}</p>}
      </div>
      <div className="field">
        <label htmlFor={`${uid}-phone`}>Nomor WhatsApp</label>
        <input type="tel" inputMode="tel" autoComplete="tel" placeholder="0812 3456 7890" value={phone} onChange={(e) => setPhone(e.target.value)} {...field("phone", phoneErr)} />
        {showErr("phone", phoneErr) && <p id={`${uid}-phone-err`} className="field__err">{phoneErr}</p>}
      </div>
      <div className="field">
        <label htmlFor={`${uid}-msg`}>Pesan (opsional)</label>
        <textarea id={`${uid}-msg`} rows={3} maxLength={500} placeholder="Contoh: Bisa survei hari Sabtu?" value={message} onChange={(e) => setMessage(e.target.value)} />
      </div>

      <button type="submit" className="btn btn--solid btn--lg btn--block">
        <WhatsAppGlyph size={18} /> Kirim via WhatsApp
      </button>
      {lots.length > 0 && (
        <button type="button" className="inquiry__clear" onClick={onClear}>Hapus semua pilihan</button>
      )}
    </form>
  );
}
