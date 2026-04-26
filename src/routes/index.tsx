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
import guestCurrent from "@/assets/carlinhos.jpeg";
import ep1 from "@/assets/ep-recent-1.jpg";
import ep2 from "@/assets/ep-recent-2.jpg";
import ep3 from "@/assets/ep-recent-3.jpg";
import ep4 from "@/assets/ep-recent-4.jpg";
import logo from "@/assets/logo-transparente.png";
import { ca } from "date-fns/locale";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PrataCast — Conversas que valem prata. Episódio 01 com Professor Carlinhos" },
      {
        name: "description",
        content:
          "PrataCast é o podcast de conversas longas sobre educação, carreira e legado. Assista o episódio inaugural com Professor Carlinhos sobre sua trajetória na educação de Campina Grande.",
      },
      { property: "og:title", content: "PrataCast — EP 01 · Professor Carlinhos" },
      {
        property: "og:description",
        content: "Conversas longas, sem corte, com educadores que moldam o futuro.",
      },
    ],
  }),
  component: Index,
});

const recentEpisodes = [
  {
    n: "01",
    duration: "21:55",
    title: "Ensinar coisas que duram",
    guest: "Professor Carlinhos",
    img: guestCurrent,
  },
  {
    n: "02",
    duration: "Em breve",
    title: "Em breve",
    guest: "Yuri - Professor de Biologia",
    img: "",
    isComingSoon: true,
  },
  {
    n: "03",
    duration: "Em breve",
    title: "Em breve",
    guest: "Alex - Professor de História",
    img: "",
    isComingSoon: true,
  },
  {
    n: "04",
    duration: "Em breve",
    title: "Em breve",
    guest: "Sabrina - Gestora da Prata",
    img: "",
    isComingSoon: true,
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
                <span className="bg-ink px-2 py-1 text-paper">Episódio 01</span>
                <span>·</span>
                <span>Temporada 01</span>
                <span>·</span>
                <span className="text-swiss-red">Novo · 26 ABR</span>
              </div>

              <h1 className="mt-8 text-[11vw] font-black leading-[0.85] tracking-tighter sm:text-6xl md:text-7xl lg:text-[8.5rem]">
                ENSI<span className="text-swiss-red">/</span>NAR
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
                  <div className="mt-2 text-2xl font-black tracking-tight">Carlinhos</div>
                  <div className="text-sm text-muted-foreground">
                    Professor de matemática · Convidado especial
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                    Apresentação
                  </div>
                  <div className="mt-2 text-2xl font-black tracking-tight">Professora Samara</div>
                  <div className="mt-2 text-2xl font-black tracking-tight">Aluna Israely</div>
                  <div className="text-sm text-muted-foreground">Host · PrataCast</div>
                </div>
              </div>

              {/* CTAs */}
              <div className="mt-12 flex flex-col gap-0 sm:flex-row sm:gap-0">
                <a
                  href="https://www.youtube.com/watch?v=cNALEXv9occ"
                  target="_blank"
                  className="group flex h-14 items-center justify-between gap-2 border-[3px] border-ink bg-ink px-4 text-xs font-bold uppercase tracking-widest text-paper transition-colors duration-150 hover:bg-swiss-red sm:h-16 sm:gap-4 sm:px-6 md:px-8"
                >
                  <span className="flex items-center gap-2">
                    <Play className="h-4 w-4 fill-current sm:h-5 sm:w-5" /> <span className="hidden sm:inline">Assistir agora</span><span className="sm:hidden">Assistir</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:rotate-45 sm:h-5 sm:w-5" />
                </a>
                <a
                  href="https://open.spotify.com/episode/2DAY1UNmozSY0o0oS93OZI?si=aQy8ycUmS-q3Mt1eQBYH3w"
                  target="_blank"
                  className="group flex h-14 items-center justify-between gap-2 border-[3px] border-l-0 border-ink bg-paper px-4 text-xs font-bold uppercase tracking-widest text-ink transition-colors duration-150 hover:bg-ink hover:text-paper sm:h-16 sm:gap-4 sm:px-6 md:px-8"
                >
                  <span className="flex items-center gap-2">
                    <Headphones className="h-4 w-4 sm:h-5 sm:w-5" /> <span className="hidden sm:inline">Ouvir no Spotify</span><span className="sm:hidden">Spotify</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:rotate-45 sm:h-5 sm:w-5" />
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                Disponível em:
                <a href="https://open.spotify.com/show/7KA060NjrEGEwxarhMFRzc?si=UCuU-TKTQnqPSAQZgv2owg" target="_blank" className="text-ink hover:text-swiss-red">Spotify</a>
                <span>·</span>
                <a href="https://www.youtube.com/@PrataCast" target="_blank" className="text-ink hover:text-swiss-red">YouTube</a>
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
                  { k: "Duração", v: "21:55"  },
                  { k: "Plays", v: "128K" },
                  { k: "Rating", v: "5.0★" },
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
                  alt="Carlinhos, convidado do episódio 1"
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
                    EP / 01
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div className="bg-paper px-3 py-2 text-[10px] font-black uppercase tracking-widest text-ink">
                      ▶ 00:00 / 21:55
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
          "EP 01 · Professor Carlinhos",
          "Inscreva-se",
          "Conversas sem corte",
          "Estúdio Campina Grande",
        ]}
      />

      {/* DESTAQUE EPISÓDIO */}
      <section id="destaque" className="border-b-[4px] border-ink">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-12">
            <div className="border-ink p-8 md:p-12 lg:col-span-4 lg:border-r-[3px]">
              <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-swiss-red">
                01 / O Episódio
              </div>
              <h2 className="mt-4 text-3xl font-black leading-[0.9] tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">
                O QUE
                <br />
                ESPERAR
                <br />
                DESSA
                <br />
                CONVERSA.
              </h2>
            <p className="mt-8 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Vinte e dois minutos sobre educação, carreira docente e o legado de um professor dedicado em Campina Grande.
            </p>
          </div>

          <div className="border-ink p-8 md:p-12 lg:col-span-5 lg:border-r-[3px]">
            <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
              Tópicos abordados
            </div>
            <ul className="mt-6 space-y-3 divide-y divide-ink/15 sm:space-y-4">
              {[
                "A trajetória de ex-aluno a diretor no Colégio Estadual da Prata",
                "A paixão pelo esporte e experiência como atleta do Campinense",
                "Transição de carreira: do sonho de engenharia ao magistério",
                "Vida familiar e os valores transmitidos aos filhos",
                "Dicas pedagógicas e mensagem aos alunos sobre nunca desistir",
              ].map((t, i) => (
                <li key={t} className="group flex items-start gap-3 py-4 sm:gap-6">
                  <span className="font-mono text-xs font-bold tabular-nums text-swiss-red shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-snug tracking-tight transition-colors group-hover:text-swiss-red sm:text-base lg:text-lg">
                    {t}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="swiss-diagonal relative bg-fog p-8 md:p-12 lg:col-span-3">
            <Quote className="h-12 w-12 text-swiss-red" strokeWidth={3} />
            <blockquote className="mt-6 text-2xl font-black leading-tight tracking-tight md:text-3xl">
              “Nunca desistam dos seus sonhos, pois a educação é o caminho para
              ultrapassar barreiras e alcançar o sucesso.”
            </blockquote>
            <div className="mt-8 border-t-2 border-ink pt-4 text-[10px] font-bold uppercase tracking-[0.25em]">
              — Professor Carlinhos · 21:06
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
              <h2 className="text-4xl font-black leading-[0.9] tracking-tighter sm:text-5xl md:text-6xl lg:text-8xl">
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
                  t: "Educadores e curiosos",
                  d: "Professores, alunos e profissionais que valorizam o conhecimento e o legado educacional.",
                },
                {
                  icon: Mic,
                  k: "Convidados",
                  t: "Quem ensina",
                  d: "Educadores, atletas e profissionais — pessoas que moldam vidas, não apenas carreiras.",
                },
                {
                  icon: Lightbulb,
                  k: "Propósito",
                  t: "Tornar visível o invisível",
                  d: "Mostrar o trabalho que acontece na sala de aula. Os anos dedicados à formação de gerações.",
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
                <div className="text-6xl font-black tracking-tighter">01</div>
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
                  {ep.isComingSoon ? (
                    <div className="flex h-full w-full items-center justify-center bg-fog text-ink">
                      <span className="text-2xl font-black uppercase tracking-widest">Em breve</span>
                    </div>
                  ) : (
                    <img
                      src={ep.img}
                      alt={ep.title}
                      width={1024}
                      height={768}
                      loading="lazy"
                      className="h-full w-full object-cover grayscale transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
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
              alt="Professor Carlinhos"
              width={1024}
              height={1280}
              loading="lazy"
              className="h-full w-full object-cover grayscale"
            />
            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between border-t-[3px] border-paper bg-ink/90 p-4 text-paper sm:p-5">
              <div>
                <div className="text-[9px] font-bold uppercase tracking-[0.25em] text-swiss-red sm:text-[10px]">
                  Convidado · EP 01
                </div>
                <div className="text-lg font-black tracking-tight sm:text-2xl">Professor Carlinhos</div>
              </div>
              <div className="font-mono text-[11px] sm:text-xs">Campina Grande</div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border-b-[3px] border-ink p-6 sm:p-8 md:p-12">
              <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-swiss-red">
                04 / Sobre o convidado
              </div>
              <h2 className="mt-4 text-3xl font-black leading-[0.88] tracking-tighter sm:mt-6 sm:text-4xl md:text-5xl lg:text-7xl">
                30 ANOS
                <br />
                ENSINANDO
                <br />
                COM PAIXseasonO.
              </h2>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:mt-8 sm:text-base">
                O Professor Carlinhos é uma figura emblemática na educação de Campina Grande, ex-aluno e diretor do Colégio Estadual da Prata. Com mais de 30 anos dedicados ao ensino de matemática, ele moldou gerações de alunos e carrega um legado de paixão pelo conhecimento e pelo esporte.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4">
              {[
                { k: "Graduado em", v: "1986" },
                { k: "Anos de carreira", v: "30+" },
                { k: "Instituições", v: "3" },
                { k: "Alunos formados", v: "Milhares" },
              ].map((s, i) => (
                <div
                  key={s.k}
                  className={`group border-ink p-4 transition-colors hover:bg-swiss-red hover:text-paper sm:p-6 md:p-8 ${
                    i < 3 ? "border-r-[3px]" : ""
                  } ${i < 2 ? "border-b-[3px] lg:border-b-0" : ""}`}
                >
                  <div className="text-[8px] font-bold uppercase tracking-[0.25em] text-muted-foreground group-hover:text-paper/80 sm:text-[9px]">
                    {s.k}
                  </div>
                  <div className="mt-1.5 text-2xl font-black tracking-tighter sm:mt-2 sm:text-3xl md:text-4xl lg:text-5xl">
                    {s.v}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t-[3px] border-ink p-6 sm:p-8 md:p-12">
              <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                Conquistas em destaque
              </div>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 text-xs font-bold sm:mt-4 sm:gap-3 sm:text-sm md:grid-cols-2">
                {[
                  "Diretor do Colégio Estadual da Prata (2007)",
                  "Campeão Nordeste de Futsal",
                  "Ex-atleta do Campinense",
                  "Pai de três filhos bem-sucedidos",
                ].map((c) => (
                  <li key={c} className="flex items-start gap-2.5 border-l-2 border-swiss-red pl-2.5 sm:gap-3 sm:pl-3">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-ink sm:mt-1.5" />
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
          <div className="border-paper/20 p-6 sm:p-8 md:p-12 lg:col-span-7 lg:border-r-[3px] lg:p-16">
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-swiss-red">
              05 / Faça parte
            </div>
            <h2 className="mt-4 text-3xl font-black leading-[0.85] tracking-tighter sm:mt-6 sm:text-4xl md:text-5xl lg:text-6xl lg:text-8xl lg:text-[8rem]">
              SIGA. ESCUTE.
              <br />
              <span className="text-swiss-red">FIQUE.</span>
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-paper/80 sm:mt-8 sm:text-base lg:text-lg">
              Mais de 250 mil pessoas escutam o PrataCast toda semana porque
              valorizam conhecimento. Junte-se a uma comunidade que ainda acredita
              em conversas longas — e leve uma lição valiosa para sua vida.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:col-span-5">
            {[
              { name: "YouTube", sub: "Se inscreva", icon: Youtube, href: "https://www.youtube.com/@PrataCast" },
              { name: "Spotify", sub: "Siga", icon: Headphones, href: "https://open.spotify.com/show/7KA060NjrEGEwxarhMFRzc?si=UCuU-TKTQnqPSAQZgv2owg" },
              { name: "Apple Podcasts", sub: "Em breve", icon: Mic, href: "#" },
            ].map((p, i) => (
              <a
                key={p.name}
                href={p.href}
                target={p.href !== "#" ? "_blank" : undefined}
                className={`group flex items-center justify-between gap-4 border-paper/20 p-5 transition-colors duration-150 hover:bg-swiss-red sm:gap-6 sm:p-6 md:p-8 ${
                  i < 2 ? "border-b-[3px]" : ""
                }`}
              >
                <div className="flex items-center gap-3 sm:gap-5">
                  <span className="flex h-12 w-12 items-center justify-center border-[3px] border-paper sm:h-14 sm:w-14">
                    <p.icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.5} />
                  </span>
                  <div>
                    <div className="text-lg font-black tracking-tight sm:text-2xl">{p.name}</div>
                    <div className="text-[9px] font-bold uppercase tracking-[0.25em] text-paper/70 sm:text-[10px]">
                      {p.sub}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-6 w-6 transition-transform duration-200 group-hover:rotate-45 sm:h-7 sm:w-7" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
