// frontend/src/components/CurtainIntro.jsx
//
// Menswear tailoring-inspired curtain reveal: deep charcoal pinstripe suiting panels
// with a subtle bronze/sand seam, ANY DAY platinum-glint wordmark that travels into
// the navbar logo, and a clean linear split reveal into the hero.
//
// Plays once per browser session; add ?intro=1 to the URL to replay.
// Skipped for prefers-reduced-motion.

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";

/* ---------- timing (seconds) ---------- */
const LOGO_DELAY = 0.08;
const LOGO_FADE = 0.32;
const SHIMMER_AT = 0.65;
const SHIMMER_DUR = 0.32;
const NAV_AT = 1.1;
const TRAVEL_AT = 1.25;
const TRAVEL = 0.4;
const PANEL_DELAY = 0.18;
const PANEL_DUR = 0.85;
const HERO_CUE = 0.7;
const TRAVEL_EASE = [0.65, 0, 0.35, 1];

export const HERO_DELAYS = { headline: 0, eyebrow: 0.35, subtext: 0.42, buttons: 0.8 };
export const HERO_BG_SETTLE = {
  initial: { scale: 1.05 },
  transition: { duration: 1.5, ease: [0.22, 1, 0.36, 1] },
};

const SEEN_KEY = "anyday:curtainSeen";

let memoryPlayed = false;

export function shouldPlayIntro() {
  if (typeof window === "undefined") return false;
  if (memoryPlayed) return false;
  if (window.location.search.includes("intro=1")) return true;
  try {
    if (sessionStorage.getItem(SEEN_KEY)) {
      memoryPlayed = true;
      return false;
    }
  } catch {}
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  return true;
}

export function markIntroSeen() {
  memoryPlayed = true;
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {}
}

/* ---------- Menswear charcoal pinstripe suiting panels ---------- */
const SUITING_BG = {
  backgroundColor: "#111113",
  backgroundImage: `
    linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 25%, rgba(0,0,0,0) 75%, rgba(0,0,0,0.5) 100%),
    repeating-linear-gradient(90deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, transparent 1px, transparent 22px),
    linear-gradient(90deg, #0d0d0f 0%, #17171a 50%, #0d0d0f 100%)
  `,
};

function Panel({ side, children, ...motionProps }) {
  const left = side === "left";
  return (
    <motion.div
      className={`absolute inset-y-0 w-[calc(50%+1px)] pointer-events-auto ${left ? "left-0" : "right-0"}`}
      style={{
        ...SUITING_BG,
        borderRight: left ? "1px solid rgba(196, 167, 125, 0.35)" : undefined,
        borderLeft: !left ? "1px solid rgba(196, 167, 125, 0.35)" : undefined,
        boxShadow: left
          ? "inset -18px 0 36px rgba(0, 0, 0, 0.55)"
          : "inset 18px 0 36px rgba(0, 0, 0, 0.55)",
      }}
      {...motionProps}
    >
      {/* Subtle top & bottom architectural trim */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C4A77D]/40 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C4A77D]/40 to-transparent" />
      {children}
    </motion.div>
  );
}

/* ---------- hero gate ---------- */
export function useIntroReady() {
  const [ready, setReady] = useState(() => !shouldPlayIntro());
  useEffect(() => {
    if (ready) return;
    const on = () => setReady(true);
    window.addEventListener("intro:cue", on);
    return () => window.removeEventListener("intro:cue", on);
  }, [ready]);
  return ready;
}

/* ---------- component ---------- */
const SHIMMER_BG =
  "linear-gradient(105deg, #FAFAFA 0%, #FAFAFA 42%, #C4A77D 48%, #FFF7EA 50%, #C4A77D 52%, #FAFAFA 58%, #FAFAFA 100%)";

export default function CurtainIntro() {
  const [shouldPlay] = useState(() => shouldPlayIntro());
  const [phase, setPhase] = useState(() => (shouldPlay ? "in" : "done"));
  const [travel, setTravel] = useState(null);
  const [landed, setLanded] = useState(false);
  const logoRef = useRef(null);
  const cued = useRef(false);
  const root = typeof document !== "undefined" ? document.documentElement : null;

  const cue = () => {
    if (cued.current) return;
    cued.current = true;
    window.dispatchEvent(new Event("intro:cue"));
  };

  const finish = () => {
    markIntroSeen();
    cue();
    if (root) delete root.dataset.intro;
    if (typeof document !== "undefined") document.body.style.overflow = "";
    setPhase("done");
  };

  useLayoutEffect(() => {
    if (!shouldPlay) {
      if (root) delete root.dataset.intro;
      if (typeof document !== "undefined") document.body.style.overflow = "";
      return;
    }
    memoryPlayed = true;
    if (root) root.dataset.intro = "playing";
    if (typeof document !== "undefined") document.body.style.overflow = "hidden";
    return () => {
      if (root) delete root.dataset.intro;
      if (typeof document !== "undefined") document.body.style.overflow = "";
    };
  }, [shouldPlay]);

  useEffect(() => {
    if (!shouldPlay || phase !== "in") return;
    const navT = setTimeout(() => { if (root) root.dataset.intro = "nav"; }, NAV_AT * 1000);
    const openT = setTimeout(() => {
      const target = document.querySelector("[data-brand-logo]");
      const el = logoRef.current;
      if (target && el) {
        const a = el.getBoundingClientRect();
        const b = target.getBoundingClientRect();
        setTravel({
          x: b.left + b.width / 2 - (a.left + a.width / 2),
          y: b.top + b.height / 2 - (a.top + a.height / 2),
          scale: b.width / a.width,
        });
      } else {
        setLanded(true);
      }
      if (root) root.dataset.intro = "open";
      setPhase("open");
      setTimeout(cue, HERO_CUE * 1000);
      setTimeout(finish, (PANEL_DELAY + PANEL_DUR + 0.1) * 1000);
    }, TRAVEL_AT * 1000);
    return () => { clearTimeout(navT); clearTimeout(openT); };
  }, [shouldPlay, phase]);

  useEffect(() => {
    if (!shouldPlay || phase === "done") return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [shouldPlay, phase]);

  if (!shouldPlay || phase === "done" || typeof document === "undefined") return null;
  const open = phase === "open";
  const slide = { duration: PANEL_DUR, ease: "linear", delay: PANEL_DELAY };

  const content = (
    <>
      {/* Charcoal pinstripe menswear curtain panels */}
      <div className="fixed inset-0 z-[100] pointer-events-none" aria-hidden="true">
        <Panel
          side="left"
          initial={{ x: "0%" }}
          animate={{ x: open ? "-100%" : "0%" }}
          transition={slide}
        />
        <Panel
          side="right"
          initial={{ x: "0%" }}
          animate={{ x: open ? "100%" : "0%" }}
          transition={slide}
          onAnimationComplete={() => open && finish()}
        />
      </div>

      {/* Wordmark & subtle menswear subtitle */}
      <div className="pointer-events-none fixed inset-0 z-[110] grid place-items-center">
        <div className="flex flex-col items-center">
          <motion.div
            ref={logoRef}
            className="font-display text-[clamp(2.2rem,6vw,4.5rem)] font-semibold leading-none tracking-[0.28em] text-transparent"
            style={{
              visibility: landed ? "hidden" : "visible",
              backgroundImage: SHIMMER_BG,
              backgroundSize: "300% 100%",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
            initial={{ opacity: 0, backgroundPosition: "100% 0%" }}
            animate={{
              opacity: 1,
              backgroundPosition: "0% 0%",
              ...(open && travel ? travel : {}),
            }}
            transition={{
              opacity: { duration: LOGO_FADE, delay: LOGO_DELAY },
              backgroundPosition: { duration: SHIMMER_DUR, delay: SHIMMER_AT, ease: "easeInOut" },
              x: { duration: TRAVEL, ease: TRAVEL_EASE },
              y: { duration: TRAVEL, ease: TRAVEL_EASE },
              scale: { duration: TRAVEL, ease: TRAVEL_EASE },
            }}
            onAnimationComplete={() => {
              if (open && travel && !landed) {
                if (root) root.dataset.intro = "landed";
                setLanded(true);
              }
            }}
          >
            ANY DAY
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: open ? 0 : 0.75, y: 0 }}
            transition={{ duration: 0.35, delay: open ? 0 : LOGO_DELAY + 0.15 }}
            className="mt-4 text-[10px] sm:text-xs tracking-[0.35em] uppercase text-[#C4A77D]"
          >
            Modern Men&apos;s Fashion
          </motion.p>
        </div>
      </div>
    </>
  );

  return createPortal(content, document.body);
}
