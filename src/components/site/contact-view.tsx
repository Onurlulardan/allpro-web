import { ContactForm } from "@/components/site/contact-form";
import { PageIndex } from "@/components/site/page-index";
import type { getHomeData } from "@/db/queries";
import { type Unit } from "@/lib/units";

type HomeData = Awaited<ReturnType<typeof getHomeData>>;

export function ContactView({ unit, data }: { unit: Unit; data: HomeData }) {
  const contact = data.contact;

  return (
    <>
      <section className="px-5 pt-16 pb-4 md:px-10 md:pt-24">
        <PageIndex kicker="İletişim" title="Konuşalım." unit={unit} />
      </section>
      <section className="grid border-t border-white/10 lg:grid-cols-12">
        <div className="border-white/10 px-5 py-12 lg:col-span-7 lg:border-r lg:px-10">
          <ContactForm unit={unit} />
        </div>
        <div className="px-5 py-12 lg:col-span-5 lg:px-10">
          <dl className="space-y-8 text-sm">
            <div>
              <dt className="text-[11px] tracking-[0.22em] text-gold uppercase">Adres</dt>
              <dd className="mt-2 text-white/70">{contact?.address}</dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.22em] text-gold uppercase">Telefon</dt>
              <dd className="mt-2 text-white/70">
                {contact?.phone ? `+90 ${contact.phone}` : ""}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.22em] text-gold uppercase">E-posta</dt>
              <dd className="mt-2 text-white/70">{contact?.email}</dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.22em] text-gold uppercase">Saat</dt>
              <dd className="mt-2 text-white/70">
                Pzt–Cum 09:00–18:00
                <br />
                Cmt 09:00–13:00
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
