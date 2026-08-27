import Link from "next/link";
import { type Unit, unitHref } from "@/lib/units";

export function ContactCta({ unit }: { unit: Unit }) {
  return (
    <section className="border-y border-white/10">
      <div className="grid md:grid-cols-12">
        <div className="border-white/10 px-5 py-12 md:col-span-8 md:border-r md:px-10 md:py-16">
          <p className="text-sm text-gold">İletişim</p>
          <h2 className="mt-3 max-w-xl text-4xl leading-tight font-semibold md:text-5xl">
            Sahaya inmeden önce
            <span className="block text-white/40">konuşalım.</span>
          </h2>
        </div>
        <Link
          href={unitHref(unit, "/iletisim")}
          className="flex items-end justify-between bg-gold px-5 py-12 text-navy md:col-span-4 md:px-8 md:py-16"
        >
          <span className="text-sm font-semibold">Teklif iste</span>
          <span className="text-2xl">→</span>
        </Link>
      </div>
    </section>
  );
}
