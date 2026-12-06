"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, CalendarDays, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";

type HoscaEvent = {
  id: string;
  title: string;
  tag: string;
  date: string;
  location: string;
  summary: string;
  description: string;
  images: string[];
};

const events: HoscaEvent[] = [
  {
    id: "anwesha",
    title: "Anwesha",
    tag: "Annual Techno-Cultural Fest",
    date: "February 7–9, 2025",
    location: "IIT Patna Campus",
    summary: "East India's much-awaited techno-cultural extravaganza.",
    description:
      "Anwesha, the annual techno-cultural extravaganza of IIT Patna, brings together innovation, performance, design, and campus energy in one of East India's most anticipated student festivals.",
    images: [
      "/events/anwesha/IMG_20250208_223941.jpg",
      "/events/anwesha/IMG20250208185823.jpg",
      "/events/anwesha/IMG20250208225814.jpg",
      "/events/anwesha/IMG20250209210029.jpg",
      "/events/anwesha/b.jpg",
    ],
  },
  {
    id: "reverberance",
    title: "Reverberance",
    tag: "Inter-Year Cultural Tournament",
    date: "October 26–31, 2024",
    location: "IIT Patna Campus",
    summary: "A Diwali-season battle of light, tradition and creativity.",
    description:
      "Reverberance transforms the Diwali season into an inter-year cultural tournament filled with light, tradition, and fierce creative expression across the IIT Patna campus.",
    images: [
      "/events/reverberance/45761428_1923729217747212_3862406545320968192_n.jpg",
      "/events/reverberance/1412367_616054415103208_2119809909_o.jpg",
    ],
  },
  {
    id: "nebula",
    title: "Nebula",
    tag: "Freshers' Welcome",
    date: "August 25, 2024",
    location: "IIT Patna Auditorium",
    summary: "The first night of campus life, on stage.",
    description:
      "Nebula, the annual freshers' welcome, introduces incoming students to the cultural heartbeat of the institute through performances, interaction, and a celebratory first-night atmosphere.",
    images: ["/events/nebula/_DSC7630.JPG", "/events/nebula/_DSC7649.JPG", "/events/nebula/_DSC7782.JPG"],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

type Lightbox = { event: HoscaEvent; index: number } | null;

function EventMeta({ event, className = "" }: { event: HoscaEvent; className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-300 ${className}`}>
      <span className="inline-flex items-center gap-2">
        <CalendarDays className="h-4 w-4 text-orange-400" />
        {event.date}
      </span>
      <span className="inline-flex items-center gap-2">
        <MapPin className="h-4 w-4 text-orange-400" />
        {event.location}
      </span>
    </div>
  );
}

export default function EventsPage() {
  const [lightbox, setLightbox] = useState<Lightbox>(null);

  const step = (dir: 1 | -1) =>
    setLightbox((lb) => (lb ? { ...lb, index: (lb.index + dir + lb.event.images.length) % lb.event.images.length } : lb));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = lightbox ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  return (
    <div className="min-h-screen bg-[#07080b] text-white">
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(249,115,22,0.18),transparent_45%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-12 pt-10 sm:px-8 md:pt-16 lg:grid-cols-2 lg:pb-20">
          <motion.div {...fadeUp} className="relative z-10">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-orange-300">The HOSCA Calendar</p>
            <h1 className="text-[clamp(2.75rem,10vw,6rem)] font-extrabold uppercase leading-[0.92] tracking-tight">
              HOSCA
              <br />
              Events
            </h1>
            <p className="mt-5 max-w-lg text-lg text-zinc-300 sm:text-xl">
              Fests, tournaments and celebrations that keep the campus buzzing all year round.
            </p>
            <a
              href="#signature"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-orange-400 sm:text-base"
            >
              Explore the Fests <ArrowDown className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.div {...fadeUp} className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl lg:aspect-[5/4]">
              <Image
                src="/events/anwesha/IMG20250208225814.jpg"
                alt="Anwesha night at IIT Patna"
                fill
                priority
                quality={88}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <p className="absolute bottom-4 left-5 text-sm font-semibold uppercase tracking-[0.2em] text-white">Anwesha 2025</p>
            </div>
          </motion.div>
        </div>

      </section>

      {/* ---------------- SIGNATURE FESTS (equal cards) ---------------- */}
      <section id="signature" className="scroll-mt-20 bg-[#0c0d11] px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <motion.h2 {...fadeUp} className="mb-10 max-w-md text-3xl font-bold leading-tight sm:text-4xl">
            Signature Fests &amp; Celebrations
          </motion.h2>
          <div className="grid gap-5 md:grid-cols-3">
            {events.map((e) => (
              <motion.article key={e.id} {...fadeUp} className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#15161b]">
                <div className="relative aspect-[4/3]">
                  <Image src={e.images[0]} alt={e.title} fill quality={85} sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                  <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                    {e.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-2xl font-bold text-white">{e.title}</h3>
                  <p className="mt-1 text-sm font-medium text-orange-300">{e.date}</p>
                  <p className="mt-3 flex-1 text-zinc-300">{e.summary}</p>
                  <a
                    href={`#${e.id}`}
                    className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-zinc-200"
                  >
                    See Details <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- EVENT DETAILS ---------------- */}
      {events.map((e, i) => (
        <section
          key={e.id}
          id={e.id}
          className={`scroll-mt-20 px-5 py-16 sm:px-8 md:py-20 ${i % 2 ? "bg-[#0c0d11]" : ""}`}
        >
          <div className="mx-auto max-w-7xl">
            <motion.div {...fadeUp} className="mb-8 grid gap-6 lg:grid-cols-2 lg:items-end">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-orange-400">
                  {String(i + 1).padStart(2, "0")} · {e.tag}
                </p>
                <h2 className="text-4xl font-extrabold uppercase tracking-tight sm:text-5xl">{e.title}</h2>
                <EventMeta event={e} className="mt-4" />
              </div>
              <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">{e.description}</p>
            </motion.div>

            {/* photo grid: first image large, the rest beside/below */}
            <div className="grid auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[240px] md:grid-cols-4 md:gap-4">
              {e.images.map((src, idx) => (
                <motion.button
                  key={src}
                  {...fadeUp}
                  type="button"
                  onClick={() => setLightbox({ event: e, index: idx })}
                  aria-label={`Open ${e.title} photo ${idx + 1}`}
                  className={`group relative overflow-hidden rounded-2xl bg-zinc-900 ${
                    idx === 0 || e.images.length === 2
                      ? "col-span-2 row-span-2"
                      : e.images.length === 3
                        ? "md:row-span-2"
                        : ""
                  }`}
                >
                  <Image
                    src={src}
                    alt={`${e.title} photo ${idx + 1}`}
                    fill
                    quality={85}
                    sizes={idx === 0 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/20" />
                </motion.button>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* ---------------- CTA ---------------- */}
      <section className="border-t border-white/10 px-5 py-16 text-center sm:px-8">
        <h2 className="text-3xl font-bold sm:text-4xl">Want to See More?</h2>
        <p className="mx-auto mt-3 max-w-xl text-zinc-300">The full photo archive from our fests and clubs lives in the gallery.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/gallery" className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 font-semibold text-black hover:bg-orange-400">
            Open the Gallery <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/achievement" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-semibold text-white hover:border-white/50">
            Our Achievements
          </Link>
        </div>
      </section>

      {/* ---------------- LIGHTBOX ---------------- */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-6"
            onClick={() => setLightbox(null)}
          >
            <div className="relative flex max-h-full w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0d]" onClick={(ev) => ev.stopPropagation()}>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close photo"
                className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="relative min-h-0 flex-1">
                <Image
                  src={lightbox.event.images[lightbox.index]}
                  alt={`${lightbox.event.title} photo ${lightbox.index + 1}`}
                  width={1800}
                  height={1200}
                  quality={90}
                  sizes="100vw"
                  className="mx-auto h-auto max-h-[72vh] w-auto max-w-full object-contain"
                />
                {lightbox.event.images.length > 1 && (
                  <>
                    <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white hover:bg-white/20">
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                    <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white hover:bg-white/20">
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </>
                )}
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-white/10 px-5 py-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">{lightbox.event.tag}</p>
                  <h3 className="mt-1 text-xl font-semibold text-white">{lightbox.event.title}</h3>
                </div>
                <p className="text-sm text-zinc-400">
                  {lightbox.index + 1} / {lightbox.event.images.length}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
