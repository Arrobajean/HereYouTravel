import Icon from "@/components/Icon";

export default function FaqList({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <div className="space-y-2.5">
      {faqs.map(({ question, answer }) => (
        <details key={question} className="group rounded-[1.75rem] bg-white">
          <summary className="flex min-h-[4.5rem] cursor-pointer list-none items-center justify-between gap-5 rounded-[1.75rem] py-3 pl-6 pr-3 text-lg font-bold leading-snug [&::-webkit-details-marker]:hidden sm:pl-8 sm:text-xl">
            {question}
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cabin transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-open:rotate-45">
              <Icon name="plus" />
            </span>
          </summary>
          <p className="max-w-[62ch] px-6 pb-7 text-lg leading-relaxed text-ink-soft sm:px-8">{answer}</p>
        </details>
      ))}
    </div>
  );
}
