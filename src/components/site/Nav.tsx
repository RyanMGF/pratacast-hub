import { Link } from "@tanstack/react-router";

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
          className="flex items-center gap-3 border-r-[3px] border-ink px-6 py-5 md:px-8"
        >
          <div className="flex h-7 w-7 items-center justify-center bg-ink">
            <div className="h-3 w-3 bg-swiss-red" />
          </div>
          <span className="text-lg font-black tracking-tighter">PRATACAST</span>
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
          href="#assistir"
          className="flex items-center gap-3 border-l-[3px] border-ink bg-ink px-6 py-5 text-xs font-bold uppercase tracking-widest text-paper transition-colors duration-150 hover:bg-swiss-red md:px-8"
        >
          <span className="flex gap-[2px]">
            <span className="eq-bar h-3 w-[2px] bg-paper" style={{ animationDelay: "0s" }} />
            <span className="eq-bar h-3 w-[2px] bg-paper" style={{ animationDelay: "0.15s" }} />
            <span className="eq-bar h-3 w-[2px] bg-paper" style={{ animationDelay: "0.3s" }} />
          </span>
          Ao vivo · EP 047
        </a>
      </div>
    </header>
  );
}
