import Link from "next/link";
import { BrandLogo } from "@/components/site/brand-logo";
import { getContact } from "@/db/queries";
import { NAV_ITEMS, type Unit, unitHref } from "@/lib/units";
import { SITE_LEGAL } from "@/lib/seo";

export async function Footer({ unit }: { unit: Unit }) {
  const contact = await getContact(unit);
  const tel = contact?.phone
    ? `tel:+90${contact.phone.replace(/\D/g, "")}`
    : null;

  return (
    <footer className="border-t border-white/[0.08] bg-surface-overlay">
      <div className="grid gap-12 px-5 py-16 md:grid-cols-12 md:px-10 lg:px-16">
        <div className="md:col-span-5">
          <BrandLogo className="h-11 md:h-12" />
          <p className="mt-6 max-w-sm text-[15px] leading-7 text-white/45">
            Enerji altyapısı ve üretim hattı otomasyonu. İki sistem, tek mühendislik
            evi.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="text-[11px] tracking-[0.18em] text-white/35 uppercase">
            Sayfalar
          </p>
          <ul className="mt-5 space-y-2.5 text-sm">
            <li>
              <Link
                href={unitHref(unit, "/")}
                className="text-white/65 transition-colors hover:text-gold"
              >
                Ana Sayfa
              </Link>
            </li>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={unitHref(unit, item.href)}
                  className="text-white/65 transition-colors hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={unitHref(unit, "/iletisim")}
                className="text-white/65 transition-colors hover:text-gold"
              >
                İletişim
              </Link>
            </li>
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="text-[11px] tracking-[0.18em] text-white/35 uppercase">
            Ofis
          </p>
          <address className="mt-5 space-y-2 text-sm leading-relaxed not-italic text-white/65">
            <p>{contact?.address}</p>
            {tel && contact?.phone ? (
              <p>
                <a href={tel} className="transition-colors hover:text-gold">
                  +90 {contact.phone}
                </a>
              </p>
            ) : null}
            {contact?.email ? (
              <p>
                <a
                  href={`mailto:${contact.email}`}
                  className="transition-colors hover:text-gold"
                >
                  {contact.email}
                </a>
              </p>
            ) : null}
          </address>
        </div>
      </div>
      <div className="flex justify-between border-t border-white/[0.08] px-5 py-5 text-xs text-white/28 md:px-10 lg:px-16">
        <span>
          © {new Date().getFullYear()} {SITE_LEGAL}
        </span>
        <span>İstanbul</span>
      </div>
    </footer>
  );
}
