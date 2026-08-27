import { BtnLink, Kicker, SitePad } from "@/components/site/primitives";
import { type Unit, unitHref } from "@/lib/units";

export function ContactCta({ unit }: { unit: Unit }) {
  return (
    <section className="border-t border-white/[0.08]">
      <SitePad className="flex flex-col gap-8 py-16 md:flex-row md:items-end md:justify-between md:py-24">
        <div>
          <Kicker>İletişim</Kicker>
          <h2 className="mt-4 max-w-xl text-4xl leading-[1.1] font-semibold tracking-tight md:text-5xl">
            Sahaya inmeden önce konuşalım.
          </h2>
        </div>
        <BtnLink href={unitHref(unit, "/iletisim")}>Teklif iste</BtnLink>
      </SitePad>
    </section>
  );
}
