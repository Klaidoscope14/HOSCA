"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Search, Trophy } from "lucide-react";
import YoutubeSection from "@/components/YoutubeSection";
import { achievements, BAND_PERFORMANCE, overallStanding } from "@/data/achievements";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const featured = [
  {
    title: `${overallStanding.meet}: Overall ${overallStanding.rank} Rank`,
    description: `A significant performance among ${overallStanding.outOf} prestigious institutes.`,
    image: "/gallery/fest/IMG_20250208_223941.jpg",
    cta: "View Full Standings",
    href: "#all-wins",
  },
  {
    title: "Musical Arts Cup: Gold Medal",
    description: "Aria's stellar performances captivated the judges at Cult Meet 8.0.",
    image: "/ClubPages/Aria/Aria_1.jpg",
    cta: "Listen to the Band",
    href: "#performance",
  },
  {
    title: "Online Short Film Making: 6th Place",
    description: "A highly creative cinematic narrative from Pixxel.",
    image: "/ClubPages/Pixxel/Pixxel_3.jpg",
    cta: "Meet Pixxel",
    href: "/club/pixxel",
  },
];

function rankStyle(rank: number) {
  if (rank === 1) return "bg-amber-300 text-black";
  if (rank === 2) return "bg-zinc-200 text-black";
  if (rank === 3) return "bg-orange-400 text-black";
  return "bg-white/15 text-white";
}

export default function AchievementPage() {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState<"all" | number>("all");
  const listRef = useRef<HTMLDivElement>(null);

  const years = useMemo(() => [...new Set(achievements.map((a) => a.year))].sort((a, b) => b - a), []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return achievements
      .filter((a) => year === "all" || a.year === year)
      .filter((a) =>
        !q ||
        [a.event, a.club, a.meet, a.resultLabel, String(a.year)].some((f) => f.toLowerCase().includes(q)),
      )
      .sort((a, b) => b.year - a.year || (a.rank || 99) - (b.rank || 99));
  }, [query, year]);

  const podiumCount = (r: number) => achievements.filter((a) => a.rank === r).length;

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-[#07080b] text-white">
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(249,115,22,0.18),transparent_45%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-12 pt-10 sm:px-8 md:pt-16 lg:grid-cols-2 lg:pb-20">
          <motion.div {...fadeUp} className="relative z-10">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-orange-300">Unveiling Our Legacy</p>
            <h1 className="text-[clamp(2.75rem,10vw,6rem)] font-extrabold uppercase leading-[0.92] tracking-tight">
              HOSCA
              <br />
              Achievements
            </h1>
            <p className="mt-5 text-lg text-zinc-300 sm:text-xl">Celebrating Our Cultural &amp; Academic Wins</p>

            <form onSubmit={onSearch} className="mt-8 flex w-full max-w-md items-center gap-2 rounded-full border border-white/15 bg-white/5 p-1.5 pl-5">
              <Search className="h-4 w-4 shrink-0 text-zinc-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search our wins"
                aria-label="Search achievements"
                className="min-w-0 flex-1 bg-transparent text-base text-white placeholder:text-zinc-500 focus:outline-none"
              />
              <button type="submit" className="shrink-0 rounded-full bg-orange-500 px-5 py-2.5 text-sm font-semibold text-black hover:bg-orange-400">
                Search
              </button>
            </form>
          </motion.div>

          <motion.div {...fadeUp} className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl lg:aspect-[5/4]">
              <Image
                src="/gallery/fest/IMG20250209221311.jpg"
                alt="HOSCA performers on stage"
                fill
                priority
                quality={88}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            <a href="#milestones" className="absolute -bottom-5 right-4 hidden items-center gap-3 text-xs text-zinc-300 sm:flex">
              <span className="text-right leading-tight">
                Scroll down
                <br />
                to explore
              </span>
              <span className="flex h-11 w-7 items-center justify-center rounded-full border border-white/40">
                <ArrowDown className="h-4 w-4 animate-bounce" />
              </span>
            </a>
          </motion.div>
        </div>

        {/* quick stats */}
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-5 pb-12 sm:grid-cols-4 sm:px-8">
          {[
            { label: "Overall rank", value: overallStanding.rank },
            { label: "Gold / 1st", value: podiumCount(1) },
            { label: "Silver / 2nd", value: podiumCount(2) },
            { label: "Bronze / 3rd", value: podiumCount(3) },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-center">
              <p className="text-3xl font-bold text-orange-400 sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-zinc-300">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- FEATURED ---------------- */}
      <section id="milestones" className="scroll-mt-20 bg-[#0c0d11] px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <motion.h2 {...fadeUp} className="mb-10 max-w-md text-3xl font-bold leading-tight sm:text-4xl">
            Top Milestones &amp; Featured Wins
          </motion.h2>
          <div className="grid gap-5 md:grid-cols-3">
            {featured.map((f) => (
              <motion.article key={f.title} {...fadeUp} className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#15161b]">
                <div className="relative aspect-[4/3]">
                  <Image src={f.image} alt={f.title} fill quality={85} sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-bold leading-snug text-white">{f.title}</h3>
                  <p className="mt-2 flex-1 text-zinc-300">{f.description}</p>
                  <Link
                    href={f.href}
                    className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-zinc-200"
                  >
                    {f.cta} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- ALL WINS (equal boxes) ---------------- */}
      <section id="all-wins" ref={listRef} className="scroll-mt-20 px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-bold sm:text-4xl">Every Win, Year by Year</h2>
              <p className="mt-2 text-zinc-400">Results from the Inter IIT Cultural Meets and inter-college fests.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(["all", ...years] as const).map((y) => (
                <button
                  key={y}
                  type="button"
                  onClick={() => setYear(y)}
                  aria-pressed={year === y}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    year === y ? "border-orange-500 bg-orange-500 text-black" : "border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10"
                  }`}
                >
                  {y === "all" ? "All years" : y}
                </button>
              ))}
            </div>
          </div>

          {results.length === 0 ? (
            <p className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-center text-zinc-300">
              No wins match “{query}”. Try a club name, event or year.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((a) => (
                <article key={a.id} className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#121318]">
                  <div className="relative aspect-[16/10]">
                    <Image src={a.image} alt={a.event} fill quality={85} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
                    <span className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${rankStyle(a.rank)}`}>
                      <Trophy className="h-3.5 w-3.5" /> {a.resultLabel}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-300">
                      {a.club} · {a.year}
                    </p>
                    <h3 className="mt-2 text-xl font-bold leading-snug text-white">{a.event}</h3>
                    <p className="mt-2 flex-1 text-sm text-zinc-300">{a.description}</p>
                    <p className="mt-4 text-xs text-zinc-500">{a.meet}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ---------------- BAND PERFORMANCE ---------------- */}
      <div id="performance" className="scroll-mt-20 border-t border-white/10 bg-[#0c0d11]">
        <YoutubeSection videoId={BAND_PERFORMANCE.videoId} title={BAND_PERFORMANCE.title} />
      </div>
    </div>
  );
}
