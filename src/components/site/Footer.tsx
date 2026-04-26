export function Footer() {
  return (
    <footer className="border-t-[4px] border-ink bg-paper">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="border-ink p-8 md:col-span-5 md:border-r-[3px] md:p-12">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center bg-ink">
                <div className="h-4 w-4 bg-swiss-red" />
              </div>
              <span className="text-2xl font-black tracking-tighter">PRATACAST</span>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Conversas longas, sem corte, com pessoas que constroem coisas reais. Toda terça, novo episódio.
            </p>
            <div className="mt-8 text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
              © 2025 PrataCast Estúdio · Todos os direitos reservados
            </div>
          </div>

          <div className="border-ink p-8 md:col-span-3 md:border-r-[3px] md:p-12">
            <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-swiss-red">04 / Social</div>
            <ul className="mt-6 space-y-3 text-sm font-bold uppercase tracking-wide">
              {["YouTube", "Spotify", "Apple Podcasts", "Instagram", "X / Twitter"].map((s) => (
                <li key={s}>
                  <a href="#" className="group flex items-center justify-between border-b border-ink/15 py-2 hover:border-swiss-red hover:text-swiss-red">
                    <span>{s}</span>
                    <span className="transition-transform duration-150 group-hover:translate-x-1">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 md:col-span-4 md:p-12">
            <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-swiss-red">05 / Contato</div>
            <div className="mt-6 space-y-4 text-sm">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Imprensa</div>
                <a href="mailto:imprensa@pratacast.com" className="font-bold hover:text-swiss-red">imprensa@pratacast.com</a>
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Patrocínios</div>
                <a href="mailto:parcerias@pratacast.com" className="font-bold hover:text-swiss-red">parcerias@pratacast.com</a>
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Estúdio</div>
                <div className="font-bold">São Paulo · Brasil</div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t-[3px] border-ink bg-fog">
          <div className="flex flex-wrap items-center justify-between gap-4 px-8 py-4 md:px-12">
            <div className="text-[10px] font-bold uppercase tracking-[0.25em]">Made for the curious · est. 2024</div>
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em]">
              <span className="h-2 w-2 bg-swiss-red" /> Gravando agora · 47ª temporada
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
