interface TrustBarProps {
  items: string[];
}

export function TrustBar({ items }: TrustBarProps) {
  if (items.length === 0) return null;

  return (
    <section aria-label="Storybook highlights" className="bg-[#FFF7E8] px-4 py-4 sm:px-6">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-2.5 rounded-2xl bg-[#FFFDF8] px-6 py-4 shadow-sm ring-1 ring-[#232946]/8">
        {items.map((item, idx) => (
          <span
            key={`${idx}-${item}`}
            className="text-sm font-extrabold text-[#1E2A5A] whitespace-nowrap sm:text-base"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
