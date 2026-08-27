import { MediaImage } from "@/components/site/media-image";
import { ContactCta } from "@/components/site/contact-cta";
import { PageIndex } from "@/components/site/page-index";
import { Kicker, SitePad, StatGrid, ZoomFrame } from "@/components/site/primitives";
import type { getHomeData } from "@/db/queries";
import { type Unit } from "@/lib/units";

type HomeData = Awaited<ReturnType<typeof getHomeData>>;

export function AboutView({ unit, data }: { unit: Unit; data: HomeData }) {
  const { about, highlights, hero } = data;

  return (
    <>
      <SitePad className="pt-16 pb-2 md:pt-24">
        <PageIndex kicker="Hakkımızda" title="Mühendislik evi." unit={unit} />
      </SitePad>
      <section className="grid border-y border-white/[0.08] lg:grid-cols-12">
        <ZoomFrame className="min-h-[50vh] lg:col-span-6">
          <MediaImage
            id={about?.imageId ?? data.services[0]?.imageId}
            alt=""
            className="img-zoom absolute inset-0"
          />
        </ZoomFrame>
        <div className="px-5 py-14 lg:col-span-6 lg:px-14 lg:py-20">
          <p className="whitespace-pre-line text-[17px] leading-8 text-white/65">
            {about?.description}
          </p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <li
                key={item.id}
                className="border border-white/[0.08] px-4 py-3.5 text-sm text-white/75"
              >
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="grid md:grid-cols-2">
        <article className="border-b border-white/[0.08] px-5 py-14 md:border-r md:px-10 lg:px-16">
          <Kicker>Vizyon</Kicker>
          <p className="mt-5 text-[17px] leading-8 text-white/65">{about?.vision}</p>
        </article>
        <article className="border-b border-white/[0.08] px-5 py-14 md:px-10 lg:px-16">
          <Kicker>Misyon</Kicker>
          <p className="mt-5 text-[17px] leading-8 text-white/65">{about?.mission}</p>
        </article>
      </section>
      <StatGrid
        items={[
          { value: hero?.years, label: "Faaliyet yılı", suffix: "+" },
          { value: hero?.projectCount, label: "Tamamlanan iş", suffix: "+" },
          { value: hero?.staffCount, label: "Saha kadrosu" },
          { value: hero?.satisfaction, label: "Memnuniyet", suffix: "%" },
        ]}
      />
      <ContactCta unit={unit} />
    </>
  );
}
