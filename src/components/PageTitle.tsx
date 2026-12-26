export default function PageTitle({ title, children }: { title: string; children: string }) {
  return (
    <div className="grid gap-x-16 gap-y-5 lg:grid-cols-[1.5fr_1fr] lg:items-end">
      <h1 className="max-w-[16ch] text-balance text-[clamp(2.5rem,7vw,6rem)] font-bold leading-[0.98] tracking-[-0.045em]">{title}</h1>
      <p className="max-w-[44ch] text-lg leading-snug text-ink-soft md:text-xl md:leading-snug">{children}</p>
    </div>
  );
}
