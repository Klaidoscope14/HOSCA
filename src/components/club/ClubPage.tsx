"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FaEnvelope, FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import type { CSSProperties, ReactNode } from "react";
import { resolveTheme, type ClubTheme } from "@/app/club/clubThemes";

export type ClubMember = {
  id: number;
  name: string;
  position?: string;
  imageUrl?: string;
  email?: string;
  linkedinUrl?: string;
};

export type ClubSocial = { label: string; url: string };

export type ClubData = {
  name: string;
  kicker: string;
  tagline: string;
  logo: string;
  aboutTitle: string;
  about: string[];
  doTitle: string;
  doItems: string[];
  eventsTitle: string;
  events: string[];
  images: string[];
  members: ClubMember[];
  socials: ClubSocial[];
};

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

function normaliseUrl(url?: string) {
  if (!url || url === "#") return undefined;
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

function SocialIcon({ label }: { label: string }) {
  const l = label.toLowerCase();
  if (l.includes("facebook")) return <FaFacebook className="h-5 w-5" />;
  if (l.includes("youtube")) return <FaYoutube className="h-5 w-5" />;
  return <FaInstagram className="h-5 w-5" />;
}

/** Image shown at its natural aspect ratio (no cropping, no tiny squares). */
function NaturalImage({
  src,
  alt,
  sizes,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1600}
      height={1200}
      sizes={sizes}
      quality={88}
      priority={priority}
      className={`h-auto w-full ${className}`}
    />
  );
}

function SectionLabel({ index, children, color }: { index: string; children: ReactNode; color: string }) {
  return (
    <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em]" style={{ color }}>
      <span>{index}</span>
      <span className="h-px w-10" style={{ backgroundColor: color }} />
      <span>{children}</span>
    </p>
  );
}

export default function ClubPage({ data, theme: rawTheme }: { data: ClubData; theme: ClubTheme }) {
  const t = resolveTheme(rawTheme);
  const imgs = data.images;
  const heroImgs = imgs.slice(0, 2);
  const storyImg = imgs[2];
  const doImgs = imgs.slice(3, 6);
  const eventsImg = imgs[6];
  const moments = imgs.slice(7, 11);

  const coordinators = data.members.filter((m) => !/sub/i.test(m.position ?? ""));
  const subCoordinators = data.members.filter((m) => /sub/i.test(m.position ?? ""));

  // Interleave "what we do" items with images for a mixed collage
  const doTiles: ({ kind: "text"; text: string; n: number } | { kind: "img"; src: string })[] = [];
  data.doItems.forEach((text, i) => {
    doTiles.push({ kind: "text", text, n: i + 1 });
    const img = doImgs[Math.floor(i / 2)];
    if (i % 2 === 1 && img) doTiles.push({ kind: "img", src: img });
  });
  doImgs.slice(Math.ceil(data.doItems.length / 2)).forEach((src) => doTiles.push({ kind: "img", src }));

  const darkStyle: CSSProperties = { backgroundColor: t.dark, color: t.textOnDark };
  const lightStyle: CSSProperties = { backgroundColor: t.light, color: t.textOnLight };

  return (
    <div className="w-full overflow-x-hidden" style={darkStyle}>
      {/* ---------------- HERO ---------------- */}
      <section className="relative" style={darkStyle}>
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{ background: `radial-gradient(circle at 15% 20%, ${t.accentOnDark}33, transparent 45%)` }}
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 pb-14 pt-10 sm:px-8 md:pt-16 lg:grid-cols-12 lg:gap-12 lg:pb-24">
          <motion.div {...fadeUp} className="flex flex-col justify-center lg:col-span-7">
            <Link
              href="/club"
              className="mb-8 inline-flex w-fit items-center gap-2 text-sm font-medium opacity-80 transition hover:opacity-100"
            >
              ← All clubs
            </Link>
            <div className="mb-6 flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 sm:h-16 sm:w-16" style={{ borderColor: t.accentOnDark }}>
                <Image src={data.logo} alt={`${data.name} logo`} fill sizes="64px" className="object-cover" priority />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] sm:text-sm" style={{ color: t.accentOnDark }}>
                {data.kicker}
              </p>
            </div>
            <h1
              className="font-display break-words text-[clamp(3.2rem,13vw,9rem)] font-bold leading-[0.9] tracking-tight"
              style={{ color: t.accentOnDark }}
            >
              {data.name}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed sm:text-lg md:text-xl" style={{ color: t.textOnDark }}>
              {data.tagline}
            </p>
            {data.socials.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-3">
                {data.socials.map((s) => (
                  <a
                    key={s.url + s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5"
                    style={{ backgroundColor: t.accentOnDark, color: t.onAccent }}
                  >
                    <SocialIcon label={s.label} />
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </motion.div>

          {heroImgs.length > 0 && (
            <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.15 }} className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-5">
              {heroImgs.map((src, i) => (
                <div
                  key={src}
                  className={`relative overflow-hidden rounded-2xl shadow-2xl ${i === 0 ? "aspect-[3/4]" : "mt-10 aspect-[3/4] sm:mt-16"}`}
                >
                  <Image
                    src={src}
                    alt={`${data.name} moment ${i + 1}`}
                    fill
                    priority
                    quality={88}
                    sizes="(max-width: 1024px) 50vw, 22vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* ---------------- STORY ---------------- */}
      <section style={lightStyle}>
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-24 lg:gap-16">
          <motion.div {...fadeUp}>
            <SectionLabel index="01" color={t.accentOnLight}>The Story</SectionLabel>
            <h2
              className="font-display mb-6 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl"
              style={{ color: t.accentOnLight }}
            >
              {data.aboutTitle}
            </h2>
            {data.about.map((p, i) => (
              <p key={i} className="mb-4 text-base leading-relaxed sm:text-lg" style={{ color: t.textOnLight }}>
                {p}
              </p>
            ))}
          </motion.div>
          {storyImg && (
            <motion.div {...fadeUp} className="relative">
              <div className="absolute -inset-3 -z-0 rotate-2 rounded-3xl opacity-25" style={{ backgroundColor: t.accentOnLight }} aria-hidden />
              <div className="relative overflow-hidden rounded-3xl shadow-xl">
                <NaturalImage src={storyImg} alt={`${data.name} story`} sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* ---------------- WHAT WE DO ---------------- */}
      <section style={darkStyle}>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
          <motion.div {...fadeUp} className="mb-10 max-w-3xl">
            <SectionLabel index="02" color={t.accentOnDark}>What We Do</SectionLabel>
            <h2 className="font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl" style={{ color: t.accentOnDark }}>
              {data.doTitle}
            </h2>
          </motion.div>
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
            {doTiles.map((tile, i) =>
              tile.kind === "text" ? (
                <motion.div
                  key={`t-${i}`}
                  {...fadeUp}
                  className="break-inside-avoid rounded-2xl border p-6"
                  style={{ borderColor: `${t.accentOnDark}55`, backgroundColor: "rgba(255,255,255,0.04)" }}
                >
                  <span className="font-display text-3xl font-bold" style={{ color: t.accentOnDark }}>
                    {String(tile.n).padStart(2, "0")}
                  </span>
                  <p className="mt-3 text-lg font-medium leading-snug" style={{ color: t.textOnDark }}>
                    {tile.text}
                  </p>
                </motion.div>
              ) : (
                <motion.div key={`i-${i}`} {...fadeUp} className="break-inside-avoid overflow-hidden rounded-2xl">
                  <NaturalImage src={tile.src} alt={`${data.name} activity`} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                </motion.div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ---------------- EVENTS ---------------- */}
      <section style={lightStyle}>
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-2 lg:gap-16">
          <motion.div {...fadeUp}>
            <SectionLabel index="03" color={t.accentOnLight}>Signature Events</SectionLabel>
            <h2 className="font-display mb-8 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl" style={{ color: t.accentOnLight }}>
              {data.eventsTitle}
            </h2>
            <ul>
              {data.events.map((e, i) => (
                <li
                  key={e}
                  className="flex items-baseline gap-4 border-b py-4"
                  style={{ borderColor: `${t.textOnLight}26` }}
                >
                  <span className="w-8 shrink-0 text-sm font-semibold" style={{ color: t.accentOnLight }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-2xl font-semibold leading-tight sm:text-3xl" style={{ color: t.textOnLight }}>
                    {e}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
          {eventsImg && (
            <motion.div {...fadeUp} className="self-center overflow-hidden rounded-3xl shadow-xl">
              <NaturalImage src={eventsImg} alt={`${data.name} event`} sizes="(max-width: 1024px) 100vw, 50vw" />
            </motion.div>
          )}
        </div>
      </section>

      {/* ---------------- MOMENTS ---------------- */}
      {moments.length > 0 && (
        <section style={darkStyle}>
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
            <motion.div {...fadeUp} className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <SectionLabel index="04" color={t.accentOnDark}>Moments</SectionLabel>
                <h2 className="font-display text-4xl font-bold leading-tight sm:text-5xl" style={{ color: t.accentOnDark }}>
                  Caught in the Act
                </h2>
              </div>
              <Link
                href="/gallery"
                className="inline-flex w-fit items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5"
                style={{ backgroundColor: t.accentOnDark, color: t.onAccent }}
              >
                More in the Gallery <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
            <div className="columns-1 gap-4 sm:columns-2 [&>*]:mb-4">
              {moments.map((src, i) => (
                <motion.div key={src} {...fadeUp} className={`break-inside-avoid overflow-hidden rounded-2xl ${i % 2 ? "sm:mt-10" : ""}`}>
                  <NaturalImage src={src} alt={`${data.name} moment`} sizes="(max-width: 640px) 100vw, 50vw" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------------- TEAM ---------------- */}
      <section style={lightStyle}>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
          <motion.div {...fadeUp} className="mb-12 text-center">
            <SectionLabel index="05" color={t.accentOnLight}>
              <span>The Team</span>
            </SectionLabel>
            <h2 className="font-display text-4xl font-bold leading-tight sm:text-5xl" style={{ color: t.accentOnLight }}>
              The People Behind {data.name}
            </h2>
          </motion.div>
          {[
            { title: "Coordinators", list: coordinators },
            { title: "Sub-Coordinators", list: subCoordinators },
          ]
            .filter((g) => g.list.length > 0)
            .map((group) => (
              <div key={group.title} className="mb-14 last:mb-0">
                <h3
                  className="mb-6 text-center text-xl font-bold uppercase tracking-[0.2em] sm:text-2xl"
                  style={{ color: t.textOnLight }}
                >
                  {group.title}
                </h3>
                <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                  {group.list.map((m) => (
                    <MemberCard key={m.id} member={m} theme={t} />
                  ))}
                </div>
              </div>
            ))}
        </div>
      </section>
    </div>
  );
}

function MemberCard({ member, theme: t }: { member: ClubMember; theme: ReturnType<typeof resolveTheme> }) {
  const linkedin = normaliseUrl(member.linkedinUrl);
  return (
    <motion.article
      {...fadeUp}
      className="flex w-[calc(50%-0.5rem)] flex-col overflow-hidden rounded-2xl shadow-lg sm:w-60"
      style={{ backgroundColor: t.dark }}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        {member.imageUrl ? (
          <Image
            src={member.imageUrl}
            alt={member.name}
            fill
            quality={85}
            sizes="(max-width: 640px) 50vw, 240px"
            className="object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-5xl font-bold" style={{ color: t.accentOnDark }}>
            {member.name.charAt(0)}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3 sm:p-4">
        <p className="break-words text-sm font-bold leading-snug sm:text-base" style={{ color: t.textOnDark }}>
          {member.name.trim()}
        </p>
        <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: t.accentOnDark }}>
          {member.position ?? "Coordinator"}
        </p>
        <div className="mt-auto flex gap-2 pt-3">
          {member.email && (
            <a
              href={`mailto:${member.email}`}
              aria-label={`Email ${member.name}`}
              className="flex h-9 w-9 items-center justify-center rounded-full transition hover:scale-110"
              style={{ backgroundColor: t.accentOnDark, color: t.onAccent }}
            >
              <FaEnvelope className="h-4 w-4" />
            </a>
          )}
          {linkedin && (
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} on LinkedIn`}
              className="flex h-9 w-9 items-center justify-center rounded-full transition hover:scale-110"
              style={{ backgroundColor: t.accentOnDark, color: t.onAccent }}
            >
              <FaLinkedin className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
