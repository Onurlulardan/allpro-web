import Link from "next/link";
import { getContact } from "@/db/queries";
import { NAV_ITEMS, type Unit, unitHref } from "@/lib/units";
import { SITE_LEGAL } from "@/lib/seo";

export async function Footer({ unit }: { unit: Unit }) {
  const contact = await getContact(unit);

  return (
    <footer className="border-t border-white/10 bg-[#080c11]">
      <div className="grid gap-8 px-5 py-12 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <p className="text-[11px] tracking-[0.28em] text-gold uppercase">
            ALLPRO Enerji San. Tic. A.Ş.
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/50">
            Enerji altyapısı ve üretim hattı otomasyonu. İki sistem, tek mühendislik
            evi.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="text-xs text-white/35">Sayfalar</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href={unitHref(unit, "/")} className="text-white/70 hover:text-gold">
                Ana Sayfa
              </Link>
            </li>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={unitHref(unit, item.href)} className="text-white/70 hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={unitHref(unit, "/iletisim")} className="text-white/70 hover:text-gold">
                İletişim
              </Link>
            </li>
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="text-xs text-white/35">Adres</p>
          <address className="mt-4 space-y-1 text-sm not-italic text-white/70">
            <p>{contact?.address}</p>
            {contact?.phone ? <p>+90 {contact.phone}</p> : null}
            <p>{contact?.email}</p>
          </address>
        </div>
      </div>
      <div className="flex justify-between border-t border-white/10 px-5 py-4 text-[11px] tracking-wide text-white/30 md:px-10">
        <span>© {new Date().getFullYear()} {SITE_LEGAL}</span>
        <span>İstanbul</span>
      </div>
    </footer>
  );
}
