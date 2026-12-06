"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { VideoText } from "@/components/magicui/video-text";

const FlipText = React.lazy(() =>
  import("@/components/magicui/flip-text").then((module) => ({
    default: module.FlipText,
  })),
);

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[calc(100svh-4rem)] overflow-hidden text-white">
      <div
        className="pointer-events-none absolute inset-0 z-[5] opacity-[0.42]"
        aria-hidden
      >
        <div className="h-full w-full bg-gradient-to-r from-sky-500/10 via-white/5 to-indigo-500/10 blur-3xl" />
      </div>

      <div className="relative z-20 flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center space-y-8 px-4 py-16 sm:py-24">
        <motion.div 
          className="flex w-full max-w-[90vw] items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="hero-hosca-glow-static w-full">
            <React.Suspense fallback={<div className="h-[160px] sm:h-[200px] md:h-[250px] lg:h-[350px]" />}>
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
        </motion.div>

        <motion.div 
          className="space-y-2 overflow-hidden px-4 text-center leading-tight sm:px-6 md:px-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <React.Suspense fallback={<div className="h-16" />}>
            <FlipText className="animate-gradient-x-slow bg-gradient-to-r from-zinc-300 via-white to-zinc-300 bg-clip-text text-sm font-medium tracking-tight text-transparent sm:text-xl md:text-2xl lg:text-3xl">
              The House Of Socio-Cultural
            </FlipText>
            <FlipText className="animate-gradient-x-slow bg-gradient-to-r from-zinc-300 via-white to-zinc-300 bg-clip-text text-sm font-medium tracking-tight text-transparent sm:text-xl md:text-2xl lg:text-3xl">
              Affairs
            </FlipText>
          </React.Suspense>
        </motion.div>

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
