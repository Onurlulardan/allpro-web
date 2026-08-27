import Link from "next/link";
import { MediaImage } from "@/components/site/media-image";
import { ContactCta } from "@/components/site/contact-cta";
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
        <div className="relative min-h-[78vh] md:min-h-[86vh]">
          <MediaImage
            id={hero?.imageId}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080c11] via-[#080c11]/80 to-[#080c11]/25" />
          <div className="relative flex min-h-[78vh] flex-col justify-end px-5 pb-12 pt-24 md:min-h-[86vh] md:px-10 md:pb-16">
            <p className="text-sm font-medium text-gold">{unitLabel(unit)}</p>
            <h1 className="mt-4 max-w-4xl text-4xl leading-[1.05] font-semibold tracking-tight md:text-6xl lg:text-7xl">
              {hero?.subtitle}
            </h1>
            <p className="mt-5 max-w-xl text-base text-white/70 md:text-lg">
              {hero?.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={unitHref(unit, "/hizmetler")}
                className="inline-flex h-11 items-center bg-gold px-5 text-sm font-semibold text-navy"
              >
                Hizmetler
              </Link>
              <Link
                href={unitHref(unit, "/iletisim")}
                className="inline-flex h-11 items-center border border-white/20 px-5 text-sm text-white hover:border-gold hover:text-gold"
              >
                İletişim
              </Link>
            </div>
          </div>
        </div>
        <dl className="grid grid-cols-2 border-t border-white/10 bg-[#080c11] md:grid-cols-4">
          {[
            { value: hero?.years, label: "Faaliyet yılı", suffix: "+" },
            { value: hero?.projectCount, label: "Tamamlanan iş", suffix: "+" },
            { value: hero?.staffCount, label: "Saha kadrosu", suffix: "" },
            { value: hero?.satisfaction, label: "Memnuniyet", suffix: "%" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="border-white/10 px-5 py-5 md:border-r md:last:border-r-0"
            >
              <dt className="text-xs text-white/45">{stat.label}</dt>
              <dd className="mt-1 text-3xl text-gold">
                {stat.value}
                {stat.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="grid border-b border-white/10 lg:grid-cols-12">
        <div className="relative min-h-[420px] lg:col-span-7">
          <MediaImage
            id={about?.imageId ?? services[0]?.imageId}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="border-white/10 px-5 py-12 lg:col-span-5 lg:border-l lg:px-10 lg:py-16">
          <p className="text-sm text-gold">Hakkımızda</p>
          <h2 className="mt-3 text-3xl leading-tight font-semibold md:text-4xl">
            {about?.title}
          </h2>
          <p className="mt-6 whitespace-pre-line text-sm leading-relaxed text-white/60">
            {about?.description}
          </p>
          <ul className="mt-8 space-y-2 border-t border-white/10 pt-6">
            {highlights.map((item) => (
              <li key={item.id} className="flex gap-3 text-sm text-white/80">
                <span className="text-gold">/</span>
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-white/10">
        <div className="flex items-end justify-between px-5 py-10 md:px-10">
          <div>
            <p className="text-sm text-gold">Hizmetler</p>
            <h2 className="mt-2 text-3xl font-semibold md:text-5xl">Ne teslim ediyoruz</h2>
          </div>
          <Link
            href={unitHref(unit, "/hizmetler")}
            className="hidden text-sm text-white/50 hover:text-gold md:inline"
          >
            Tüm hizmetler
          </Link>
        </div>
        <div className="grid lg:grid-cols-12">
          <article className="relative min-h-[360px] lg:col-span-7">
            <MediaImage
              id={featured?.imageId}
              alt={featured?.title ?? ""}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[#0b1016]/40" />
            <div className="absolute bottom-0 p-6 md:p-10">
              <h3 className="text-2xl font-semibold md:text-4xl">{featured?.title}</h3>
              <p className="mt-3 max-w-md text-sm text-white/70">{featured?.description}</p>
            </div>
          </article>
          <div className="lg:col-span-5">
            {rest.map((service) => (
              <Link
                key={service.id}
                href={unitHref(unit, "/hizmetler")}
                className="block border-t border-white/10 px-5 py-6 transition-colors hover:bg-white/5 md:px-8 lg:border-t-0 lg:border-l lg:border-b"
              >
                <h3 className="text-xl font-semibold">{service.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-white/50">
                  {service.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10">
        <div className="px-5 py-10 md:px-10">
          <p className="text-sm text-gold">Projeler</p>
          <h2 className="mt-2 text-3xl font-semibold md:text-5xl">Seçilmiş işler</h2>
        </div>
        {projects.length === 0 ? (
          <p className="px-5 pb-16 text-white/45 md:px-10">
            Bu birimde henüz yayınlanmış proje yok.
          </p>
        ) : (
          <div>
            {projects.slice(0, 3).map((project, index) => (
              <article
                key={project.id}
                className="grid border-t border-white/10 lg:grid-cols-12"
              >
                <div
                  className={`relative min-h-[280px] lg:col-span-6 ${index % 2 === 1 ? "lg:order-2" : ""}`}
                >
                  <MediaImage
                    id={project.imageId}
                    alt={project.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center px-5 py-10 lg:col-span-6 md:px-12">
                  <p className="text-sm text-gold">{project.year}</p>
                  <h3 className="mt-3 text-2xl font-semibold md:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/55">
                    {project.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {references.length > 0 ? (
        <section className="border-b border-white/10 px-5 py-14 md:px-10">
          <p className="text-sm text-gold">Referanslar</p>
          <h2 className="mt-2 mb-10 text-3xl font-semibold">Tesis ve markalar</h2>
          <div className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {references.slice(0, 18).map((item) => (
              <div
                key={item.id}
                className="flex h-24 items-center justify-center bg-[#0b1016] px-4"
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
        </section>
      ) : null}

      <ContactCta unit={unit} />
    </>
  );
}
