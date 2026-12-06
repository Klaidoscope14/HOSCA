"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { VideoText } from "@/components/magicui/video-text";

const FlipText = React.lazy(() =>
  import("@/components/magicui/flip-text").then((module) => ({
    default: module.FlipText,
  })),
);

export default function HeroSection() {
  const [showEnhancements, setShowEnhancements] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setShowEnhancements(true);
    }, 500);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="relative w-full min-h-[calc(100svh-4rem)] overflow-hidden text-white">
      <div
        className="pointer-events-none absolute inset-0 z-[5] opacity-[0.42]"
        aria-hidden
      >
        <div className="h-full w-full bg-gradient-to-r from-sky-500/10 via-white/5 to-indigo-500/10 blur-3xl" />
      </div>

      <div className="relative z-20 flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center space-y-8 px-4 py-16 sm:py-24">
        <div className="flex w-full max-w-[90vw] items-center justify-center">
          {showEnhancements && (
            <div className="hero-hosca-glow-static w-full">
              <React.Suspense fallback={null}>
                <VideoText
                  className="h-[160px] w-full font-bold text-transparent sm:h-[200px] md:h-[250px] lg:h-[350px]"
                  src="/video/huscabg-vid.mp4"
                  fontSize="clamp(30px, 25vw, 350px)"
                  style={{
                    WebkitTextStroke: "1px rgba(255,255,255,0.55)",
                  }}
                >
                  HOSCA
                </VideoText>
              </React.Suspense>
            </div>
          )}
        </div>

        <div className="space-y-2 overflow-hidden px-4 text-center leading-tight sm:px-6 md:px-8">
          {showEnhancements && (
            <React.Suspense fallback={null}>
              <FlipText className="animate-gradient-x-slow bg-gradient-to-r from-zinc-300 via-white to-zinc-300 bg-clip-text text-sm font-medium tracking-tight text-transparent sm:text-xl md:text-2xl lg:text-3xl">
                The House Of Socio-Cultural
              </FlipText>
              <FlipText className="animate-gradient-x-slow bg-gradient-to-r from-zinc-300 via-white to-zinc-300 bg-clip-text text-sm font-medium tracking-tight text-transparent sm:text-xl md:text-2xl lg:text-3xl">
                Affairs
              </FlipText>
            </React.Suspense>
          )}
        </div>

        <motion.div
          className="flex w-full max-w-sm flex-col justify-center gap-3 sm:max-w-none sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
        >
          <Link
            href="#inter-iit"
            className="rounded-full bg-gradient-to-r from-orange-500 to-red-600 px-7 py-3.5 text-center text-base font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl sm:text-lg"
          >
            Our Inter-IIT Story
          </Link>
          <Link
            href="#about-hosca"
            className="rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-center text-base font-semibold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-white/50 sm:text-lg"
          >
            Discover HOSCA
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
