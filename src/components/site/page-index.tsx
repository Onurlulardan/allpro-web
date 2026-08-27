import { type Unit, unitLabel } from "@/lib/units";
import { Kicker } from "@/components/site/primitives";

export function PageIndex({
  kicker,
  title,
  unit,
}: {
  kicker: string;
  title: string;
  unit?: Unit;
}) {
  return (
    <div className="mb-4 max-w-3xl border-b border-white/[0.08] pb-10">
      <Kicker>
        {unit ? `${unitLabel(unit)} · ${kicker}` : kicker}
      </Kicker>
      <h1 className="mt-5 text-4xl leading-[1.08] font-semibold tracking-[-0.03em] md:text-6xl">
        {title}
      </h1>
    </div>
  );
}
