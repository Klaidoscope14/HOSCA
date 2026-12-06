"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageSquareWarning, X } from "lucide-react";
import FeedbackModal from "./FeedbackModal";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/club", label: "Clubs" },
  { href: "/achievement", label: "Achievements" },
  { href: "/gallery", label: "Gallery" },
  { href: "/events", label: "Events" },
  { href: "/committee/Developers", label: "Committee", match: "/committee" },
];

const Navbar = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  useEffect(() => setMobileOpen(false), [pathname]);

  const isActive = (href: string, match?: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(match ?? href);

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#030508]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-screen-xl items-center justify-between gap-4 px-4 py-3">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/home/hosca.png" width={44} height={44} priority alt="HOSCA IIT Patna logo" className="h-10 w-10 rounded-full object-contain sm:h-11 sm:w-11" />
            <span className="text-xl font-semibold text-white sm:text-2xl">HOSCA</span>
          </Link>

          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`relative py-1 text-[0.95rem] font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-orange-500 after:transition-transform ${
                    isActive(l.href, l.match)
                      ? "text-white after:scale-x-100"
                      : "text-zinc-300 after:scale-x-0 hover:text-white hover:after:scale-x-100"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setFeedbackOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-orange-500/50 bg-orange-500/10 px-3 py-2 text-sm font-medium text-orange-300 transition hover:bg-orange-500/20 sm:px-4"
              aria-label="Report a bug or send feedback"
            >
              <MessageSquareWarning className="h-4 w-4" />
              <span className="hidden sm:inline">Feedback</span>
            </button>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white hover:bg-white/10 lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#070a10] lg:hidden">
            <ul className="mx-auto flex max-w-screen-xl flex-col px-4 py-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={`block rounded-lg px-3 py-3 text-base font-medium ${
                      isActive(l.href, l.match) ? "bg-orange-500/15 text-orange-300" : "text-zinc-100 hover:bg-white/5"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
      <FeedbackModal open={feedbackOpen} onClose={() => setFeedbackOpen(false)} />
    </>
  );
};

export default Navbar;
