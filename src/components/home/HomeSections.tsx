"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Trophy } from "lucide-react";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { overallStanding, podium, type Achievement } from "@/data/achievements";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

function CTA({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-orange-400 sm:text-base"
    >
      {children}
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
    </Link>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-orange-400 sm:text-sm">{children}</p>;
}

/* ---------------- 1. What is HOSCA ---------------- */
export function AboutHosca() {
  const socials = [
    { icon: FaInstagram, url: "https://www.instagram.com/iitpatna_hosca/", label: "Instagram" },
    { icon: FaYoutube, url: "https://www.youtube.com/user/CULTatIITP", label: "YouTube" },
    { icon: FaFacebook, url: "https://www.facebook.com/hosca.iitp", label: "Facebook" },
  ];
  return (
    <section id="about-hosca" className="scroll-mt-20 px-5 py-16 sm:px-8 md:py-24">
      <motion.div {...fadeUp} className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <Image src="/home/hosca.png" alt="HOSCA" width={88} height={88} className="mb-6 h-20 w-20 object-contain" />
        <Eyebrow>IIT Patna Gymkhana</Eyebrow>
        <h2 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
          The Cultural Heartbeat of IIT Patna
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
          HOSCA, the House of Socio-Cultural Affairs, is the cultural wing of the IIT Patna Gymkhana. It brings together
          13 student-run clubs, campus-wide fests and our Inter-IIT contingent under one roof.
        </p>
        <div className="mt-8 flex gap-4">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xl text-zinc-200 transition hover:border-orange-400 hover:text-orange-300"
            >
              <s.icon />
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/* ---------------- 2. Inter-IIT summary ---------------- */
const MEDALS: { rank: 1 | 2 | 3; title: string; color: string; ring: string }[] = [
  { rank: 1, title: "First Place", color: "text-amber-300", ring: "border-amber-300/40 bg-amber-300/10" },
  { rank: 2, title: "Second Place", color: "text-zinc-200", ring: "border-zinc-300/40 bg-zinc-300/10" },
  { rank: 3, title: "Third Place", color: "text-orange-300", ring: "border-orange-400/40 bg-orange-400/10" },
];

function PodiumColumn({ title, color, ring, items }: { title: string; color: string; ring: string; items: Achievement[] }) {
  const cover = items[0]?.image;
  return (
    <motion.div {...fadeUp} className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04]">
      {cover && (
        <div className="relative aspect-[16/10] w-full">
          <Image src={cover} alt={title} fill sizes="(max-width: 768px) 100vw, 33vw" quality={85} className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070c] via-[#05070c]/30 to-transparent" />
          <span className={`absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-semibold backdrop-blur-md ${ring} ${color}`}>
            <Trophy className="h-4 w-4" /> {title}
          </span>
        </div>
      )}
      <ul className="space-y-3 p-5">
        {items.map((a) => (
          <li key={a.id} className="flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold text-white">{a.event}</p>
              <p className="text-sm text-zinc-400">{a.club}</p>
            </div>
            <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium text-zinc-200">{a.year}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function InterIITSummary() {
  return (
    <section id="inter-iit" className="scroll-mt-20 border-y border-white/10 bg-[#06080e] px-5 py-16 sm:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div {...fadeUp} className="mb-12 grid items-end gap-8 lg:grid-cols-2">
          <div>
            <Eyebrow>Inter-IIT Cultural Meet</Eyebrow>
            <h2 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
              Competing With the Best in the Country
            </h2>
          </div>
          <div className="flex items-center gap-6 rounded-3xl border border-orange-500/30 bg-orange-500/10 p-6">
            <p className="font-display text-6xl font-bold text-orange-400 sm:text-7xl">{overallStanding.rank}</p>
            <p className="text-base leading-snug text-zinc-200 sm:text-lg">
              Overall rank among {overallStanding.outOf} IITs at {overallStanding.meet} ({overallStanding.year})
            </p>
          </div>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-3">
          {MEDALS.map((m) => (
            <PodiumColumn key={m.rank} title={m.title} color={m.color} ring={m.ring} items={podium(m.rank)} />
          ))}
        </div>

        <motion.div {...fadeUp} className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-zinc-400">Year-wise results, rankings and performances are on the Achievements page.</p>
          <CTA href="/achievement">See All Achievements</CTA>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- 3. Clubs teaser ---------------- */
const CLUB_LOGOS = [
  "/ClubLogo/yavanika.png",
  "/ClubLogo/exousia.jpg",
  "/ClubLogo/aria.jpg",
  "/ClubLogo/std.png",
  "/ClubLogo/Pixxel.jpeg",
  "/ClubLogo/hoot.jpg",
  "/ClubLogo/quiz.jpg",
  "/ClubLogo/syahi.jpg",
  "/ClubLogo/epicurean.png",
  "/ClubLogo/Vincetroke.jpg",
  "/ClubLogo/anime.png",
  "/ClubLogo/Hexachrome.jpg",
  "/ClubLogo/ikkatt.png",
];

export function ClubsTeaser() {
  const track = [...CLUB_LOGOS, ...CLUB_LOGOS];
  return (
    <section className="py-16 md:py-24">
      <motion.div {...fadeUp} className="mx-auto mb-10 max-w-3xl px-5 text-center sm:px-8">
        <Eyebrow>13 Clubs, One House</Eyebrow>
        <h2 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl">Find Your Stage</h2>
        <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
          Dance, drama, music, quizzing, art, fashion, comedy and more. There&apos;s a club for every kind of creative at
          IIT Patna.
        </p>
      </motion.div>
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-reel-rtl flex w-max gap-4 sm:gap-6" style={{ animationDuration: "45s" }}>
          {track.map((src, i) => (
            <div key={`${src}-${i}`} className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-white sm:h-28 sm:w-28">
              <Image src={src} alt="" fill sizes="112px" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-10 flex justify-center px-5">
        <CTA href="/club">Explore the Clubs</CTA>
      </div>
    </section>
  );
}

/* ---------------- 4. Events teaser ---------------- */
const EVENT_IMAGES = [
  { src: "/gallery/fest/reverb1.jpg", alt: "Reverberance" },
  { src: "/gallery/fest/IMG_20250208_223941.jpg", alt: "Anwesha night" },
  { src: "/gallery/fest/DSC_8732.JPG", alt: "Campus celebration" },
];

export function EventsTeaser() {
  return (
    <section className="border-t border-white/10 bg-[#06080e] px-5 py-16 sm:px-8 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <motion.div {...fadeUp}>
          <Eyebrow>Fests &amp; Events</Eyebrow>
          <h2 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
            A Campus That Never Stops Celebrating
          </h2>
          <p className="mt-6 text-base leading-relaxed text-zinc-300 sm:text-lg">
            HOSCA runs fun fests through the semester to give students a break from academics. They make the campus one of
            the liveliest event hubs in Patna, with top artists, singers, bands and even well-known actors performing here.
          </p>
          <div className="mt-8">
            <CTA href="/events">Learn More on the Events Page</CTA>
          </div>
        </motion.div>
        <motion.div {...fadeUp} className="grid grid-cols-2 gap-3 sm:gap-4">
          <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-2xl">
            <Image src={EVENT_IMAGES[0].src} alt={EVENT_IMAGES[0].alt} fill sizes="(max-width: 1024px) 100vw, 50vw" quality={85} className="object-cover" />
          </div>
          {EVENT_IMAGES.slice(1).map((img) => (
            <div key={img.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src={img.src} alt={img.alt} fill sizes="(max-width: 1024px) 50vw, 25vw" quality={85} className="object-cover" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
