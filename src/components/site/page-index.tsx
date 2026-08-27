import { type Unit, unitLabel } from "@/lib/units";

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
    <div className="mb-10 border-b border-white/10 pb-8">
      <p className="text-sm text-gold">
        {unit ? `${unitLabel(unit)} · ` : ""}
        {kicker}
      </p>
      <h1 className="mt-3 max-w-3xl text-4xl leading-tight font-semibold tracking-tight md:text-6xl">
        {title}
      </h1>
    </div>
  );
}
