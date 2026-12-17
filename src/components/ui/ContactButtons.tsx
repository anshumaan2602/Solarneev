import { site } from "@/config/site";
import { fmt } from "@/lib/format";
import { whatsAppHref } from "@/lib/whatsapp";
import { useLang } from "../providers/LangProvider";
import s from "./ContactButtons.module.css";
import { PhoneIcon, WhatsAppIcon } from "./icons";

/** Call and WhatsApp buttons that stay in the bottom-right corner while the page scrolls, on every screen size. */
export function ContactButtons() {
  const { c } = useLang();
  const q = c.quick;
  const phone = site.phones[0];
  const wa = site.whatsapp;
  return (
    <div className={s.buttons}>
      <a href={`tel:${phone.tel}`} aria-label={fmt(q.call, { phone: phone.display })} className={`${s.button} ${s.call}`}>
        <PhoneIcon size={24} stroke="currentColor" />
      </a>
      <a
        href={whatsAppHref(wa.tel, q.message)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={fmt(q.whatsapp, { phone: wa.display })}
        className={`${s.button} ${s.whatsapp}`}
      >
        <WhatsAppIcon size={30} />
      </a>
    </div>
  );
}
