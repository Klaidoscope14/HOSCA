"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { FaFacebook, FaInstagram } from "react-icons/fa";

type Category = "Fests & Events" | "Clubs";

type GalleryItem = {
  title: string;
  subtitle: string;
  src: string;
  category: Category;
  href?: string;
};

const items: GalleryItem[] = [
  { title: "HOSCA Celebrations", subtitle: "IIT Patna", src: "/gallery/fest/DSC_8732.JPG", category: "Fests & Events" },
  { title: "Anwesha Nights", subtitle: "Campus Culture", src: "/gallery/fest/IMG_20250208_223941.jpg", category: "Fests & Events", href: "/events" },
  { title: "Exousia", subtitle: "Dance Club", src: "/ClubPages/Exousia/IMG-20250613-WA0029.jpg", category: "Clubs", href: "/club/exousia" },
  { title: "Reverberance", subtitle: "Annual Cultural Fest", src: "/gallery/fest/reverb1.jpg", category: "Fests & Events", href: "/events" },
  { title: "Yavanika", subtitle: "Dramatics Society", src: "/ClubPages/Yavanika/Picture1.jpg", category: "Clubs", href: "/club/yavanika" },
  { title: "Aria", subtitle: "Music Society", src: "/ClubPages/Aria/IMG-20250614-WA0108.jpg", category: "Clubs", href: "/club/aria" },
  { title: "Ikkatt", subtitle: "Fashion Club", src: "/ClubPages/Ikkatt/ikkat2.jpg", category: "Clubs", href: "/club/ikkatt" },
  { title: "Festive Energy", subtitle: "Fest Nights", src: "/gallery/fest/IMG20250209221311.jpg", category: "Fests & Events" },
  { title: "Durga Puja", subtitle: "Campus Celebrations", src: "/gallery/fest/durgapuja7.jpg", category: "Fests & Events" },
  { title: "Pixxel", subtitle: "Photography Club", src: "/ClubPages/Pixxel/1000062866.jpg", category: "Clubs", href: "/club/pixxel" },
  { title: "Nebula", subtitle: "Campus Events", src: "/events/nebula/_DSC7649.JPG", category: "Fests & Events", href: "/events" },
  { title: "Epicurean", subtitle: "Culinary Club", src: "/ClubPages/Epicurean/IMG-20250126-WA0042.jpg", category: "Clubs", href: "/club/epicurean" },
  { title: "HOOT", subtitle: "Oratory Club", src: "/ClubPages/HOOT/HOOT2.jpg", category: "Clubs", href: "/club/hoot" },
  { title: "HOSCA Lights", subtitle: "Night Shows", src: "/gallery/fest/WhatsApp Image 2025-06-17 at 21.42.09_6507d602.jpg", category: "Fests & Events" },
  { title: "Quiz Club", subtitle: "Quizzing", src: "/ClubPages/QC/WhatsApp Image 2025-06-14 at 16.06.01.jpeg", category: "Clubs", href: "/club/quiz" },
  { title: "Vincetroke", subtitle: "Fine Arts Club", src: "/ClubPages/Vincetroke/im 2.jpg", category: "Clubs", href: "/club/vincetroke" },
  { title: "Student Life", subtitle: "Campus Events", src: "/gallery/fest/IMG20250209221411.jpg", category: "Fests & Events" },
  { title: "Anwesha", subtitle: "Fest Highlights", src: "/events/anwesha/IMG20250208225814.jpg", category: "Fests & Events", href: "/events" },
  { title: "Hexachrome", subtitle: "Puzzle Club", src: "/ClubPages/Hexachrome/IMG-20241018-WA0060.jpg", category: "Clubs", href: "/club/hexachrome" },
  { title: "Syahi", subtitle: "Literary Club", src: "/ClubPages/Syahi/Syahi-2.JPG", category: "Clubs", href: "/club/syahi" },
  { title: "Anime Club", subtitle: "Otaku Central", src: "/ClubPages/Anime-club/1.jpg", category: "Clubs", href: "/club/anime" },
  { title: "STD", subtitle: "Stand-up Club", src: "/ClubPages/STD/IMG-20250614-WA0006.jpg", category: "Clubs", href: "/club/std" },
  { title: "Fest Crowd", subtitle: "Campus Culture", src: "/gallery/fest/image26.jpg", category: "Fests & Events" },
  { title: "Nebula Nights", subtitle: "Campus Events", src: "/events/nebula/_DSC7782.JPG", category: "Fests & Events", href: "/events" },
];

// Bento rhythm (desktop, 3 columns): [1,2] · [2,1] · [1,1,1] — repeats every 7 tiles
const SPAN_PATTERN = ["", "md:col-span-2", "md:col-span-2", "", "", "", ""];

const FILTERS: ("All" | Category)[] = ["All", "Fests & Events", "Clubs"];

export default function GalleryPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const visible = useMemo(() => (filter === "All" ? items : items.filter((i) => i.category === filter)), [filter]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = selected ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">
        {/* header */}
        <div className="mb-10 flex flex-col gap-6 md:mb-12">
          <div className="flex items-center gap-4 text-zinc-400">
            <a href="https://www.instagram.com/iitpatna_hosca/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-white">
              <FaInstagram className="h-5 w-5" />
            </a>
            <a href="https://www.facebook.com/hosca.iitp" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-white">
              <FaFacebook className="h-5 w-5" />
            </a>
          </div>
          <div className="text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-zinc-400">Explore HOSCA</p>
            <h1 className="text-5xl font-extrabold uppercase tracking-wide sm:text-6xl">Gallery</h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              A richer and more cinematic gallery, now expanded with standout moments from individual clubs alongside our
              festival collection.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  filter === f ? "border-white bg-white text-black" : "border-white/20 bg-white/5 text-zinc-200 hover:bg-white/10"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* bento grid */}
        <div className="grid auto-rows-[240px] grid-cols-1 gap-4 sm:auto-rows-[260px] md:grid-cols-3">
          {visible.map((item, i) => (
            <motion.article
              key={item.src}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45 }}
              className={`group relative overflow-hidden rounded-lg bg-zinc-900 ${SPAN_PATTERN[i % SPAN_PATTERN.length]}`}
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                quality={85}
                sizes={SPAN_PATTERN[i % SPAN_PATTERN.length] ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* top + bottom scrims keep the white text readable on any photo */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/10 to-black/70" />
              <div className="absolute left-5 top-4 right-5">
                <h2 className="text-xl font-bold leading-tight text-white drop-shadow sm:text-2xl">{item.title}</h2>
                <p className="mt-0.5 text-sm text-zinc-200">{item.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="absolute bottom-4 left-5 inline-flex items-center gap-2 bg-black/80 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-black"
              >
                Read more <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      {/* lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.96, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 16 }}
              transition={{ duration: 0.2 }}
              className="relative flex max-h-full w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0d]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close image"
                className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="relative min-h-0 flex-1">
                <Image
                  src={selected.src}
                  alt={selected.title}
                  width={1800}
                  height={1200}
                  quality={90}
                  sizes="100vw"
                  className="mx-auto h-auto max-h-[72vh] w-auto max-w-full object-contain"
                />
              </div>
              <div className="flex flex-col gap-3 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">{selected.subtitle}</p>
                  <h3 className="mt-1 text-2xl font-semibold text-white">{selected.title}</h3>
                </div>
                {selected.href && (
                  <Link
                    href={selected.href}
                    className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black hover:bg-zinc-200"
                  >
                    {selected.category === "Clubs" ? "Visit Club Page" : "See Events"} <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
