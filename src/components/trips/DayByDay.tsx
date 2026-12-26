import Flaps from "@/components/Flaps";
import type { Trip } from "@/data/trips";
import { useActiveStep } from "@/hooks/useActiveStep";

/** El itinerario, con un panel que gira al día que estás leyendo. */
export default function DayByDay({ itinerary }: { itinerary: Trip["itinerary"] }) {
  const { list, active } = useActiveStep<HTMLOListElement>();

  return (
    <section className="grid grid-cols-[5.25rem_1fr] gap-x-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] md:gap-x-[6vw]">
      <div aria-hidden className="sticky top-24 self-start md:top-32">
        <p className="mb-2 text-lg font-bold md:mb-4 md:text-3xl md:tracking-[-0.03em]">Día</p>
        <div className="board !rounded-2xl md:!rounded-3xl"><Flaps text={`${active + 1}`.padStart(2, "0")} length={2} /></div>
        <p className="mt-2 text-sm text-ink-soft md:mt-4 md:text-xl">de {itinerary.length}</p>
      </div>
      <div>
        <h2 className="title mb-8 md:mb-12">Día a día</h2>
        <ol ref={list}>
          {itinerary.map(([title, plan], index) => (
            <li key={title} className="pb-9 md:pb-14">
              <h3 className={`${index === active ? "" : "text-ink-faint"} text-2xl font-bold transition-colors duration-500 leading-[1.1] tracking-[-0.03em] md:text-4xl md:leading-[1.08]`}>
                <span className="sr-only">Día {index + 1}: </span>{title}
              </h3>
              <p className="mt-2 max-w-[46ch] text-lg leading-snug text-ink-soft md:mt-3 md:text-xl md:leading-snug">{plan}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
