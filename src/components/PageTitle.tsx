export default function PageTitle({ title, children }: { title: string; children: string }) {
  return (
    <div className="max-w-[60ch]">
      <h1 className="text-balance text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] md:text-6xl">{title}</h1>
      <p className="mt-5 text-lg leading-relaxed text-ink-soft md:text-xl">{children}</p>
    </div>
  );
}
