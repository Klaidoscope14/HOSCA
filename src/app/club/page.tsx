"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { StarrySkyBackdrop } from "@/components/StarrySkyBackdrop";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

type Club = {
  name: string;
  slug: string;
  logo: string;
  description: string;
  glow: string;
  glowRgb: string;
  photos: [string, string, string];
  facebook?: string;
  instagram?: string;
  youtube?: string;
};

const clubs: Club[] = [
  {
    name: "Pixxel",
    slug: "pixxel",
    logo: "/ClubLogo/Pixxel.jpeg",
    description: "Photography and visual storytelling that frame every memory.",
    glow: "rgba(56,189,248,0.55)",
    glowRgb: "56,189,248",
    photos: [
      "/ClubPages/Pixxel/1000062866.jpg",
      "/ClubPages/Pixxel/1000062867.jpg",
      "/ClubPages/Pixxel/1000125976.jpg",
    ],
    facebook: "https://www.facebook.com/pixxeliitp/",
    instagram: "https://www.instagram.com/pixxel_iitp/?hl=en",
  },
  {
    name: "Yavanika",
    slug: "yavanika",
    logo: "/ClubLogo/yavanika.png",
    description: "Dramatics, stagecraft, and performances that own the spotlight.",
    glow: "rgba(244,114,182,0.55)",
    glowRgb: "244,114,182",
    photos: [
      "/ClubPages/Yavanika/Picture1.jpg",
      "/ClubPages/Yavanika/Picture10.jpg",
      "/ClubPages/Yavanika/Picture11.jpg",
    ],
    facebook: "https://www.facebook.com/yavanika.iitp/",
    instagram: "https://www.instagram.com/yavanika_iitp/?hl=en",
  },
  {
    name: "Exousia",
    slug: "exousia",
    logo: "/ClubLogo/exousia.jpg",
    description: "The dance collective bringing rhythm, energy, and stage presence.",
    glow: "rgba(250,204,21,0.55)",
    glowRgb: "250,204,21",
    photos: [
      "/ClubPages/Exousia/IMG-20250613-WA0026.jpg",
      "/ClubPages/Exousia/IMG-20250613-WA0027.jpg",
      "/ClubPages/Exousia/IMG-20250613-WA0029.jpg",
    ],
    facebook: "https://www.facebook.com/DanceClubIITPatna/",
    instagram: "https://www.instagram.com/exousia_iitp/",
  },
  {
    name: "STD",
    slug: "std",
    logo: "/ClubLogo/std.png",
    description: "Stand-up, wit, and the funniest stories from campus life.",
    glow: "rgba(168,85,247,0.55)",
    glowRgb: "168,85,247",
    photos: [
      "/ClubPages/STD/IMG-20240810-WA0024.jpg",
      "/ClubPages/STD/IMG-20250614-WA0006.jpg",
      "/ClubPages/STD/IMG-20250614-WA0011.jpg",
    ],
    instagram: "https://www.instagram.com/standup_club.iitp/",
  },
  {
    name: "HOOT",
    slug: "hoot",
    logo: "/ClubLogo/hoot.jpg",
    description: "Debate, JAM, MUN, and a home for voices with conviction.",
    glow: "rgba(168,85,247,0.55)",
    glowRgb: "168,85,247",
    photos: [
      "/ClubPages/HOOT/HOOT1.jpg",
      "/ClubPages/HOOT/HOOT10.jpg",
      "/ClubPages/HOOT/HOOT11.jpg",
    ],
    facebook: "https://www.facebook.com/hootiitp/",
    instagram: "https://www.instagram.com/hoot.iitp/",
  },
  {
    name: "Vincetroke",
    slug: "vincetroke",
    logo: "/ClubLogo/Vincetroke.jpg",
    description: "Painting, sketching, and visual art with bold expression.",
    glow: "rgba(236,72,153,0.55)",
    glowRgb: "236,72,153",
    photos: [
      "/ClubPages/Vincetroke/im 1.jpg",
      "/ClubPages/Vincetroke/im 2.jpg",
      "/ClubPages/Vincetroke/im 3.jpg",
    ],
    facebook: "https://www.facebook.com/vincetroke.iitp/community/",
    instagram: "https://www.instagram.com/vincetroke.iitp/",
  },
  {
    name: "HexaChrome",
    slug: "hexachrome",
    logo: "/ClubLogo/Hexachrome.jpg",
    description: "Puzzles, problem-solving, and a playground for sharp minds.",
    glow: "rgba(99,102,241,0.55)",
    glowRgb: "99,102,241",
    photos: [
      "/ClubPages/Hexachrome/IMG-20241018-WA0058.jpg",
      "/ClubPages/Hexachrome/IMG-20241018-WA0060.jpg",
      "/ClubPages/Hexachrome/IMG-20241018-WA0062.jpg",
    ],
    instagram: "https://www.instagram.com/hexachrome_iitp/",
  },
  {
    name: "Aria",
    slug: "aria",
    logo: "/ClubLogo/aria.jpg",
    description: "Music, vocals, bands, and sonic experiences across campus.",
    glow: "rgba(59,130,246,0.55)",
    glowRgb: "59,130,246",
    photos: [
      "/ClubPages/Aria/IMG-20250210-WA0018.jpg",
      "/ClubPages/Aria/IMG-20250614-WA0107.jpg",
      "/ClubPages/Aria/IMG-20250614-WA0108.jpg",
    ],
    facebook: "https://www.facebook.com/musicclubiitpatna/",
    instagram: "https://www.instagram.com/aria_iitp/",
    youtube: "https://www.youtube.com/@musicclubiitpatna",
  },
  {
    name: "Quiz Club",
    slug: "quiz",
    logo: "/ClubLogo/quiz.jpg",
    description: "Curiosity, knowledge, and high-voltage quizzing culture.",
    glow: "rgba(34,197,94,0.55)",
    glowRgb: "34,197,94",
    photos: [
      "/ClubPages/QC/WhatsApp Image 2025-06-14 at 16.06.00.jpeg",
      "/ClubPages/QC/WhatsApp Image 2025-06-14 at 16.06.01.jpeg",
      "/ClubPages/QC/WhatsApp Image 2025-06-14 at 16.08.13.jpeg",
    ],
    facebook: "https://www.facebook.com/quizclubTO/",
    instagram: "https://www.instagram.com/qc_iitp/",
  },
  {
    name: "Syahi",
    slug: "syahi",
    logo: "/ClubLogo/syahi.jpg",
    description: "Poetry, prose, spoken word, and writing with a strong voice.",
    glow: "rgba(248,113,113,0.55)",
    glowRgb: "248,113,113",
    photos: [
      "/ClubPages/Syahi/Syahi-1.JPG",
      "/ClubPages/Syahi/Syahi-2.JPG",
      "/ClubPages/Syahi/Syahi-3.JPG",
    ],
  },
  {
    name: "Epicurean",
    slug: "epicurean",
    logo: "/ClubLogo/epicurean.png",
    description: "Culinary creativity, flavor, and hands-on food culture.",
    glow: "rgba(234,179,8,0.55)",
    glowRgb: "234,179,8",
    photos: [
      "/ClubPages/Epicurean/IMG-20250126-WA0040.jpg",
      "/ClubPages/Epicurean/IMG-20250126-WA0042.jpg",
      "/ClubPages/Epicurean/IMG-20250126-WA0045.jpg",
    ],
    instagram: "https://www.instagram.com/culinary_club_iitpatna/",
  },
  {
    name: "Anime Club",
    slug: "anime",
    logo: "/ClubLogo/anime.png",
    description: "Screenings, fandom, cosplay, and a shared love for anime.",
    glow: "rgba(14,165,233,0.55)",
    glowRgb: "14,165,233",
    photos: [
      "/ClubPages/Anime-club/1.jpg",
      "/ClubPages/Anime-club/10.jpg",
      "/ClubPages/Anime-club/11.jpg",
    ],
    instagram: "https://www.instagram.com/animeclub_iitp/",
  },
  {
    name: "Ikkatt",
    slug: "ikkatt",
    logo: "/ClubLogo/ikkatt.png",
    description: "Fashion, styling, and design-led expression on and off stage.",
    glow: "rgba(217,70,239,0.55)",
    glowRgb: "217,70,239",
    photos: [
      "/ClubPages/Ikkatt/ikkat1.jpg",
      "/ClubPages/Ikkatt/ikkat2.jpg",
      "/ClubPages/Ikkatt/ikkat3.jpg",
    ],
    instagram: "https://www.instagram.com/ikkatt_iitp/",
  },
];

// ── Arc geometry constants ──────────────────────────────────────────
// The virtual circle's center is off-screen to the LEFT. Logos sit on
// its RIGHT edge, so the active item bulges rightward and the neighbours
// curve back to the left (matching the reference dial).
const ARC_R = 520;          // radius of the virtual circle
const ACTIVE_X = 150;       // x of the active (rightmost / bulging) logo
const ARC_STEP_DEG = 9.5;   // degrees between consecutive clubs (tighter)
const DIAL_W = 330;         // dial panel width
const DIAL_H = 1040;        // fixed SVG height for the glowing arc
const LOGO_SIZE = 78;       // base logo box size in px
const ACTIVE_BOOST = 1.32;  // active logo scale multiplier
const MAX_VISIBLE = 4;      // show ±4 clubs around active
const CX = ACTIVE_X - ARC_R; // circle centre x (off-screen left)

function arcPos(offset: number) {
  const rad = (offset * ARC_STEP_DEG * Math.PI) / 180;
  return {
    x: ACTIVE_X - ARC_R * (1 - Math.cos(rad)),
    yFromCenter: ARC_R * Math.sin(rad),
  };
}

export default function ClubsPage() {
  const [activeIndex, setActiveIndex] = useState(3);
  const [animKey, setAnimKey] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(activeIndex);
  const wheelLock = useRef(false);

  // keep a ref in sync so the wheel handler reads the latest index
  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const go = useCallback((dir: 1 | -1) => {
    setActiveIndex((i) => {
      const next = Math.min(Math.max(i + dir, 0), clubs.length - 1);
      if (next !== i) setAnimKey((k) => k + 1);
      return next;
    });
  }, []);

  // Scroll-hijack: wheel anywhere on the page drives the dial (throttled).
  // The page only scrolls to the footer once the last club is reached,
  // and only scrolls back up past the section once the first club is reached.
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      const section = sectionRef.current;
      if (!section) return;

      const r = section.getBoundingClientRect();
      // Is the clubs section currently filling the viewport (pinned)?
      const covering = r.top <= 80 && r.bottom >= window.innerHeight - 6;
      if (!covering) return; // footer/top showing → let the page scroll normally

      const dir: 1 | -1 = e.deltaY > 0 ? 1 : -1;
      const idx = activeIndexRef.current;
      const atEnd = idx >= clubs.length - 1;
      const atStart = idx <= 0;

      // At an edge and pushing further → release to normal page scroll
      if ((dir === 1 && atEnd) || (dir === -1 && atStart)) return;

      // Otherwise capture the scroll and step the dial (throttled)
      e.preventDefault();
      if (wheelLock.current || Math.abs(e.deltaY) < 4) return;
      wheelLock.current = true;
      go(dir);
      window.setTimeout(() => {
        wheelLock.current = false;
      }, 300); // cooldown → limits how fast clubs can be cycled
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [go]);

  // Arrow keys anywhere on page
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") go(1);
      if (e.key === "ArrowUp") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const active = clubs[activeIndex];

  return (
    <div ref={sectionRef} className="relative h-screen overflow-hidden bg-[#02040a] text-white select-none">
      <StarrySkyBackdrop particleQuantity={90} />

      {/* dynamic ambient glow tied to active club */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 50% 60% at 25% 50%, rgba(${active.glowRgb},0.09) 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 flex h-full">

        {/* ── LEFT: Arc Dial ─────────────────────────────────────────── */}
        <div
          className="relative flex-none overflow-hidden"
          style={{ width: DIAL_W }}
        >
          {/* Glowing arc line — an SVG circle stroked with an amber→club-colour
              gradient plus a blurred copy underneath for the bloom. */}
          <svg
            className="pointer-events-none absolute"
            width={DIAL_W + 400}
            height={DIAL_H}
            style={{ left: 0, top: "50%", transform: "translateY(-50%)" }}
          >
            <defs>
              <linearGradient id="arcGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(212,160,23,0.15)" />
                <stop offset="30%" stopColor="rgba(212,160,23,0.75)" />
                <stop offset="50%" stopColor={`rgba(${active.glowRgb},1)`} />
                <stop offset="70%" stopColor="rgba(212,160,23,0.75)" />
                <stop offset="100%" stopColor="rgba(212,160,23,0.15)" />
              </linearGradient>
              <filter id="arcBlur" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="7" />
              </filter>
            </defs>
            {/* soft outer glow */}
            <circle
              cx={CX}
              cy={DIAL_H / 2}
              r={ARC_R}
              fill="none"
              stroke="url(#arcGrad)"
              strokeWidth={6}
              filter="url(#arcBlur)"
              opacity={0.9}
            />
            {/* crisp bright line */}
            <circle
              cx={CX}
              cy={DIAL_H / 2}
              r={ARC_R}
              fill="none"
              stroke="url(#arcGrad)"
              strokeWidth={2.5}
            />
            {/* faint outer companion ring */}
            <circle
              cx={CX}
              cy={DIAL_H / 2}
              r={ARC_R + 46}
              fill="none"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth={1}
            />
          </svg>

          {/* Club logos arranged on the arc */}
          {clubs.map((club, i) => {
            const offset = i - activeIndex;
            const absOffset = Math.abs(offset);
            if (absOffset > MAX_VISIBLE) return null;

            const { x, yFromCenter } = arcPos(offset);
            const isActive = i === activeIndex;
            const scale = isActive
              ? ACTIVE_BOOST
              : Math.max(0.5, 1 - absOffset * 0.12);
            const opacity = Math.max(0.12, 1 - absOffset * 0.2);
            const logoSize = Math.round(LOGO_SIZE * scale);

            return (
              <button
                key={club.slug}
                onClick={() => { setActiveIndex(i); setAnimKey((k) => k + 1); }}
                className="absolute focus:outline-none"
                style={{
                  left: x - logoSize / 2,
                  top: "50%",
                  transform: `translateY(calc(-50% + ${yFromCenter}px))`,
                  transition: "left 0.42s cubic-bezier(0.25,0.46,0.45,0.94), transform 0.42s cubic-bezier(0.25,0.46,0.45,0.94), opacity 0.42s ease, width 0.42s ease, height 0.42s ease",
                  opacity,
                  zIndex: isActive ? 20 : 10 - absOffset,
                  width: logoSize,
                  height: logoSize,
                }}
              >
                <div
                  className="relative w-full h-full overflow-hidden"
                  style={{
                    borderRadius: 18,
                    border: isActive
                      ? `2.5px solid rgba(${active.glowRgb},0.95)`
                      : "1.5px solid rgba(255,255,255,0.2)",
                    boxShadow: isActive
                      ? `0 0 30px 6px rgba(${active.glowRgb},0.6), 0 0 70px 14px rgba(${active.glowRgb},0.25), inset 0 0 16px rgba(${active.glowRgb},0.12)`
                      : "0 4px 14px rgba(0,0,0,0.45)",
                    transition: "border 0.42s ease, box-shadow 0.42s ease",
                  }}
                >
                  <Image
                    src={club.logo}
                    alt={club.name}
                    fill
                    sizes={`${LOGO_SIZE}px`}
                    className="object-cover"
                  />
                  {isActive && (
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `radial-gradient(circle at center, rgba(${active.glowRgb},0.22), transparent 65%)`,
                      }}
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* ── CENTER: Club info ──────────────────────────────────────── */}
        <div className="flex flex-1 flex-col justify-center items-start pl-6 lg:pl-10 pr-6">
          <div
            key={animKey}
            style={{ animation: "fadeSlideIn 0.38s ease forwards" }}
            className="flex flex-col items-start text-left gap-6 max-w-lg"
          >
            {/* Big club name */}
            <h1
              className="font-black tracking-tight leading-none"
              style={{
                fontSize: "clamp(4rem, 8vw, 7.5rem)",
                textShadow: `0 0 80px rgba(${active.glowRgb},0.7), 0 0 160px rgba(${active.glowRgb},0.3)`,
                color: "white",
              }}
            >
              {active.name}
            </h1>

            {/* Description — large and readable */}
            <p
              className="text-slate-300 font-light leading-relaxed max-w-md"
              style={{ fontSize: "clamp(1.05rem, 1.6vw, 1.35rem)" }}
            >
              {active.description}
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-4">
              {active.instagram && (
                <SocialBtn href={active.instagram} label="Instagram" rgb={active.glowRgb}>
                  <FaInstagram className="w-5 h-5" />
                </SocialBtn>
              )}
              {active.facebook && (
                <SocialBtn href={active.facebook} label="Facebook" rgb={active.glowRgb}>
                  <FaFacebookF className="w-5 h-5" />
                </SocialBtn>
              )}
              {active.youtube && (
                <SocialBtn href={active.youtube} label="YouTube" rgb={active.glowRgb}>
                  <FaYoutube className="w-5 h-5" />
                </SocialBtn>
              )}
            </div>

            <Link
              href={`/club/${active.slug}`}
              className="inline-flex items-center gap-2 rounded-full px-7 py-3 text-base font-semibold text-white border transition-all duration-300 hover:scale-105 active:scale-95"
              style={{
                borderColor: `rgba(${active.glowRgb},0.55)`,
                background: `rgba(${active.glowRgb},0.12)`,
                boxShadow: `0 0 28px rgba(${active.glowRgb},0.22)`,
              }}
            >
              Explore Club <span className="opacity-60">→</span>
            </Link>
          </div>
        </div>

        {/* ── RIGHT: 3 stacked photos (not flush to edge) ───────────── */}
        <div
          key={`photos-${animKey}`}
          className="flex-none flex flex-col"
          style={{
            width: 252,
            marginRight: 190,        // larger gap → photos sit mid-right, not flush
            gap: 3,
            animation: "fadeIn 0.5s ease forwards",
          }}
        >
          {active.photos.map((src, idx) => (
            <div
              key={idx}
              className="relative flex-1 overflow-hidden"
              style={{
                borderRadius: idx === 0 ? "0 0 0 0" : undefined,
              }}
            >
              <Image
                src={src}
                alt={`${active.name} photo ${idx + 1}`}
                fill
                sizes="252px"
                className="object-cover"
                style={{ filter: "brightness(0.85) contrast(1.06)" }}
              />
              {/* left-edge fade blending into center */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#02040a]/70 via-transparent to-transparent" style={{ width: "45%" }} />
            </div>
          ))}

          {/* right-side vignette so photos don't look cut off */}
          <div className="pointer-events-none absolute right-[190px] top-0 h-full w-6 bg-gradient-to-l from-[#02040a] to-transparent z-10" />
        </div>

      </div>

      {/* bottom pill dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
        {clubs.map((_, i) => (
          <button
            key={i}
            onClick={() => { setActiveIndex(i); setAnimKey((k) => k + 1); }}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === activeIndex ? 18 : 5,
              height: 5,
              background: i === activeIndex
                ? `rgba(${active.glowRgb},0.9)`
                : "rgba(255,255,255,0.18)",
            }}
          />
        ))}
      </div>

      <style jsx global>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateX(-14px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>
    </div>
  );
}

function SocialBtn({
  href,
  label,
  rgb,
  children,
}: {
  href: string;
  label: string;
  rgb: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/8 text-slate-300 transition-all duration-300 hover:text-white hover:scale-110"
      style={{ boxShadow: `0 0 10px rgba(${rgb},0.2)` }}
    >
      {children}
    </a>
  );
}
