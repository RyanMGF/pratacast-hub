import { Link } from "@tanstack/react-router";
import logo from "../../assets/logo-transparente.png";




export function Nav() {
  const items = [
    { label: "Episódio", href: "#destaque" },
    { label: "Sobre", href: "#sobre" },
    { label: "Episódios", href: "#episodios" },
    { label: "Convidado", href: "#convidado" },
    { label: "Seguir", href: "#seguir" },
  ];
  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-ink bg-paper">
      <div className="mx-auto flex max-w-[1600px] items-stretch justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 border-r-[3px] border-ink px-3 py-5 sm:gap-3 sm:px-6 md:px-8"
        >
          <div className="flex items-center justify-center rounded-full bg-ink p-0.5">
            <img src={logo} alt="Logo do PrataCast" className="h-8 w-auto object-contain sm:h-10 md:h-12" />
          </div>
          <span className="text-sm font-black tracking-tighter sm:text-base md:text-lg">PRATACAST</span>
        </Link>

        <nav className="hidden items-stretch lg:flex">
          {items.map((it) => (
            <a
              key={it.label}
              href={it.href}
              className="group relative flex items-center overflow-hidden border-l border-ink/10 px-6 text-xs font-bold uppercase tracking-widest"
            >
              <span className="block transition-transform duration-200 ease-out group-hover:-translate-y-6">
                {it.label}
              </span>
              <span className="absolute left-6 right-6 translate-y-6 text-swiss-red transition-transform duration-200 ease-out group-hover:translate-y-0">
                {it.label}
              </span>
            </a>
          ))}
        </nav>

        <a
          href="https://www.youtube.com/watch?v=cNALEXv9occ"
          target="_blank"
          className="flex items-center gap-1.5 border-l-[3px] border-ink bg-ink px-3 py-5 text-[10px] font-bold uppercase tracking-widest text-paper transition-colors duration-150 hover:bg-swiss-red sm:gap-2 sm:px-6 md:px-8"
        >
          <span className="flex gap-[2px]">
            <span className="eq-bar h-3 w-[2px] bg-paper" style={{ animationDelay: "0s" }} />
            <span className="eq-bar h-3 w-[2px] bg-paper" style={{ animationDelay: "0.15s" }} />
            <span className="eq-bar h-3 w-[2px] bg-paper" style={{ animationDelay: "0.3s" }} />
          </span>
          <span className="hidden sm:inline">Ao vivo · EP 01</span>
          <span className="sm:hidden">EP 01</span>
        </a>
      </div>
    </header>
  );
}
