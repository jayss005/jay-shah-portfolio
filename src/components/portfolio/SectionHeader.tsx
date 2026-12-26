export const SectionHeader = ({ number, title, subtitle }: { number: string; title: string; subtitle?: string }) => {
  return (
    <div className="mb-10 md:mb-12">
      <div className="font-mono text-[12px] tracking-mono text-accent">{number}</div>
      <div className="mt-2 flex flex-col justify-between gap-2 border-b border-border-subtle pb-4 md:flex-row md:items-end">
        <h2 className="font-display text-[30px] font-bold leading-tight text-text-primary md:text-[38px]">
          {title}
        </h2>
        {subtitle && <p className="font-mono text-[12px] text-text-muted">{subtitle}</p>}
      </div>
    </div>
  );
};
