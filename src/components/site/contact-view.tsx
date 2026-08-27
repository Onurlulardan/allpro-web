import { ContactForm } from "@/components/site/contact-form";
import { PageIndex } from "@/components/site/page-index";
import { Kicker, SitePad } from "@/components/site/primitives";
import type { getHomeData } from "@/db/queries";
import { type Unit } from "@/lib/units";

type HomeData = Awaited<ReturnType<typeof getHomeData>>;

export function ContactView({ unit, data }: { unit: Unit; data: HomeData }) {
  const contact = data.contact;
  const tel = contact?.phone
    ? `tel:+90${contact.phone.replace(/\D/g, "")}`
    : null;

  return (
    <>
      <SitePad className="pt-16 pb-2 md:pt-24">
        <PageIndex kicker="İletişim" title="Konuşalım." unit={unit} />
      </SitePad>
      <section className="grid border-t border-white/[0.08] lg:grid-cols-12">
        <div className="border-white/[0.08] px-5 py-12 lg:col-span-7 lg:border-r lg:px-16 lg:py-16">
          <ContactForm unit={unit} />
        </div>
        <div className="px-5 py-12 lg:col-span-5 lg:px-12 lg:py-16">
        <div className="space-y-9">
            <div>
              <Kicker>Adres</Kicker>
              <p className="mt-3 text-[15px] leading-7 text-white/65">{contact?.address}</p>
            </div>
            <div>
              <Kicker>Telefon</Kicker>
              <p className="mt-3 text-[15px] text-white/65">
                {tel && contact?.phone ? (
                  <a href={tel} className="transition-colors hover:text-gold">
                    +90 {contact.phone}
                  </a>
                ) : null}
              </p>
            </div>
            <div>
              <Kicker>E-posta</Kicker>
              <p className="mt-3 text-[15px] text-white/65">
                {contact?.email ? (
                  <a
                    href={`mailto:${contact.email}`}
                    className="transition-colors hover:text-gold"
                  >
                    {contact.email}
                  </a>
                ) : null}
              </p>
            </div>
            <div>
              <Kicker>Saat</Kicker>
              <p className="mt-3 text-[15px] leading-7 text-white/65">
                Pzt–Cum 09:00–18:00
                <br />
                Cmt 09:00–13:00
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
