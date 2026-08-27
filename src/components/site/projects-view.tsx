import { MediaImage } from "@/components/site/media-image";
import { ContactCta } from "@/components/site/contact-cta";
import { PageIndex } from "@/components/site/page-index";
import type { getHomeData } from "@/db/queries";
import { type Unit } from "@/lib/units";

type HomeData = Awaited<ReturnType<typeof getHomeData>>;

export function ProjectsView({ unit, data }: { unit: Unit; data: HomeData }) {
  return (
    <>
      <section className="px-5 pt-16 pb-4 md:px-10 md:pt-24">
        <PageIndex kicker="Projeler" title="Yaptığımız işler." unit={unit} />
      </section>
      {data.projects.length === 0 ? (
        <p className="border-t border-white/10 px-5 py-20 text-white/45 md:px-10">
          Bu hatta henüz yayınlanmış proje yok.
        </p>
      ) : (
        data.projects.map((project) => (
          <article key={project.id} className="border-t border-white/10">
            <div className="relative h-[42vh] min-h-[240px]">
              <MediaImage
                id={project.imageId}
                alt={project.title}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-[#0b1016]/25" />
              <p className="absolute top-5 left-5 text-sm text-gold md:left-10">
                {project.year}
              </p>
            </div>
            <div className="grid gap-6 px-5 py-10 md:grid-cols-12 md:px-10">
              <h2 className="text-2xl font-semibold md:col-span-5 md:text-4xl">
                {project.title}
              </h2>
              <p className="whitespace-pre-line text-sm leading-relaxed text-white/55 md:col-span-7">
                {project.description}
              </p>
            </div>
          </article>
        ))
      )}
      <ContactCta unit={unit} />
    </>
  );
}
