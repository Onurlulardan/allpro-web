import { MediaImage } from "@/components/site/media-image";
import { ContactCta } from "@/components/site/contact-cta";
import { PageIndex } from "@/components/site/page-index";
import { SitePad, ZoomFrame } from "@/components/site/primitives";
import type { getHomeData } from "@/db/queries";
import { type Unit } from "@/lib/units";

type HomeData = Awaited<ReturnType<typeof getHomeData>>;

export function ProjectsView({ unit, data }: { unit: Unit; data: HomeData }) {
  return (
    <>
      <SitePad className="pt-16 pb-2 md:pt-24">
        <PageIndex kicker="Projeler" title="Yaptığımız işler." unit={unit} />
      </SitePad>
      {data.projects.length === 0 ? (
        <p className="border-t border-white/[0.08] px-5 py-20 text-white/45 md:px-16">
          Bu birimde henüz yayınlanmış proje yok.
        </p>
      ) : (
        data.projects.map((project) => (
          <article key={project.id} className="border-t border-white/[0.08]">
            <ZoomFrame className="h-[42vh] min-h-[240px]">
              <MediaImage
                id={project.imageId}
                alt={project.title}
                className="img-zoom absolute inset-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-overlay/50 to-transparent" />
              <p className="absolute top-6 left-5 text-sm text-gold md:left-16">
                {project.year}
              </p>
            </ZoomFrame>
            <div className="grid gap-6 px-5 py-12 md:grid-cols-12 md:px-10 lg:px-16">
              <h2 className="text-2xl font-semibold tracking-tight md:col-span-5 md:text-4xl">
                {project.title}
              </h2>
              <p className="whitespace-pre-line text-[15px] leading-7 text-white/52 md:col-span-7">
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
