import Icon from "@/components/Icon";

export default function CheckList({ items, excluded = false }: { items: string[]; excluded?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-snug">
          <Icon name={excluded ? "cross" : "check"} className={`mt-0.5 size-5 shrink-0 ${excluded ? "text-ink-soft" : "text-brand-deep"}`} />
          {item}
        </li>
      ))}
    </ul>
  );
}
