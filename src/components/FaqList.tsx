import { Plus } from "lucide-react";

export default function FaqList({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <div className="border-t border-line">
      {faqs.map(({ question, answer }) => (
        <details key={question} className="group border-b border-line">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 font-heading text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {question}
            <Plus aria-hidden className="size-5 shrink-0 text-brand-deep transition-transform group-open:rotate-45" />
          </summary>
          <p className="max-w-[65ch] pb-6 pr-10 leading-relaxed text-ink-soft">{answer}</p>
        </details>
      ))}
    </div>
  );
}
