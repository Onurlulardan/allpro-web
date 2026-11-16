import Link from "next/link";
import { MediaImage } from "@/components/site/media-image";
import { ContactCta } from "@/components/site/contact-cta";
import {
  BtnLink,
  Kicker,
  SitePad,
  StatGrid,
  ZoomFrame,
} from "@/components/site/primitives";
import { type Unit, unitHref, unitLabel } from "@/lib/units";
import type { getHomeData } from "@/db/queries";

type HomeData = Awaited<ReturnType<typeof getHomeData>>;

export function HomeView({ unit, data }: { unit: Unit; data: HomeData }) {
  const { hero, about, highlights, services, projects, references } = data;
  const featured = services[0];
  const rest = services.slice(1, 5);

  return (
    <>
      <section className="relative">
        <div className="relative min-h-[82vh] md:min-h-[88vh]">
          <MediaImage
            id={hero?.imageId}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-overlay via-surface-overlay/78 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-overlay via-transparent to-surface-overlay/30" />
          <SitePad className="relative flex min-h-[82vh] flex-col justify-end pb-14 pt-28 md:min-h-[88vh] md:pb-20">
            <Kicker>{unitLabel(unit)}</Kicker>
            <h1 className="mt-5 max-w-[18ch] text-[2.5rem] leading-[1.05] font-semibold tracking-[-0.03em] md:text-6xl lg:text-[4.75rem]">
              {hero?.subtitle}
            </h1>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/65">
              {hero?.description}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <BtnLink href={unitHref(unit, "/hizmetler")}>Hizmetler</BtnLink>
              <BtnLink href={unitHref(unit, "/iletisim")} variant="line">
                Teklif iste
              </BtnLink>
            </div>
          </SitePad>
        </div>
        <StatGrid
          items={[
            { value: hero?.years, label: "Faaliyet yılı", suffix: "+" },
            { value: hero?.projectCount, label: "Tamamlanan iş", suffix: "+" },
            { value: hero?.staffCount, label: "Saha kadrosu" },
            { value: hero?.satisfaction, label: "Memnuniyet", suffix: "%" },
          ]}
        />
      </section>

      <section className="grid border-b border-white/[0.08] lg:grid-cols-12">
        <ZoomFrame className="min-h-[420px] lg:col-span-7 lg:min-h-[560px]">
          <MediaImage
            id={about?.imageId ?? services[0]?.imageId}
            alt=""
            className="img-zoom absolute inset-0"
          />
        </ZoomFrame>
        <div className="flex flex-col justify-center border-white/[0.08] px-5 py-14 lg:col-span-5 lg:border-l lg:px-14 lg:py-20">
          <Kicker>Hakkımızda</Kicker>
          <h2 className="mt-4 text-3xl leading-tight font-semibold tracking-tight md:text-4xl">
            {about?.title}
          </h2>
          <p className="mt-6 whitespace-pre-line text-[15px] leading-7 text-white/58">
            {about?.description}
          </p>
          <ul className="mt-8 space-y-3 border-t border-white/[0.08] pt-7">
            {highlights.map((item) => (
              <li key={item.id} className="flex gap-3 text-[15px] text-white/78">
                <span className="mt-2 h-px w-4 shrink-0 bg-gold" />
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-white/[0.08]">
        <SitePad className="flex items-end justify-between py-12 md:py-16">
          <div>
            <Kicker>Hizmetler</Kicker>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
              Ne teslim ediyoruz
            </h2>
          </div>
          <Link
            href={unitHref(unit, "/hizmetler")}
            className="hidden text-[13px] text-white/45 transition-colors hover:text-gold md:inline"
          >
            Tüm hizmetler →
          </Link>
        </SitePad>
        <div className="grid lg:grid-cols-12">
          <ZoomFrame className="min-h-[380px] lg:col-span-7">
            <MediaImage
              id={featured?.imageId}
              alt={featured?.title ?? ""}
              className="img-zoom absolute inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-overlay via-surface-overlay/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
              <h3 className="text-2xl font-semibold tracking-tight md:text-4xl">
                {featured?.title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/65">
                {featured?.description}
              </p>
            </div>
          </ZoomFrame>
          <div className="lg:col-span-5">
            {rest.map((service) => (
              <Link
                key={service.id}
                href={unitHref(unit, "/hizmetler")}
                className="group flex items-start justify-between gap-6 border-t border-white/[0.08] px-5 py-7 transition-colors duration-200 hover:bg-white/[0.03] md:px-10 lg:border-t-0 lg:border-l lg:border-b"
              >
                <div>
                  <h3 className="text-lg font-semibold tracking-tight transition-colors group-hover:text-gold">
                    {service.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/45">
                    {service.description}
                  </p>
                </div>
                <span className="mt-1 text-white/25 transition-colors group-hover:text-gold">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/[0.08]">
        <SitePad className="py-12 md:py-16">
          <Kicker>Projeler</Kicker>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
            Seçilmiş işler
          </h2>
        </SitePad>
        {projects.length === 0 ? (
          <SitePad className="pb-16">
            <p className="text-white/45">Bu birimde henüz yayınlanmış proje yok.</p>
          </SitePad>
        ) : (
          <div>
            {projects.slice(0, 3).map((project, index) => (
              <article
                key={project.id}
                className="grid border-t border-white/[0.08] lg:grid-cols-12"
              >
                <ZoomFrame
                  className={`min-h-[300px] lg:col-span-6 lg:min-h-[380px] ${index % 2 === 1 ? "lg:order-2" : ""}`}
                >
                  <MediaImage
                    id={project.imageId}
                    alt={project.title}
                    className="img-zoom absolute inset-0"
                  />
                </ZoomFrame>
                <div className="flex flex-col justify-center px-5 py-12 lg:col-span-6 md:px-14">
                  <p className="text-[13px] text-gold">{project.year}</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-[15px] leading-7 text-white/52">
                    {project.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {references.length > 0 ? (
        <section className="border-b border-white/[0.08]">
          <SitePad className="py-14 md:py-20">
            <Kicker>Referanslar</Kicker>
            <h2 className="mt-4 mb-10 text-3xl font-semibold tracking-tight">
              Tesis ve markalar
            </h2>
            <div className="grid grid-cols-2 gap-px bg-white/[0.08] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {references.slice(0, 18).map((item) => (
                <div
                  key={item.id}
                  className="flex h-28 items-center justify-center bg-background px-5 transition-colors hover:bg-surface-hover"
                  title={item.title}
                >
                  <MediaImage
                    id={item.logoId}
                    alt={item.title}
                    className="logo-mute h-10 w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </SitePad>
        </section>
      ) : null}

      <ContactCta unit={unit} />
    </>
  );
}
