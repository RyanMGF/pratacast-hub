import logo from "../../assets/logo-transparente.png";

export function Footer() {
  return (
    <footer className="border-t-[4px] border-ink bg-paper">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="border-ink p-6 sm:p-8 md:col-span-5 md:border-r-[3px] md:p-12">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex items-center justify-center rounded-full bg-ink p-0.5 sm:p-1">
                <img src={logo} alt="Logo do PrataCast" className="h-8 w-auto object-contain sm:h-10" />
              </div>
              <span className="text-xl font-black tracking-tighter sm:text-2xl">PRATACAST</span>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-muted-foreground sm:mt-6 sm:text-sm">
              Conversas longas, sem corte, com pessoas que constroem coisas reais. Toda terça, novo episódio.
            </p>
            <div className="mt-6 text-[9px] font-bold uppercase tracking-[0.25em] text-muted-foreground sm:mt-8 sm:text-[10px]">
              © 2026 PrataCast Estúdio · Todos os direitos reservados
            </div>
          </div>

          <div className="border-t-[3px] border-ink p-6 sm:p-8 md:border-t-0 md:col-span-3 md:border-r-[3px] md:border-l-[3px] md:p-12">
            <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-swiss-red">04 / Social</div>
            <ul className="mt-4 space-y-2 text-xs font-bold uppercase tracking-wide sm:mt-6 sm:space-y-3 sm:text-sm">
              <li>
                <a href="https://www.youtube.com/@PrataCast" target="_blank" className="group flex items-center justify-between border-b border-ink/15 py-2 hover:border-swiss-red hover:text-swiss-red">
                  <span>YouTube</span>
                  <span className="transition-transform duration-150 group-hover:translate-x-1">→</span>
                </a>
              </li>
              <li>
                <a href="https://open.spotify.com/show/7KA060NjrEGEwxarhMFRzc?si=UCuU-TKTQnqPSAQZgv2owg" target="_blank" className="group flex items-center justify-between border-b border-ink/15 py-2 hover:border-swiss-red hover:text-swiss-red">
                  <span>Spotify</span>
                  <span className="transition-transform duration-150 group-hover:translate-x-1">→</span>
                </a>
              </li>
              <li>
                <a href="#" className="group flex items-center justify-between border-b border-ink/15 py-2 hover:border-swiss-red hover:text-swiss-red">
                  <span>Apple Podcasts</span>
                  <span className="transition-transform duration-150 group-hover:translate-x-1">→</span>
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/pratacast26/" target="_blank" className="group flex items-center justify-between border-b border-ink/15 py-2 hover:border-swiss-red hover:text-swiss-red">
                  <span>Instagram</span>
                  <span className="transition-transform duration-150 group-hover:translate-x-1">→</span>
                </a>
              </li>
              <li>
                <a href="#" className="group flex items-center justify-between border-b border-ink/15 py-2 hover:border-swiss-red hover:text-swiss-red">
                  <span>X / Twitter</span>
                  <span className="transition-transform duration-150 group-hover:translate-x-1">→</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="border-t-[3px] border-ink p-6 sm:p-8 md:border-t-0 md:col-span-4 md:border-l-[3px] md:p-12">
            <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-swiss-red">05 / Contato</div>
            <div className="mt-4 space-y-3 text-xs sm:mt-6 sm:space-y-4 sm:text-sm">
              <div>
                <div className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground sm:text-[10px]">Imprensa</div>
                <a href="mailto:imprensa@pratacast.com" className="font-bold hover:text-swiss-red">imprensa@pratacast.com</a>
              </div>
              <div>
                <div className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground sm:text-[10px]">Patrocínios</div>
                <a href="mailto:parcerias@pratacast.com" className="font-bold hover:text-swiss-red">parcerias@pratacast.com</a>
              </div>
              <div>
                <div className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground sm:text-[10px]">Estúdio</div>
                <div className="font-bold">Campina Grande · Brasil</div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t-[3px] border-ink bg-fog">
          <div className="flex flex-col items-center justify-between gap-2 px-6 py-3 text-center sm:flex-row sm:gap-4 sm:px-8 sm:py-4 md:px-12">
            <div className="text-[9px] font-bold uppercase tracking-[0.25em] sm:text-[10px]">Made for the curious · est. 2026</div>
            <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.25em] sm:text-[10px]">
              <span className="h-2 w-2 bg-swiss-red" /> Gravando agora · 01ª temporada
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
