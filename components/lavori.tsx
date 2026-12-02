"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROGETTI, type Progetto } from "@/lib/progetti";
import { Cantiere } from "@/components/cantiere";

/* Anima solo quando il riquadro è a schermo, e mai con reduced-motion. */
function useInVista<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [attivo, setAttivo] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setAttivo(e.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, attivo };
}

function useTick(attivo: boolean, ms: number, n: number) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!attivo) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), ms);
    return () => clearInterval(t);
  }, [attivo, ms, n]);
  return i;
}

export function Lavori() {
  return (
    <section id="lavori" className="gutter-x relative py-28 sm:py-40">
      <div className="flex flex-col justify-between gap-8 border-t pt-6 lg:flex-row lg:items-end">
        <div>
          <span className="label label-accent" data-rv>
            [ 02 ] — Lavori
          </span>
          <h2
            className="display mt-6 max-w-[15ch] text-[clamp(2rem,5.5vw,5rem)] text-paper"
            data-split
          >
            Software in produzione, non presentazioni.
          </h2>
        </div>
        <p className="max-w-sm text-[15px] leading-relaxed text-t2" data-rv>
          App per iPhone, casse da banco, piattaforme, gestionali e negozi
          online che lavorano su ordini, magazzini, scontrini e conti veri.
          Ogni lavoro ha la sua pagina, con tutto il progetto.
        </p>
      </div>

      {PROGETTI.map((p, i) => (
        <article key={p.slug} className={`${i === 0 ? "mt-24" : "mt-32"} border-t pt-12`}>
          <Intestazione
            n={p.n}
            settore={p.settore}
            titolo={p.nome}
            testo={p.sommario}
            voci={p.voci}
            link={p.link}
            scarica={p.scarica}
            pagina={`/lavori/${p.slug}`}
          />
          <VisualeProgetto tipo={p.visual} />
        </article>
      ))}

      <Cantiere />

      <div className="mt-20 flex justify-center">
        <a href="/lavori" data-roll className="btn">
          Tutti i lavori e il cantiere
        </a>
      </div>
    </section>
  );
}

/** La ricostruzione animata di un lavoro, riusata in home e nella sua pagina. */
export function VisualeProgetto({ tipo }: { tipo: Progetto["visual"] }) {
  if (tipo === "settanta") return <VisualeSettanta />;
  if (tipo === "flow") return <VisualeFlow />;
  if (tipo === "ora") return <VisualeOra />;
  if (tipo === "cassa") return <VisualeCassa />;
  if (tipo === "savior") return <VisualeSavior />;
  return <VisualeNobi />;
}

/* ------------------------------------------------------------------------ */

function Intestazione({
  n,
  settore,
  titolo,
  testo,
  voci,
  link,
  scarica,
  pagina,
}: {
  n: string;
  settore: string;
  titolo: string;
  testo: string;
  voci: string[];
  link?: { href: string; label: string };
  scarica?: { label: string; nota: string };
  pagina?: string;
}) {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-6">
      <div className="md:col-span-1">
        <span className="font-mono text-sm text-t3">{n}</span>
      </div>
      <div className="md:col-span-5">
        <div className="label label-accent mb-4">{settore}</div>
        <h3
          className="display text-[clamp(1.9rem,4vw,3.6rem)] text-paper"
          data-split
        >
          {titolo}
        </h3>
      </div>
      <div className="md:col-span-4">
        <p className="max-w-md text-[15px] leading-relaxed text-t2" data-rv>
          {testo}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {pagina ? (
            <a href={pagina} data-roll className="btn btn-solid">
              Il progetto completo
            </a>
          ) : null}
          {link ? (
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              data-roll
              className="btn"
            >
              {link.label}
            </a>
          ) : null}
          {scarica ? (
            <a href="/scarica" data-roll className="btn btn-accent" aria-label={`${scarica.label}, ${scarica.nota}`}>
              {scarica.label}
            </a>
          ) : null}
        </div>
        {scarica ? (
          <p className="label mt-3 normal-case tracking-[0.06em]">{scarica.nota}</p>
        ) : null}
      </div>
      <div className="md:col-span-2">
        <ul className="space-y-3" data-rv>
          {voci.map((v) => (
            <li key={v} className="border-b pb-2 text-[13px] text-t2">
              {v}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---- 05 · settanta.eu ---------------------------------------------------- */

function VisualeSettanta() {
  const schermo = useRef<HTMLDivElement>(null);
  const { ref, attivo } = useInVista<HTMLDivElement>();
  const telefono = useTick(attivo, 3200, 2);

  useEffect(() => {
    const el = schermo.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const tw = gsap.fromTo(
      el.querySelectorAll("[data-par]"),
      { yPercent: -4 },
      {
        yPercent: 4,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      }
    );
    return () => {
      tw.scrollTrigger?.kill();
      tw.kill();
    };
  }, []);

  return (
    <>
      <div
        ref={ref}
        className="relative mt-16 grid grid-cols-1 items-end gap-6 md:grid-cols-12"
      >
        {/* browser */}
        <div data-frame className="relative md:col-span-9">
          <BarraBrowser url="settanta.eu" />
          <div
            ref={schermo}
            className="relative aspect-[1440/850] overflow-hidden bg-white"
          >
            <div data-par className="absolute inset-[-5%_0]">
              <Image
                src="/lavori/settanta-desk.jpg"
                alt="settanta.eu, la home del negozio online"
                fill
                sizes="(min-width: 768px) 70vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* telefono */}
        <div className="relative mx-auto w-[62%] max-w-[260px] md:col-span-3 md:mb-[-3rem] md:w-full">
          <Telefono>
            {["/lavori/settanta-mob.jpg", "/lavori/settanta-prod-mob.jpg"].map(
              (src, i) => (
                <Image
                  key={src}
                  src={src}
                  alt={
                    i === 0
                      ? "settanta.eu da telefono, la home"
                      : "settanta.eu da telefono, la scheda di un capo"
                  }
                  fill
                  sizes="260px"
                  className="object-cover object-top transition-opacity duration-1000"
                  style={{ opacity: telefono === i ? 1 : 0 }}
                />
              )
            )}
          </Telefono>
        </div>
      </div>

      {/* seconda schermata */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:mt-20 md:grid-cols-12">
        <div className="md:col-span-4 md:col-start-2">
          <p className="label leading-relaxed" data-rv>
            Il catalogo si cura dal gestionale: foto, taglie e colori collegati
            arrivano sul sito senza toccare il negozio a mano.
          </p>
        </div>
        <div data-frame className="relative md:col-span-7">
          <BarraBrowser url="settanta.eu/collections/all" />
          <div className="relative aspect-[1440/850] overflow-hidden bg-white">
            <Image
              src="/lavori/settanta-coll.jpg"
              alt="settanta.eu, il catalogo dei prodotti"
              fill
              sizes="(min-width: 768px) 55vw, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export function BarraBrowser({ url }: { url: string }) {
  return (
    <div className="flex items-center gap-2 border-b bg-bg-2 px-4 py-3">
      <span className="h-2 w-2 rounded-full bg-[color:var(--line-2)]" />
      <span className="h-2 w-2 rounded-full bg-[color:var(--line-2)]" />
      <span className="h-2 w-2 rounded-full bg-[color:var(--line-2)]" />
      <span className="label ml-3 flex items-center gap-2 normal-case tracking-[0.06em]">
        <span className="h-1.5 w-1.5 rounded-full bg-accent-soft" />
        {url}
      </span>
    </div>
  );
}

export function Telefono({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative rounded-[34px] border border-[color:var(--line-2)] bg-[#050506] p-[7px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
      <div className="relative aspect-[390/795] overflow-hidden rounded-[27px] bg-white">
        {children}
      </div>
    </div>
  );
}

/* ---- 04 · Flow ----------------------------------------------------------- */

const FLOW_NAV = [
  "Home",
  "Andamento",
  "Foglio giornata",
  "Movimenti",
  "Spedizioni",
  "Pacchi pronti",
  "Catalogo",
  "Scadenze",
  "Sospesi",
  "Progressivo",
  "Contabilità",
  "Backup",
];

const FASI = [
  { t: "Da confezionare", s: "si stampano le carte e si spara" },
  { t: "Pronti a partire", s: "aspettano il corriere" },
  { t: "In viaggio", s: "lo dice il tracking" },
  { t: "Registro", s: "consegnato e spuntato" },
];

/* Ordini dimostrativi: numeri e città inventati, nessun cliente vero. */
const ALTRI = [
  ["#10482", "Milano", "BRT"],
  ["#10479", "Bari", "GLS"],
  ["#10477", "Torino", "BRT"],
  ["#10471", "Roma", "SDA"],
  ["#10466", "Firenze", "GLS"],
  ["#10463", "Palermo", "BRT"],
  ["#10458", "Verona", "SDA"],
];
const GIA = [2, 3, 1, 1]; // quanti pacchi fermi per colonna, oltre a quello che si muove

function VisualeFlow() {
  const { ref, attivo } = useInVista<HTMLDivElement>();
  const passo = useTick(attivo, 2200, 4);
  const [conteggio, setConteggio] = useState([3, 3, 1, 1]);

  useEffect(() => {
    setConteggio(GIA.map((g, i) => g + (i === passo ? 1 : 0)));
  }, [passo]);

  let k = 0;
  return (
    <>
      <div
        ref={ref}
        data-frame
        className="relative mt-16 overflow-hidden"
        style={{ fontFamily: "var(--font-sans)" }}
      >
        <div className="flex min-h-[520px] bg-[#0d0d0f] text-[#f0efe8]">
          {/* barra laterale */}
          <aside className="hidden w-[210px] shrink-0 border-r border-white/[0.07] bg-[#131316] px-3 py-5 md:block">
            <div className="mb-6 flex items-center gap-2.5 px-2">
              <span className="grid h-7 w-7 place-items-center rounded-[8px] bg-[#4ade80] text-[14px] font-bold text-[#0d0d0f]">
                F
              </span>
              <span className="text-[13px] font-semibold">Flow</span>
              <span className="text-[10px] text-[#5a5955]">by Consortium</span>
            </div>
            {FLOW_NAV.map((v) => (
              <div
                key={v}
                className={`mb-0.5 flex items-center justify-between rounded-[8px] px-2.5 py-[7px] text-[12.5px] ${
                  v === "Spedizioni"
                    ? "bg-[#222228] text-[#f0efe8]"
                    : "text-[#9c9a92]"
                }`}
              >
                {v}
                {v === "Spedizioni" ? (
                  <span className="rounded-full bg-[#4ade80] px-1.5 text-[10px] font-semibold text-[#0d0d0f]">
                    {conteggio[0]}
                  </span>
                ) : null}
              </div>
            ))}
          </aside>

          {/* spedizioni */}
          <div className="min-w-0 flex-1 p-4 sm:p-7">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/[0.07] pb-5">
              <div>
                <div className="text-[20px] font-semibold tracking-tight">
                  Spedizioni
                </div>
                <div className="text-[12px] text-[#9c9a92]">
                  dall&apos;ordine al pacco consegnato
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-white/[0.12] px-3 py-1.5 font-mono text-[11px] text-[#9c9a92]">
                <span
                  className={`h-1.5 w-1.5 rounded-full bg-[#4ade80] ${
                    attivo ? "animate-pulse" : ""
                  }`}
                />
                tracking in tempo reale
              </div>
            </div>

            <div className="relative mt-5 grid grid-cols-1 gap-3 sm:grid-cols-4">
              {FASI.map((f, col) => (
                <div
                  key={f.t}
                  className="rounded-[12px] border border-white/[0.07] bg-[#131316] p-3"
                >
                  <div className="flex items-baseline justify-between">
                    <span
                      className={`text-[12.5px] font-medium ${
                        col === 3 ? "text-[#9c9a92]" : ""
                      }`}
                    >
                      {f.t}
                    </span>
                    <span className="font-mono text-[11px] text-[#5a5955]">
                      {conteggio[col]}
                    </span>
                  </div>
                  <div className="mb-3 text-[10.5px] leading-snug text-[#5a5955]">
                    {f.s}
                  </div>
                  <div className="space-y-2">
                    {col === passo ? <Pacco vivo fase={col} /> : null}
                    {Array.from({ length: GIA[col] }).map(() => {
                      const o = ALTRI[k++ % ALTRI.length];
                      return (
                        <Pacco
                          key={o[0] + col}
                          numero={o[0]}
                          citta={o[1]}
                          corriere={o[2]}
                          fase={col}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/[0.07] pt-4 font-mono text-[10.5px] text-[#5a5955]">
              <span>05:00 · raccolta ordini e incassi</span>
              <span>etichetta comprata al corriere più adatto</span>
              <span>consegna spuntata sul negozio online</span>
            </div>
          </div>
        </div>
        <div className="border-t bg-bg px-4 py-3">
          <span className="label">Interfaccia reale · dati dimostrativi</span>
        </div>
      </div>
    </>
  );
}

function Pacco({
  vivo,
  numero = "#10486",
  citta = "Napoli",
  corriere = "BRT",
  fase,
}: {
  vivo?: boolean;
  numero?: string;
  citta?: string;
  corriere?: string;
  fase: number;
}) {
  const stato = ["da sparare", "sparato ✓", "in transito", "consegnato ✓"][fase];
  return (
    <div
      className={`rounded-[9px] border px-2.5 py-2 text-[11.5px] ${
        vivo
          ? "flow-arriva border-[#4ade80]/60 bg-[#4ade80]/[0.08]"
          : "border-white/[0.07] bg-[#1a1a1e]"
      }`}
      key={vivo ? `vivo-${fase}` : undefined}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono">{numero}</span>
        <span className="font-mono text-[10px] text-[#5a5955]">{corriere}</span>
      </div>
      <div className="mt-0.5 flex items-center justify-between text-[10.5px]">
        <span className="text-[#9c9a92]">{citta}</span>
        <span className={vivo ? "text-[#4ade80]" : "text-[#5a5955]"}>
          {stato}
        </span>
      </div>
      {vivo && fase === 2 ? (
        <div className="mt-1.5 h-[2px] overflow-hidden rounded bg-white/[0.07]">
          <div className="flow-traccia h-full bg-[#4ade80]" />
        </div>
      ) : null}
    </div>
  );
}

/* ---- 06 · NOBI Suites ----------------------------------------------------- */

/* La palette «Nocturne» della marca, valori del kit consegnato. */
export const NOTTURNO = [
  ["Notte", "#161826"],
  ["Velluto", "#232532"],
  ["Mezzanotte", "#262a60"],
  ["Ardesia", "#75798c"],
  ["Luna", "#e9e9ed"],
  ["Lume", "#9184d9"],
  ["Carta", "#f3f5fe"],
];

const SLIDE = [
  ["/lavori/nobi-pres-1.jpg", "Presentazione di NOBI Suites, la copertina con il marchio"],
  ["/lavori/nobi-pres-2.jpg", "Presentazione di NOBI Suites, sei suite per chi viaggia per lavoro"],
  ["/lavori/nobi-pres-4.jpg", "Presentazione di NOBI Suites, il luogo di notte"],
];

function VisualeNobi() {
  const { ref, attivo } = useInVista<HTMLDivElement>();
  const video = useRef<HTMLVideoElement>(null);
  const slide = useTick(attivo, 3400, SLIDE.length);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (attivo) v.play().catch(() => {});
    else v.pause();
  }, [attivo]);

  return (
    <div ref={ref}>
      <div className="relative mt-16 grid grid-cols-1 items-end gap-6 md:grid-cols-12">
        <div data-frame className="relative md:col-span-9">
          <BarraBrowser url="nobisuites.com" />
          <div className="relative aspect-[1440/850] overflow-hidden bg-[#161826]">
            <Image
              src="/lavori/nobi-desk.jpg"
              alt="nobisuites.com, la prima schermata con la barra delle date"
              fill
              sizes="(min-width: 768px) 70vw, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>
        <div className="relative mx-auto w-[62%] max-w-[260px] md:col-span-3 md:mb-[-3rem] md:w-full">
          <Telefono>
            <Image
              src="/lavori/nobi-mob.jpg"
              alt="nobisuites.com da telefono"
              fill
              sizes="260px"
              className="object-cover object-top"
            />
          </Telefono>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 md:mt-20 md:grid-cols-12">
        <div className="md:col-span-7">
          <div data-frame className="relative aspect-video overflow-hidden bg-[#161826]">
            <video
              ref={video}
              src="/lavori/nobi-hero.mp4"
              poster="/lavori/nobi-hero-poster.jpg"
              muted
              loop
              playsInline
              preload="none"
              aria-label="L'intro video di NOBI Suites"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <p className="label mt-4 leading-relaxed" data-rv>
            L&apos;intro · 30 secondi, generata e montata in casa, in due tagli:
            orizzontale e verticale per il telefono.
          </p>
        </div>

        <div className="md:col-span-5">
          <div data-frame className="relative aspect-[1400/788] overflow-hidden bg-[#161826]">
            {SLIDE.map(([src, alt], i) => (
              <Image
                key={src}
                src={src}
                alt={alt}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover transition-opacity duration-1000"
                style={{ opacity: slide === i ? 1 : 0 }}
              />
            ))}
          </div>
          <p className="label mt-4 leading-relaxed" data-rv>
            La presentazione per la proprietà · 30 slide
          </p>

          <div className="mt-8 grid grid-cols-7 gap-px border bg-[color:var(--line)]">
            {NOTTURNO.map(([nome, hex]) => (
              <div key={nome} className="bg-bg">
                <div className="aspect-[3/4]" style={{ background: hex }} />
                <div className="px-1.5 py-2">
                  <div className="truncate text-[10.5px] text-paper">{nome}</div>
                  <div className="truncate font-mono text-[9px] text-t3">{hex}</div>
                </div>
              </div>
            ))}
          </div>
          <p className="label mt-4 leading-relaxed" data-rv>
            Palette «Nocturne» · un solo carattere, tre pesi
          </p>
        </div>
      </div>
    </div>
  );
}

/* Parallasse leggera sugli elementi [data-par] di un riquadro (velocità in data-par). */
function useParallasse(radice: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = radice.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const tw = [...el.querySelectorAll<HTMLElement>("[data-par]")].map((n) => {
      const v = Number(n.dataset.par) || 4;
      return gsap.fromTo(
        n,
        { yPercent: v },
        {
          yPercent: -v,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
        }
      );
    });
    return () => tw.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); });
  }, [radice]);
}

/* ---- 01 · Ora --------------------------------------------------------------- */

const ORA = [
  ["/lavori/ora-oggi.jpg", "Oggi", "Ora, la schermata Oggi con il magazzino ai prezzi di vendita e il margine", 3],
  ["/lavori/ora-magazzino.jpg", "Magazzino", "Ora, il magazzino con le foto dei pezzi, il costo e il margine", 9],
  ["/lavori/ora-pezzo.jpg", "Il pezzo", "Ora, la scheda di un orologio con acquisto, vendita e giorni in magazzino", 5],
  ["/lavori/ora-consorzio.jpg", "Consorzio", "Ora, il Consorzio: gli annunci fra rivenditori", 11],
] as const;

function VisualeOra() {
  const radice = useRef<HTMLDivElement>(null);
  useParallasse(radice);
  return (
    <div ref={radice} className="relative mt-16">
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-4 md:pb-16">
        {ORA.map(([src, nome, alt, v], i) => (
          <figure key={src} className={i % 2 ? "md:mt-24" : ""}>
            <div data-par={v}>
              <Telefono>
                <div className="absolute inset-0 bg-[#0b0c0f]">
                  <Image src={src} alt={alt} fill sizes="(min-width: 768px) 22vw, 45vw" className="object-cover object-top" />
                </div>
              </Telefono>
              <figcaption className="label mt-4 flex items-center justify-between">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span className="text-paper">{nome}</span>
              </figcaption>
            </div>
          </figure>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
        <p className="label leading-relaxed md:col-span-5 md:col-start-2" data-rv>
          Nativa su iPhone, con Face ID e i colori di sistema. Le foto degli
          orologi nelle schermate sono di esempio.
        </p>
      </div>
    </div>
  );
}

/* ---- 02 · Cassa --------------------------------------------------------------- */

function VisualeCassa() {
  return (
    <>
      <div className="relative mt-16">
        <div data-frame className="relative">
          <BarraBrowser url="Cassa · banco touch, sede di prova" />
          <div className="relative aspect-[1920/1080] overflow-hidden bg-[#f3efe8]">
            <Image
              src="/lavori/cassa-banco.jpg"
              alt="Cassa, il banco: tasti della caffetteria a sinistra, a destra il conto con le sigarette esonerate e il resto a scontrino, e i tasti Carta e Contanti"
              fill
              sizes="(min-width: 768px) 90vw, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-12">
        <div className="flex flex-col justify-between gap-8 border bg-bg-2 p-8 sm:p-10 md:col-span-4">
          <div>
            <div className="label label-accent">Area riservata</div>
            <h4 className="display mt-5 text-[clamp(1.7rem,2.6vw,2.4rem)] text-paper">
              Cassa per Windows
            </h4>
            <p className="mt-4 text-[14px] leading-relaxed text-t2">
              L&apos;installatore per le postazioni della sede. Si scarica con la
              parola d&apos;ordine che diamo a chi lo installa, e poi si aggiorna
              da solo.
            </p>
          </div>
          <a href="/scarica" data-roll className="btn btn-accent self-start">
            Scarica Cassa
          </a>
        </div>
        <div className="md:col-span-8">
          <div data-frame className="relative">
            <BarraBrowser url="Cassa · ufficio · statistiche" />
            <div className="relative aspect-[1920/640] overflow-hidden bg-[#f3efe8]">
              <Image
                src="/lavori/cassa-statistiche.jpg"
                alt="Cassa, l'ufficio: le vendite del mese per area, con margine, scontrini e scontrino medio"
                fill
                sizes="(min-width: 768px) 60vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>
          <p className="label mt-4 leading-relaxed" data-rv>
            Dati di un bar tabacchi inventato, quello con cui si prova ogni tasto.
          </p>
        </div>
      </div>
    </>
  );
}

/* ---- 03 · We Are Savior --------------------------------------------------------- */

function VisualeSavior() {
  const { ref, attivo } = useInVista<HTMLDivElement>();
  const video = useRef<HTMLVideoElement>(null);
  const telefono = useTick(attivo, 3600, 2);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (attivo) v.play().catch(() => {});
    else v.pause();
  }, [attivo]);

  return (
    <div ref={ref} className="relative mt-16 grid grid-cols-1 items-end gap-6 md:grid-cols-12">
      <div className="md:col-span-9">
        <div data-frame className="relative aspect-video overflow-hidden bg-[#2f4bf5]">
          <video
            ref={video}
            src="/lavori/savior-motion.mp4"
            poster="/lavori/savior-motion-poster.jpg"
            muted
            loop
            playsInline
            preload="none"
            aria-label="Il video di We Are Savior: gli esperti giusti per la tua azienda, allo stesso tavolo"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <p className="label mt-4 leading-relaxed" data-rv>
          Il video · 20 secondi di motion design, ogni fotogramma scritto in codice
        </p>
      </div>
      <div className="relative mx-auto w-[62%] max-w-[260px] md:col-span-3 md:mb-[4.5rem] md:w-full">
        <Telefono>
          {[
            ["/lavori/savior-home.jpg", "We Are Savior su iPhone, la home con le richieste dell'impresa"],
            ["/lavori/savior-finanziamento.jpg", "We Are Savior su iPhone, le offerte delle banche per un finanziamento"],
          ].map(([src, alt], i) => (
            <Image
              key={src}
              src={src}
              alt={alt}
              fill
              sizes="260px"
              className="object-cover object-top transition-opacity duration-1000"
              style={{ opacity: telefono === i ? 1 : 0 }}
            />
          ))}
        </Telefono>
      </div>
    </div>
  );
}
