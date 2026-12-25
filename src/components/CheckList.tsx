import { Check, X } from "lucide-react";

export default function CheckList({ items, excluded = false }: { items: string[]; excluded?: boolean }) {
  const Icon = excluded ? X : Check;
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-snug">
          <Icon aria-hidden className={`mt-0.5 size-5 shrink-0 ${excluded ? "text-ink-soft" : "text-brand-deep"}`} />
          {item}
        </li>
      ))}
    </ul>
  );
}
