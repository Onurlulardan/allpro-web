import { MediaImage } from "@/components/site/media-image";
import { ContactCta } from "@/components/site/contact-cta";
import { PageIndex } from "@/components/site/page-index";
import type { getHomeData } from "@/db/queries";
import { type Unit } from "@/lib/units";

type HomeData = Awaited<ReturnType<typeof getHomeData>>;

export function AboutView({ unit, data }: { unit: Unit; data: HomeData }) {
  const { about, highlights, hero } = data;

  return (
    <>
      <section className="px-5 pt-16 pb-4 md:px-10 md:pt-24">
        <PageIndex kicker="Hakkımızda" title="Mühendislik evi." unit={unit} />
      </section>
      <section className="grid border-y border-white/10 lg:grid-cols-12">
        <div className="relative min-h-[50vh] lg:col-span-6">
          <MediaImage
            id={about?.imageId ?? data.services[0]?.imageId}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="px-5 py-12 lg:col-span-6 lg:px-12 lg:py-16">
          <p className="whitespace-pre-line text-lg leading-relaxed text-white/70">
            {about?.description}
          </p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <li key={item.id} className="border border-white/10 px-4 py-3 text-sm">
                <span className="mr-2 text-gold">/</span>
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="grid md:grid-cols-2">
        <article className="border-b border-white/10 px-5 py-12 md:border-r md:px-10">
          <p className="text-[11px] tracking-[0.28em] text-gold uppercase">Vizyon</p>
          <p className="mt-5 text-lg leading-relaxed text-white/70">{about?.vision}</p>
        </article>
        <article className="border-b border-white/10 px-5 py-12 md:px-10">
          <p className="text-[11px] tracking-[0.28em] text-gold uppercase">Misyon</p>
          <p className="mt-5 text-lg leading-relaxed text-white/70">{about?.mission}</p>
        </article>
      </section>
      <dl className="grid grid-cols-2 md:grid-cols-4">
        {[
          { value: hero?.years, label: "Yıl", suffix: "+" },
          { value: hero?.projectCount, label: "İş", suffix: "+" },
          { value: hero?.staffCount, label: "Kadro", suffix: "" },
          { value: hero?.satisfaction, label: "Memnuniyet", suffix: "%" },
        ].map((stat) => (
          <div key={stat.label} className="border-b border-white/10 px-5 py-8 md:border-r md:last:border-r-0">
            <dt className="text-[10px] tracking-[0.22em] text-white/35 uppercase">{stat.label}</dt>
            <dd className="mt-2 text-4xl text-gold">
              {stat.value}
              {stat.suffix}
            </dd>
          </div>
        ))}
      </dl>
      <ContactCta unit={unit} />
    </>
  );
}
