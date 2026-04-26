import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Marquee } from "@/components/site/Marquee";
import { Footer } from "@/components/site/Footer";
import {
  Play,
  Headphones,
  ArrowUpRight,
  Quote,
  Plus,
  Mic,
  Users,
  Lightbulb,
  Youtube,
} from "lucide-react";
import guestCurrent from "@/assets/guest-current.jpg";
import ep1 from "@/assets/ep-recent-1.jpg";
import ep2 from "@/assets/ep-recent-2.jpg";
import ep3 from "@/assets/ep-recent-3.jpg";
import ep4 from "@/assets/ep-recent-4.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PrataCast — Conversas que valem prata. Episódio 047 com Rafael Prata" },
      {
        name: "description",
        content:
          "PrataCast é o podcast de conversas longas sobre construção, criatividade e estratégia. Assista o episódio mais recente com Rafael Prata sobre construir negócios duradouros.",
      },
      { property: "og:title", content: "PrataCast — EP 047 · Rafael Prata" },
      {
        property: "og:description",
        content: "Conversas longas, sem corte, com pessoas que constroem coisas reais.",
      },
    ],
  }),
  component: Index,
});

const recentEpisodes = [
  {
    n: "046",
    duration: "1H 42MIN",
    title: "O futuro do trabalho criativo na era da IA",
    guest: "Marina Souza · Designer & Founder",
    img: ep2,
  },
  {
    n: "045",
    duration: "2H 11MIN",
    title: "Como construir uma cena musical do zero",
    guest: "Téo Albuquerque · Músico",
    img: ep3,
  },
  {
    n: "044",
    duration: "1H 28MIN",
    title: "Disciplina, recuperação e mentalidade de elite",
    guest: "Lucas Andrade · Atleta Olímpico",
    img: ep4,
  },
  {
    n: "043",
    duration: "1H 56MIN",
    title: "Por dentro de um estúdio de podcast",
    guest: "Equipe PrataCast · Especial",
    img: ep1,
  },
];

function Index() {
  return (
    <div className="swiss-noise min-h-screen bg-paper text-ink">
      <Nav />

      {/* HERO */}
      <section id="assistir" className="border-b-[4px] border-ink">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-12">
          {/* Left: Type */}
          <div className="relative border-ink p-6 sm:p-10 lg:col-span-7 lg:border-r-[3px] lg:p-16">
            <div className="swiss-grid-pattern absolute inset-0 opacity-60" aria-hidden />
            <div className="relative">
              <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em]">
                <span className="bg-ink px-2 py-1 text-paper">Episódio 047</span>
                <span>·</span>
                <span>Temporada 04</span>
                <span>·</span>
                <span className="text-swiss-red">Novo · 22 ABR</span>
              </div>

              <h1 className="mt-8 text-[14vw] font-black leading-[0.85] tracking-tighter sm:text-7xl md:text-8xl lg:text-[8.5rem]">
                CONS<span className="text-swiss-red">/</span>TRUIR
                <br />
                COISAS
                <br />
                QUE
                <br />
                DURAM.
              </h1>

              <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                    Convidado
                  </div>
                  <div className="mt-2 text-2xl font-black tracking-tight">Rafael Prata</div>
                  <div className="text-sm text-muted-foreground">
                    Fundador & CEO · Atelier Industrial
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                    Apresentação
                  </div>
                  <div className="mt-2 text-2xl font-black tracking-tight">Júlia Mendes</div>
                  <div className="text-sm text-muted-foreground">Host · PrataCast</div>
                </div>
              </div>

              {/* CTAs */}
              <div className="mt-12 flex flex-col gap-0 sm:flex-row sm:gap-0">
                <a
                  href="#"
                  className="group flex h-16 items-center justify-between gap-4 border-[3px] border-ink bg-ink px-6 text-sm font-bold uppercase tracking-widest text-paper transition-colors duration-150 hover:bg-swiss-red sm:px-8"
                >
                  <span className="flex items-center gap-3">
                    <Play className="h-5 w-5 fill-current" /> Assistir agora
                  </span>
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-150 group-hover:rotate-45" />
                </a>
                <a
                  href="#"
                  className="group flex h-16 items-center justify-between gap-4 border-[3px] border-l-0 border-ink bg-paper px-6 text-sm font-bold uppercase tracking-widest text-ink transition-colors duration-150 hover:bg-ink hover:text-paper sm:px-8"
                >
                  <span className="flex items-center gap-3">
                    <Headphones className="h-5 w-5" /> Ouvir no Spotify
                  </span>
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-150 group-hover:rotate-45" />
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                Disponível em:
                <span className="text-ink">Spotify</span>
                <span>·</span>
                <span className="text-ink">YouTube</span>
                <span>·</span>
                <span className="text-ink">Apple</span>
                <span>·</span>
                <span className="text-ink">Amazon</span>
                <span>·</span>
                <span className="text-ink">Pocket Casts</span>
              </div>
            </div>
          </div>

          {/* Right: Player */}
          <div className="relative lg:col-span-5">
            <div className="grid h-full grid-rows-[auto_1fr_auto]">
              {/* Top meta */}
              <div className="grid grid-cols-3 border-b-[3px] border-ink">
                {[
                  { k: "Duração", v: "1H 47M" },
                  { k: "Plays", v: "128K" },
                  { k: "Rating", v: "4.9★" },
                ].map((s, i) => (
                  <div
                    key={s.k}
                    className={`p-5 ${i < 2 ? "border-r-[3px] border-ink" : ""}`}
                  >
                    <div className="text-[9px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                      {s.k}
                    </div>
                    <div className="mt-2 text-2xl font-black tracking-tighter">{s.v}</div>
                  </div>
                ))}
              </div>

              {/* Thumbnail / player */}
              <div className="relative overflow-hidden bg-ink">
                <img
                  src={guestCurrent}
                  alt="Rafael Prata, convidado do episódio 047"
                  width={1024}
                  height={1280}
                  className="h-full w-full object-cover grayscale"
                />
                {/* Frame markers */}
                <div className="pointer-events-none absolute inset-0">
                  <div className="absolute left-4 top-4 text-[10px] font-bold uppercase tracking-[0.25em] text-paper">
                    REC ● 04:22:18
                  </div>
                  <div className="absolute right-4 top-4 text-[10px] font-bold uppercase tracking-[0.25em] text-paper">
                    EP / 047
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div className="bg-paper px-3 py-2 text-[10px] font-black uppercase tracking-widest text-ink">
                      ▶ 00:00 / 1:47:32
                    </div>
                    <div className="flex items-end gap-[3px]">
                      {Array.from({ length: 18 }).map((_, i) => (
                        <span
                          key={i}
                          className="eq-bar w-[3px] bg-swiss-red"
                          style={{ height: `${10 + ((i * 7) % 28)}px`, animationDelay: `${i * 0.07}s` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                {/* Play overlay */}
                <button
                  type="button"
                  aria-label="Reproduzir episódio"
                  className="group absolute inset-0 flex items-center justify-center"
                >
                  <span className="flex h-24 w-24 items-center justify-center border-[3px] border-paper bg-swiss-red text-paper transition-transform duration-200 group-hover:scale-110 md:h-32 md:w-32">
                    <Play className="h-10 w-10 fill-current md:h-14 md:w-14" />
                  </span>
                </button>
              </div>

              {/* Bottom strip */}
              <div className="flex items-center justify-between border-t-[3px] border-ink bg-fog px-5 py-4">
                <div className="text-[10px] font-bold uppercase tracking-[0.25em]">
                  Capítulo 01 · Origem
                </div>
                <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-swiss-red">
                  ● AO VIVO em 2H
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee
        items={[
          "Novo episódio toda terça",
          "+250 mil ouvintes",
          "EP 047 · Rafael Prata",
          "Inscreva-se",
          "Conversas sem corte",
          "Estúdio São Paulo",
        ]}
      />

      {/* DESTAQUE EPISÓDIO */}
      <section id="destaque" className="border-b-[4px] border-ink">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-12">
          <div className="border-ink p-8 md:p-12 lg:col-span-4 lg:border-r-[3px]">
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-swiss-red">
              01 / O Episódio
            </div>
            <h2 className="mt-6 text-5xl font-black leading-[0.9] tracking-tighter md:text-6xl">
              O QUE
              <br />
              ESPERAR
              <br />
              DESSA
              <br />
              CONVERSA.
            </h2>
            <p className="mt-8 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Uma hora e quarenta e sete minutos sobre processo, paciência e o
              que é necessário para construir um negócio que sobrevive a uma
              década.
            </p>
          </div>

          <div className="border-ink p-8 md:p-12 lg:col-span-5 lg:border-r-[3px]">
            <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
              Tópicos abordados
            </div>
            <ul className="mt-6 divide-y divide-ink/15">
              {[
                "Os primeiros sete anos sem retorno e o que sustentou a decisão",
                "Por que escala não é a métrica certa para 80% dos fundadores",
                "Construindo cultura quando ninguém está vendo",
                "O dia em que quase quebrou — e a ligação que mudou tudo",
                "O que ele faria de diferente começando hoje",
              ].map((t, i) => (
                <li key={t} className="group flex items-start gap-6 py-5">
                  <span className="font-mono text-xs font-bold tabular-nums text-swiss-red">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-lg font-bold leading-snug tracking-tight transition-colors group-hover:text-swiss-red">
                    {t}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="swiss-diagonal relative bg-fog p-8 md:p-12 lg:col-span-3">
            <Quote className="h-12 w-12 text-swiss-red" strokeWidth={3} />
            <blockquote className="mt-6 text-2xl font-black leading-tight tracking-tight md:text-3xl">
              “Ninguém constrói algo que dura sem se acostumar com o silêncio
              dos primeiros anos.”
            </blockquote>
            <div className="mt-8 border-t-2 border-ink pt-4 text-[10px] font-bold uppercase tracking-[0.25em]">
              — Rafael Prata · 38:14
            </div>
          </div>
        </div>
      </section>

      {/* SOBRE O PODCAST */}
      <section id="sobre" className="border-b-[4px] border-ink bg-fog">
        <div className="mx-auto max-w-[1600px]">
          <div className="border-b-[3px] border-ink p-8 md:px-12 md:py-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-swiss-red">
                02 / Sobre o PrataCast
              </div>
              <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
                est. 2024 · São Paulo
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="border-ink p-8 md:p-12 lg:col-span-7 lg:border-r-[3px]">
              <h2 className="text-6xl font-black leading-[0.9] tracking-tighter md:text-8xl">
                CONVERSAS
                <br />
                LONGAS.
                <br />
                <span className="text-swiss-red">SEM CORTE.</span>
              </h2>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed">
                O PrataCast existe para registrar conversas que normalmente não
                cabem em nenhum outro lugar. Sem roteiro engessado, sem cortes
                de marketing, sem pressa. Um podcast para quem prefere
                profundidade no lugar de manchete.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:col-span-5">
              {[
                {
                  icon: Users,
                  k: "Público",
                  t: "Curiosos crônicos",
                  d: "Fundadores, criadores e profissionais que valorizam contexto sobre clickbait.",
                },
                {
                  icon: Mic,
                  k: "Convidados",
                  t: "Quem constrói",
                  d: "Empreendedores, artistas, atletas e cientistas — pessoas que entregam, não apenas opinam.",
                },
                {
                  icon: Lightbulb,
                  k: "Propósito",
                  t: "Tornar visível o invisível",
                  d: "Mostrar o trabalho que acontece longe do palco. Os anos antes do sucesso de uma noite.",
                },
              ].map(({ icon: Icon, k, t, d }, i) => (
                <div
                  key={k}
                  className={`group p-8 md:p-10 transition-colors duration-200 hover:bg-ink hover:text-paper ${
                    i < 2 ? "border-b-[3px] border-ink" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-swiss-red">
                        {k}
                      </div>
                      <div className="mt-2 text-2xl font-black tracking-tight">{t}</div>
                      <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground group-hover:text-paper/80">
                        {d}
                      </p>
                    </div>
                    <Icon className="h-8 w-8 shrink-0" strokeWidth={2.5} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EPISÓDIOS RECENTES */}
      <section id="episodios" className="border-b-[4px] border-ink">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid grid-cols-1 border-b-[3px] border-ink lg:grid-cols-12">
            <div className="border-ink p-8 md:p-12 lg:col-span-8 lg:border-r-[3px]">
              <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-swiss-red">
                03 / Arquivo
              </div>
              <h2 className="mt-4 text-5xl font-black leading-[0.9] tracking-tighter md:text-7xl">
                EPISÓDIOS
                <br />
                RECENTES.
              </h2>
            </div>
            <div className="flex items-end justify-between p-8 md:p-12 lg:col-span-4">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                  Total publicado
                </div>
                <div className="text-6xl font-black tracking-tighter">047</div>
              </div>
              <a
                href="#"
                className="group inline-flex items-center gap-2 border-b-2 border-ink pb-1 text-xs font-bold uppercase tracking-widest hover:text-swiss-red hover:border-swiss-red"
              >
                Ver todos <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {recentEpisodes.map((ep, i) => (
              <article
                key={ep.n}
                className={`group flex flex-col border-ink ${
                  i < recentEpisodes.length - 1 ? "border-b-[3px] sm:border-b-[3px] lg:border-b-0" : ""
                } ${i % 2 === 0 ? "sm:border-r-[3px]" : ""} ${
                  i < 3 ? "lg:border-r-[3px]" : ""
                } ${i < 2 ? "sm:border-b-[3px]" : ""}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                  <img
                    src={ep.img}
                    alt={ep.title}
                    width={1024}
                    height={768}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3 bg-paper px-2 py-1 text-[10px] font-black uppercase tracking-widest">
                    EP {ep.n}
                  </div>
                  <div className="absolute right-3 top-3 bg-ink px-2 py-1 text-[10px] font-black uppercase tracking-widest text-paper">
                    {ep.duration}
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-6 p-6">
                  <div>
                    <h3 className="text-xl font-black leading-tight tracking-tight transition-colors group-hover:text-swiss-red">
                      {ep.title}
                    </h3>
                    <div className="mt-3 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      {ep.guest}
                    </div>
                  </div>
                  <a
                    href="#"
                    className="group/btn flex items-center justify-between border-t-2 border-ink pt-4 text-xs font-bold uppercase tracking-widest hover:text-swiss-red"
                  >
                    Ver episódio
                    <Plus className="h-4 w-4 transition-transform duration-200 group-hover/btn:rotate-90" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SOBRE CONVIDADO */}
      <section id="convidado" className="border-b-[4px] border-ink">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-12">
          <div className="relative bg-ink lg:col-span-5">
            <img
              src={guestCurrent}
              alt="Rafael Prata"
              width={1024}
              height={1280}
              loading="lazy"
              className="h-full w-full object-cover grayscale"
            />
            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between border-t-[3px] border-paper bg-ink/90 p-5 text-paper">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-swiss-red">
                  Convidado · EP 047
                </div>
                <div className="text-2xl font-black tracking-tight">Rafael Prata</div>
              </div>
              <div className="font-mono text-xs">38° 42′ S</div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border-b-[3px] border-ink p-8 md:p-12">
              <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-swiss-red">
                04 / Sobre o convidado
              </div>
              <h2 className="mt-6 text-5xl font-black leading-[0.88] tracking-tighter md:text-7xl">
                17 ANOS
                <br />
                CONSTRUINDO
                <br />
                EM SILÊNCIO.
              </h2>
              <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground">
                Rafael fundou o Atelier Industrial em 2008, no porão de um
                galpão em Pinheiros. Hoje, a empresa fornece componentes para
                seis dos dez maiores fabricantes de móveis do país — sem nunca
                ter levantado uma rodada de investimento.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4">
              {[
                { k: "Fundada em", v: "2008" },
                { k: "Funcionários", v: "240+" },
                { k: "Países", v: "12" },
                { k: "Receita", v: "R$ 180M" },
              ].map((s, i) => (
                <div
                  key={s.k}
                  className={`group border-ink p-6 transition-colors hover:bg-swiss-red hover:text-paper md:p-8 ${
                    i < 3 ? "border-r-[3px]" : ""
                  } ${i < 2 ? "border-b-[3px] lg:border-b-0" : ""}`}
                >
                  <div className="text-[9px] font-bold uppercase tracking-[0.25em] text-muted-foreground group-hover:text-paper/80">
                    {s.k}
                  </div>
                  <div className="mt-2 text-4xl font-black tracking-tighter md:text-5xl">
                    {s.v}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t-[3px] border-ink p-8 md:p-12">
              <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                Conquistas em destaque
              </div>
              <ul className="mt-4 grid grid-cols-1 gap-3 text-sm font-bold md:grid-cols-2">
                {[
                  "Forbes Under 40 — Indústria, 2019",
                  "Prêmio CNI de Inovação, 2022",
                  "Membro do conselho do Sebrae-SP",
                  "Autor de “O Negócio Tranquilo” (2024)",
                ].map((c) => (
                  <li key={c} className="flex items-start gap-3 border-l-2 border-swiss-red pl-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-ink" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SEGUIR */}
      <section id="seguir" className="relative border-b-[4px] border-ink bg-ink text-paper">
        <div className="swiss-dots absolute inset-0 opacity-30" aria-hidden />
        <div className="relative mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-12">
          <div className="border-paper/20 p-8 md:p-12 lg:col-span-7 lg:border-r-[3px] lg:p-16">
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-swiss-red">
              05 / Faça parte
            </div>
            <h2 className="mt-6 text-6xl font-black leading-[0.85] tracking-tighter md:text-8xl lg:text-[8rem]">
              SIGA. ESCUTE.
              <br />
              <span className="text-swiss-red">FIQUE.</span>
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-paper/80">
              Mais de 250 mil pessoas escutam o PrataCast toda semana porque
              valorizam contexto. Junte-se a uma comunidade que ainda acredita
              em conversas longas — e leve uma ideia útil para sua semana.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:col-span-5">
            {[
              { name: "YouTube", sub: "+120K inscritos", icon: Youtube },
              { name: "Spotify", sub: "Top 50 Brasil", icon: Headphones },
              { name: "Apple Podcasts", sub: "Editor's Pick", icon: Mic },
            ].map((p, i) => (
              <a
                key={p.name}
                href="#"
                className={`group flex items-center justify-between gap-6 border-paper/20 p-6 transition-colors duration-150 hover:bg-swiss-red md:p-8 ${
                  i < 2 ? "border-b-[3px]" : ""
                }`}
              >
                <div className="flex items-center gap-5">
                  <span className="flex h-14 w-14 items-center justify-center border-[3px] border-paper">
                    <p.icon className="h-6 w-6" strokeWidth={2.5} />
                  </span>
                  <div>
                    <div className="text-2xl font-black tracking-tight">{p.name}</div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-paper/70">
                      {p.sub}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-7 w-7 transition-transform duration-200 group-hover:rotate-45" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
