export function Marquee({ items }: { items: string[] }) {
  const loop = [...items, ...items];
  return (
    <div className="overflow-hidden border-y-[3px] border-ink bg-ink py-4 text-paper">
      <div className="flex w-max animate-marquee gap-12">
        {loop.map((t, i) => (
          <span key={i} className="flex items-center gap-12 text-sm font-black uppercase tracking-widest">
            {t}
            <span className="inline-block h-2 w-2 bg-swiss-red" />
          </span>
        ))}
      </div>
    </div>
  );
}
