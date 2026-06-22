"use client";
import {
  useEffect, useRef, useState, useCallback, memo
} from "react";
import {
  motion, useScroll, useTransform, useMotionValue,
  useSpring, AnimatePresence, useInView
} from "framer-motion";
import { ArrowUpRight, Mail, Phone, Github, Linkedin, Download, MapPin } from "lucide-react";
import ahmadPhoto from "@/assets/ahmad.jpg";
import huaweiPhoto from "@/assets/huawei-ambassador.jpg";

/* ─── EASING — Emil Kowalski: always strong custom curves ── */
const EASE_OUT    = [0.23, 1, 0.32, 1]    as const;
const EASE_DRAWER = [0.32, 0.72, 0, 1]   as const;

/* ─── VIDEO URL ───────────────────────────────────────────── */
const VIDEO_URL = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260517_070729_32a7eb4e-d6e2-4571-badc-91b4dab1ecbe.mp4";

/* ─── DATA ───────────────────────────────────────────────── */
const PROJECTS = [
  {
    id: "01",
    title: "Intern Management Platform",
    url: "https://frontend-internmanagementportal.vercel.app/",
    tags: ["MongoDB", "Express", "React", "Node.js", "JWT"],
    desc: "Full-stack platform with task assignment, attendance tracking, performance reviews, and role-based access control for intern cohorts.",
    year: "2025",
    scope: "Production · 4 months",
  },
  {
    id: "02",
    title: "News Aggregator",
    url: "https://news-aggregator-frontend-five.vercel.app/",
    tags: ["MERN", "REST APIs", "JWT"],
    desc: "Real-time aggregator pulling from multiple news APIs with per-user preferences, saved articles, and dynamic category filters.",
    year: "2025",
    scope: "Personal · 6 weeks",
  },
  {
    id: "03",
    title: "Lab Inventory System",
    url: null,
    tags: ["Django", "React", "PostgreSQL"],
    desc: "Equipment tracking with Django ORM, structured database integration, and tiered role-based admin access.",
    year: "2024",
    scope: "Academic · 3 months",
  },
  {
    id: "04",
    title: "TMDB Movie Analysis",
    url: null,
    tags: ["Python", "Pandas", "Matplotlib"],
    desc: "10,000-film dataset analysis: cleaning pipeline, visualisation suite, hypothesis testing on rating and revenue distributions.",
    year: "2024",
    scope: "Research · 2 weeks",
  },
];

const EXPERIENCE = [
  {
    role: "Full Stack Development Intern",
    org: "CSIT Dept · NED University",
    period: "Aug 2025 — Present",
    desc: "Building full-stack features with the MERN stack. Feature ownership from brief to production, agile workflows, Git collaboration.",
  },
  {
    role: "Full Stack Development Intern",
    org: "CS Dept · NED University",
    period: "Apr — May 2025",
    desc: "Django + React application. Designed and shipped REST APIs and role-based UIs for internal department tooling.",
  },
];

const EDUCATION = [
  {
    degree: "BS Computer Science & IT",
    school: "NED University of Engineering & Technology",
    meta: "CGPA 3.63 · Expected Jun 2027",
  },
  {
    degree: "Intermediate — Computer Science",
    school: "Bahria College Karsaz",
    meta: "A+ · 82.3% · 2023",
  },
];

/* ─── SKILL GROUPS — CDN slugs for Simple Icons ────────── */
/* Renders via: https://cdn.simpleicons.org/{slug}/{color} */
const SKILL_GROUPS = [
  {
    cat: "Frontend",
    skills: [
      { name: "React",        slug: "react",       color: "61DAFB" },
      { name: "TypeScript",   slug: "typescript",  color: "3178C6" },
      { name: "Tailwind CSS", slug: "tailwindcss", color: "06B6D4" },
    ],
  },
  {
    cat: "Backend",
    skills: [
      { name: "Node.js",  slug: "nodedotjs", color: "339933" },
      { name: "Express",  slug: "express",   color: "EEEEEE" },
      { name: "Django",   slug: "django",    color: "092E20" },
      { name: "Python",   slug: "python",    color: "3776AB" },
    ],
  },
  {
    cat: "Databases",
    skills: [
      { name: "MongoDB",    slug: "mongodb",    color: "47A248" },
      { name: "PostgreSQL", slug: "postgresql", color: "4169E1" },
      { name: "MySQL",      slug: "mysql",      color: "4479A1" },
    ],
  },
  {
    cat: "Tools",
    skills: [
      { name: "Git",    slug: "git",    color: "F05032" },
      { name: "GitHub", slug: "github", color: "EEEEEE" },
      { name: "Figma",  slug: "figma",  color: "F24E1E" },
    ],
  },
];

/* ═══════════════════════════════════════════════════════════
   LOADING SCREEN — shows until video can play
   ═══════════════════════════════════════════════════════════ */
const LoadingScreen = memo(function LoadingScreen({ done }: { done: boolean }) {
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center"
          style={{ background: "oklch(0.945 0.010 72)" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85, ease: EASE_OUT, delay: 0.2 }}
        >
          {/* AHR wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: "italic",
              fontWeight: 600,
              fontSize: "clamp(2.6rem, 5.5vw, 4rem)",
              letterSpacing: "0.1em",
              color: "oklch(0.18 0.018 55)",
              lineHeight: 1,
            }}
          >
            AHR
          </motion.div>

          {/* Thin label below */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.58rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "oklch(0.50 0.022 65)",
              marginTop: "0.9rem",
            }}
          >
            Loading
          </motion.div>

          {/* Progress track */}
          <div
            className="absolute bottom-0 left-0 right-0"
            style={{ height: "2px", background: "oklch(0.18 0.018 55 / 0.08)" }}
          >
            {/* Animated fill */}
            <motion.div
              className="h-full"
              style={{ background: "oklch(0.60 0.058 62)", transformOrigin: "left" }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 3.2, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          {/* Subtle shimmer on the bar */}
          <motion.div
            className="absolute bottom-0 left-0"
            style={{
              height: "2px",
              width: "80px",
              background: "linear-gradient(to right, transparent, oklch(0.92 0.008 72 / 0.8), transparent)",
            }}
            animate={{ x: ["0vw", "100vw"] }}
            transition={{ duration: 2.4, ease: "linear", repeat: Infinity, repeatDelay: 0.2 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
});

/* ─── SCROLL PROGRESS ────────────────────────────────────── */
const ScrollProgress = memo(function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 35, restDelta: 0.001 });
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[200] origin-left"
      style={{ scaleX, height: "1.5px", background: "var(--accent)" }}
    />
  );
});

/* ─── MAGNETIC BUTTON — useMotionValue+useSpring per Emil ── */
function MagneticBtn({
  children, href, className = "", style = {}, external = false, onClick,
}: {
  children: React.ReactNode;
  href?: string;
  className?: string;
  style?: React.CSSProperties;
  external?: boolean;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 20 });
  const sy = useSpring(y, { stiffness: 200, damping: 20 });

  const handleMove = useCallback((e: MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.35);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  }, [x, y]);

  const handleLeave = useCallback(() => { x.set(0); y.set(0); }, [x, y]);

  useEffect(() => {
    const el = ref.current; if (!el) return;
    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [handleMove, handleLeave]);

  const Tag = href ? motion.a : motion.button;
  const extraProps: Record<string, unknown> = href
    ? { href, ...(external ? { target: "_blank", rel: "noopener noreferrer" } : {}) }
    : { onClick };

  return (
    <Tag
      ref={ref as never}
      {...(extraProps as Record<string, unknown>)}
      style={{ x: sx, y: sy, ...(style as object) }}
      whileTap={{ scale: 0.97 }}
      className={className}
    >
      {children}
    </Tag>
  );
}

/* ─── REVEAL ─────────────────────────────────────────────── */
function Reveal({
  children, delay = 0, y = 28, className = "", style,
}: {
  children: React.ReactNode; delay?: number; y?: number; className?: string; style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: delay / 1000, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

/* ─── LENIS SMOOTH SCROLL ────────────────────────────────── */
function useLenis() {
  useEffect(() => {
    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
    let rafId: number;

    async function init() {
      try {
        const { default: Lenis } = await import("lenis");
        lenis = new Lenis({ lerp: 0.075, smoothWheel: true });
        const raf = (time: number) => {
          lenis!.raf(time);
          rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
      } catch {
        /* lenis not installed — falls back to native scroll */
      }
    }

    init();
    return () => {
      cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, []);
}

/* ═══════════════════════════════════════════════════════════
   NAV
   ═══════════════════════════════════════════════════════════ */
function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const fn = () => setAtTop(window.scrollY < 80);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = ["Work", "Experience", "Skills", "Contact"];

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: "transparent",
          backdropFilter: "none",
        }}
      >
        {/* Desktop: 3-col grid (logo | links | resume). Mobile: flex row (logo | hamburger). */}
        <div className="mx-auto flex items-center justify-between md:grid max-w-[1400px] px-6 md:px-12 py-5"
          style={{ gridTemplateColumns: "1fr auto 1fr" }}
        >
          {/* Wordmark — left */}
          <a
            href="#top"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: "italic",
              fontWeight: 600,
              fontSize: "1.25rem",
              color: atTop ? "var(--hero-text)" : "var(--body-text)",
              letterSpacing: "0.06em",
              transition: "color 0.4s",
            }}
          >
            AHR
          </a>

          {/* Desktop nav — truly centered */}
          <nav className="hidden md:flex items-center gap-10">
            {links.map(l => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="t-label transition-colors duration-200"
                style={{ color: atTop ? "var(--hero-muted)" : "var(--body-muted)", transition: "color 0.4s" }}
                onMouseEnter={e => (e.currentTarget.style.color = atTop ? "var(--hero-text)" : "var(--body-text)")}
                onMouseLeave={e => (e.currentTarget.style.color = atTop ? "var(--hero-muted)" : "var(--body-muted)")}
              >
                {l}
              </a>
            ))}
          </nav>

          {/* Resume CTA — desktop right */}
          <div className="hidden md:flex justify-end">
            <MagneticBtn
              href="/Ahmad_Raza_CV.pdf"
              external
              className="inline-flex items-center gap-2 t-label cursor-pointer"
              style={{
                padding: "9px 20px",
                background: "var(--accent)",
                color: "oklch(0.97 0.006 68)",
                borderRadius: 0,
                fontSize: "0.68rem",
              }}
            >
              Resume <ArrowUpRight size={11} strokeWidth={2.5} />
            </MagneticBtn>
          </div>

          {/* Hamburger — mobile only */}
          <button
            className="md:hidden flex flex-col justify-center gap-[5px] w-10 h-10 cursor-pointer"
            onClick={() => setMobileOpen(o => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {[0, 1, 2].map(i => (
              <span
                key={i}
                className="block h-px transition-all duration-300"
                style={{
                  background: atTop ? "var(--hero-text)" : "var(--body-text)",
                  transition: "background 0.4s",
                  width: i === 1 ? (mobileOpen ? 0 : "1.4rem") : "1.4rem",
                  transform:
                    i === 0 && mobileOpen ? "rotate(45deg) translate(4px, 4px)"
                    : i === 2 && mobileOpen ? "rotate(-45deg) translate(4px,-4px)"
                    : "",
                  opacity: i === 1 && mobileOpen ? 0 : 1,
                }}
              />
            ))}
          </button>
        </div>
      </header>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col"
            style={{ background: "oklch(0.11 0.016 58 / 0.98)" }}
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: EASE_DRAWER }}
          >
            {/* Top bar matching header height */}
            <div className="flex items-center justify-between px-6 py-5">
              <span style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: "italic",
                fontWeight: 600,
                fontSize: "1.25rem",
                color: "var(--body-text)",
                letterSpacing: "0.06em",
              }}>AHR</span>
              <button
                className="flex flex-col justify-center gap-[5px] w-10 h-10 cursor-pointer"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <span className="block h-px" style={{ background: "var(--body-text)", width: "1.4rem", transform: "rotate(45deg) translate(4px, 4px)", transition: "all 0.3s" }} />
                <span className="block h-px" style={{ background: "var(--body-text)", width: "0", opacity: 0 }} />
                <span className="block h-px" style={{ background: "var(--body-text)", width: "1.4rem", transform: "rotate(-45deg) translate(4px,-4px)", transition: "all 0.3s" }} />
              </button>
            </div>

            {/* Links */}
            <div className="flex flex-col justify-center flex-1 px-8 pb-16">
              {links.map((l, i) => (
                <motion.a
                  key={l}
                  href={`#${l.toLowerCase()}`}
                  onClick={() => setMobileOpen(false)}
                  className="t-headline py-5"
                  style={{ borderBottom: "1px solid var(--border)", color: "var(--body-muted)" }}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.38, ease: EASE_OUT }}
                >
                  {l}
                </motion.a>
              ))}
              {/* Resume link */}
              <motion.a
                href="/Ahmad_Raza_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 t-label"
                style={{ color: "var(--accent)" }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + links.length * 0.07, duration: 0.38, ease: EASE_OUT }}
              >
                Resume <ArrowUpRight size={11} strokeWidth={2.5} />
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════
   HERO — light zone, cream background from video
   ═══════════════════════════════════════════════════════════ */
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY   = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const nameOpa = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="hero-zone relative min-h-[100dvh] flex flex-col"
    >
      {/* No video here — the fixed root video shows through this transparent section */}

      {/* Bottom fade into semi-transparent body-bg — matches About section exactly */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-0"
        style={{
          height: "38vh",
          background: "linear-gradient(to bottom, transparent 0%, oklch(0.13 0.018 58 / 0.50) 55%, oklch(0.13 0.018 58 / 0.91) 100%)",
        }}
      />

      {/* ── Name — centered, Cormorant italic ── */}
      <motion.div
        style={{ y: nameY, opacity: nameOpa }}
        className="relative z-10 flex flex-1 flex-col items-start md:items-center justify-center"
      >
        <div className="text-left md:text-center px-8 md:px-4 -mt-16 md:mt-0">
          {/* "Ahmad" */}
          <div className="overflow-hidden">
            <motion.div
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.1, delay: 0.1, ease: EASE_OUT }}
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: "italic",
                fontWeight: 600,
                fontSize: "clamp(3.8rem, 12vw, 10.5rem)",
                lineHeight: 0.88,
                letterSpacing: "-0.025em",
                color: "var(--hero-text)",
              }}
            >
              Ahmad
            </motion.div>
          </div>

          {/* "Raza" */}
          <div className="overflow-hidden">
            <motion.div
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.1, delay: 0.2, ease: EASE_OUT }}
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: "italic",
                fontWeight: 600,
                fontSize: "clamp(3.8rem, 12vw, 10.5rem)",
                lineHeight: 0.88,
                letterSpacing: "-0.025em",
                color: "var(--hero-text)",
              }}
            >
              Raza
            </motion.div>
          </div>

          {/* Role line — dark so it reads on the light video */}
          <motion.div
            className="mt-6 t-label"
            style={{ color: "var(--hero-text)", letterSpacing: "0.18em", opacity: 0.65 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.65 }}
            transition={{ delay: 0.75, duration: 0.7 }}
          >
            Full Stack Developer
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   ABOUT — dark panel, recruiter-focused
   ═══════════════════════════════════════════════════════════ */
function About() {
  return (
    <section
      id="about"
      className="relative z-10 py-28 md:py-44"
      style={{ background: "var(--body-bg)" }}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">

        {/* Section eyebrow */}
        <Reveal className="mb-16 md:mb-24">
          <span className="t-label" style={{ color: "var(--accent)", fontSize: "0.875rem", letterSpacing: "0.18em" }}>About</span>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-16 lg:gap-24 items-start">

          {/* LEFT — Copy */}
          <div>
            <Reveal>
              <h2 className="t-headline">
                Engineer by training.<br />Builder by habit.
              </h2>
            </Reveal>

            <Reveal delay={80} className="mt-8 space-y-5 max-w-[58ch]">
              <p className="t-body">
                Full stack developer with real internship experience at NED University's
                CSIT and CS departments — not just side projects. Proficient across the
                MERN stack, Django, and relational databases.
              </p>
              <p className="t-body">
                Strong on both sides of the API boundary. I own features end-to-end:
                from data model to UI, from local to production. Currently shipping at
                the CSIT Department while finishing my BS in Computer Science (Jun 2027).
              </p>
              <p className="t-body">
                CGPA 3.63. Two internships. Four shipped projects. Looking for a role
                where I can build things that matter.
              </p>
            </Reveal>

            {/* Stats row */}
            <Reveal delay={140} className="mt-12">
              <div className="grid grid-cols-3 gap-0">
                {[
                  { v: "3.63", l: "CGPA" },
                  { v: "2×", l: "Internships" },
                  { v: "4+", l: "Projects" },
                ].map((s, i) => (
                  <div
                    key={s.l}
                    className="pt-6"
                    style={{ paddingRight: i < 2 ? "2rem" : 0, paddingLeft: i > 0 ? "2rem" : 0 }}
                  >
                    <div
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontStyle: "italic",
                        fontWeight: 700,
                        fontSize: "clamp(2rem, 4vw, 3rem)",
                        lineHeight: 1,
                        letterSpacing: "-0.02em",
                        color: "var(--body-text)",
                      }}
                    >
                      {s.v}
                    </div>
                    <div className="t-label mt-1.5" style={{ fontSize: "0.6rem" }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={190}>
              <MagneticBtn
                href="/Ahmad_Raza_CV.pdf"
                external
                className="mt-10 inline-flex items-center gap-2 t-label cursor-pointer"
                style={{
                  padding: "11px 0",
                  fontSize: "0.68rem",
                  color: "var(--body-muted)",
                  background: "transparent",
                  opacity: 0.8,
                }}
              >
                Download CV <Download size={12} strokeWidth={2} />
              </MagneticBtn>
            </Reveal>
          </div>

          {/* RIGHT — Photo */}
          <Reveal delay={60} className="relative">
            <div className="relative overflow-hidden">
              <motion.img
                src={ahmadPhoto}
                alt="Ahmad Raza"
                className="w-full object-cover block"
                style={{ aspectRatio: "3 / 4", filter: "grayscale(8%) brightness(0.95)" }}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
              />
              {/* Caption bar at bottom of photo */}
              <div
                className="absolute inset-x-0 bottom-0 px-5 py-4"
                style={{
                  background: "linear-gradient(to top, oklch(0.13 0.018 58 / 0.96) 0%, transparent 100%)",
                }}
              >
                <span className="t-label" style={{ fontSize: "0.58rem", color: "var(--body-dim)" }}>
                  Full Stack Developer · Karachi
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   PROJECTS — dark, editorial numbered rows
   ═══════════════════════════════════════════════════════════ */
function Projects() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section
      id="work"
      className="relative z-10 py-24 md:py-36"
      style={{ background: "var(--body-bg)" }}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">

        <Reveal className="mb-8">
          <span className="t-label" style={{ color: "var(--accent)", fontSize: "0.875rem", letterSpacing: "0.18em" }}>Projects</span>
          <h2 className="t-headline mt-3">
            Built. Shipped.<br />Iterated.
          </h2>
        </Reveal>

        <div>
          {PROJECTS.map((p, i) => (
            <Reveal key={p.id} delay={i * 50} y={16}>
              <ProjectRow
                p={p}
                active={active === p.id}
                onHover={v => setActive(v ? p.id : null)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectRow({
  p, active, onHover,
}: {
  p: typeof PROJECTS[0]; active: boolean; onHover: (v: boolean) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [spotPos, setSpotPos] = useState({ x: 0, y: 0, show: false });

  return (
    <div
      ref={ref}
      onMouseMove={e => {
        const r = ref.current?.getBoundingClientRect();
        if (r) setSpotPos({ x: e.clientX - r.left, y: e.clientY - r.top, show: true });
      }}
      onMouseLeave={() => { setSpotPos(p => ({ ...p, show: false })); onHover(false); }}
      onMouseEnter={() => onHover(true)}
      className="relative"
      style={{ borderBottom: "1px solid var(--border)" }}
    >
      {/* Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotPos.show ? 1 : 0,
          background: `radial-gradient(380px circle at ${spotPos.x}px ${spotPos.y}px, oklch(0.60 0.058 62 / 0.07) 0%, transparent 70%)`,
        }}
      />

      <motion.div
        animate={{ paddingLeft: active ? 10 : 0, paddingRight: active ? 10 : 0 }}
        transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
        className="relative z-10 py-8 transition-colors duration-200"
        style={{ background: active ? "var(--body-raised)" : "transparent" }}
      >
        <div
          className="grid items-start gap-x-6 md:gap-x-10"
          style={{ gridTemplateColumns: "2.5rem 1fr auto" }}
        >
          {/* ID */}
          <div className="pt-1">
            <span className="t-label" style={{ fontSize: "0.575rem", color: "var(--body-dim)" }}>
              {p.id}
            </span>
          </div>

          {/* Content */}
          <div>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="t-title" style={{ fontSize: "clamp(0.95rem, 1.8vw, 1.15rem)" }}>
                {p.title}
              </span>
              <span className="t-label" style={{ fontSize: "0.575rem", color: "var(--body-dim)" }}>
                {p.year}
              </span>
              <span className="t-label" style={{ fontSize: "0.55rem", color: "var(--body-dim)", opacity: 0.65 }}>
                {p.scope}
              </span>
            </div>

            <AnimatePresence>
              {active && (
                <motion.p
                  className="t-body mt-3 max-w-[56ch]"
                  style={{ fontSize: "0.9rem" }}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25, ease: EASE_OUT }}
                >
                  {p.desc}
                </motion.p>
              )}
            </AnimatePresence>

            <div className="flex flex-wrap gap-3 mt-3">
              {p.tags.map(t => (
                <span
                  key={t}
                  className="t-label"
                  style={{
                    fontSize: "0.555rem",
                    color: "var(--body-dim)",
                    opacity: 0.8,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Arrow */}
          <motion.div
            className="pt-1"
            animate={{ x: active ? 3 : 0, y: active ? -3 : 0, color: active ? "var(--accent)" : "var(--body-dim)" }}
            transition={{ duration: 0.18 }}
          >
            {p.url ? (
              <a href={p.url} target="_blank" rel="noopener noreferrer">
                <ArrowUpRight size={17} strokeWidth={1.75} />
              </a>
            ) : (
              <ArrowUpRight size={17} strokeWidth={1.75} />
            )}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   SKILLS — SVG logo grid, monochrome with hover brand color
   ═══════════════════════════════════════════════════════════ */

function SkillLogo({ name, slug, color }: { name: string; slug: string; color: string }) {
  const [hovered, setHovered] = useState(false);
  /* Monochrome default uses body-muted hex; hover shows brand color via CDN */
  const monoUrl   = `https://cdn.simpleicons.org/${slug}/8a7f74`;
  const brandUrl  = `https://cdn.simpleicons.org/${slug}/${color}`;

  return (
    <motion.div
      className="flex flex-col items-center gap-2.5 cursor-default"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: EASE_OUT }}
    >
      <div className="w-9 h-9 flex items-center justify-center">
        <img
          src={hovered ? brandUrl : monoUrl}
          alt={name}
          width={28}
          height={28}
          style={{ transition: "opacity 0.2s ease", opacity: hovered ? 1 : 0.7 }}
          loading="lazy"
        />
      </div>
      <span
        className="t-label"
        style={{
          fontSize: "0.56rem",
          color: hovered ? "var(--body-text)" : "var(--body-dim)",
          transition: "color 0.2s ease",
        }}
      >
        {name}
      </span>
    </motion.div>
  );
}

function Skills() {
  return (
    <section
      id="skills"
      className="relative z-10 py-24 md:py-36"
      style={{ background: "var(--body-bg)" }}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">

        <Reveal className="mb-16 md:mb-24">
          <span className="t-label" style={{ color: "var(--accent)", fontSize: "0.875rem", letterSpacing: "0.18em" }}>Skills</span>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-12 lg:gap-20 items-start">
          <Reveal>
            <h2 className="t-headline" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.75rem)", maxWidth: "9ch" }}>
              What I work with.
            </h2>
          </Reveal>

          <div className="space-y-12">
            {SKILL_GROUPS.map((g, gi) => (
              <Reveal key={g.cat} delay={gi * 60} y={20}>
                <div>
                  <div className="pb-4 mb-6">
                    <span className="t-label" style={{ color: "var(--accent)", fontSize: "0.6rem" }}>
                      {g.cat}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-8 md:gap-10">
                    {g.skills.map(s => (
                      <SkillLogo key={s.name} name={s.name} slug={s.slug} color={s.color} />
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section
      className="relative z-10 py-16 md:py-24"
      style={{ background: "var(--body-bg)" }}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <Reveal className="mb-8">
          <span className="t-label" style={{ color: "var(--accent)", fontSize: "0.875rem", letterSpacing: "0.18em" }}>Certifications</span>
        </Reveal>
        <Reveal delay={60} y={16}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: "Core Java Specialization", issuer: "Coursera · 2025 · Grade A", href: "/certs/core-java-specialization.pdf" },
              { title: "Data Science with Python", issuer: "Omni Academy · 2024 · Grade A", href: "/certs/data-science-python.jpg" },
              { title: "Google AI Essentials", issuer: "Google · Coursera · 2025", href: "/certs/AhmadRaza_CS_GoogleAI.pdf" },
              { title: "DevOps Engineering", issuer: "NED CCEE · 2024 · 3 months", href: "/certs/DevOps_Certificate.webp" },
              { title: "Web Development with Freelancing", issuer: "TPC · 2023", href: "/certs/FRONTEND_WEB_DEV.webp" },
            ].map((c, i, arr) => (
              <CertCard key={i} cert={c} isLast={i === arr.length - 1} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CertCard({
  cert, isLast,
}: {
  cert: { title: string; issuer: string; href: string | null };
  isLast: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, show: false });

  return (
    <div
      ref={ref}
      onMouseMove={e => {
        const r = ref.current?.getBoundingClientRect();
        if (r) setPos({ x: e.clientX - r.left, y: e.clientY - r.top, show: true });
      }}
      onMouseLeave={() => setPos(p => ({ ...p, show: false }))}
      className="relative overflow-hidden p-7"
      style={{ background: "var(--body-raised)" }}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.show ? 1 : 0,
          background: `radial-gradient(260px circle at ${pos.x}px ${pos.y}px, oklch(0.60 0.058 62 / 0.10) 0%, transparent 70%)`,
        }}
      />
      <span className="t-label block mb-3 relative z-10" style={{ fontSize: "0.56rem", color: "var(--body-dim)" }}>
        Certificate
      </span>
      {cert.href ? (
        <a
          href={cert.href}
          target="_blank"
          rel="noreferrer"
          className="t-title block relative z-10 transition-colors duration-150"
          style={{ fontSize: "0.9375rem", cursor: "pointer" }}
          onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
          onMouseLeave={e => (e.currentTarget.style.color = "var(--body-text)")}
        >
          {cert.title} <ArrowUpRight size={11} strokeWidth={2} className="inline ml-1 opacity-50" />
        </a>
      ) : (
        <span className="t-title block relative z-10" style={{ fontSize: "0.9375rem" }}>
          {cert.title}
        </span>
      )}
      <p className="t-label mt-2 relative z-10" style={{ fontSize: "0.56rem" }}>{cert.issuer}</p>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   EXPERIENCE + EDUCATION — dark, editorial rows
   ═══════════════════════════════════════════════════════════ */
function Experience() {
  return (
    <section
      id="experience"
      className="relative z-10 py-24 md:py-28"
      style={{ background: "var(--body-bg)" }}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">

        <Reveal className="mb-16 md:mb-24">
          <span className="t-label" style={{ color: "var(--accent)", fontSize: "0.875rem", letterSpacing: "0.18em" }}>Journey</span>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-16 lg:gap-24">

          {/* LEFT — Work + Education */}
          <div>
            <Reveal>
              <h2 className="t-headline">
                Where I've worked<br />and studied.
              </h2>
            </Reveal>

            {/* Work */}
            <div className="mt-12">
              <Reveal>
                <span className="t-label block mb-6" style={{ fontSize: "0.6rem", color: "var(--body-dim)" }}>
                  Work Experience
                </span>
              </Reveal>
              {EXPERIENCE.map((e, i) => (
                <Reveal key={i} delay={i * 70} y={16}>
                  <div
                    className="py-7 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-2"
                    style={{ borderBottom: "1px solid var(--border)" }}
                  >
                    <div>
                      <span
                        style={{
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                          fontStyle: "italic",
                          fontWeight: 600,
                          fontSize: "clamp(1rem, 2vw, 1.25rem)",
                          color: "var(--body-text)",
                          display: "block",
                        }}
                      >
                        {e.role}
                      </span>
                      <span className="t-label mt-1 block" style={{ fontSize: "0.6rem", color: "var(--accent)" }}>
                        {e.org}
                      </span>
                      <p className="t-body mt-3 max-w-[52ch]" style={{ fontSize: "0.9rem" }}>
                        {e.desc}
                      </p>
                    </div>
                    <span className="t-label" style={{ fontSize: "0.58rem", color: "var(--body-dim)", whiteSpace: "nowrap", paddingTop: "3px" }}>
                      {e.period}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Education */}
            <div className="mt-12">
              <Reveal>
                <span className="t-label block mb-6" style={{ fontSize: "0.6rem", color: "var(--body-dim)" }}>
                  Education
                </span>
              </Reveal>
              {EDUCATION.map((e, i) => (
                <Reveal key={i} delay={i * 60} y={16}>
                  <div
                    className="py-7 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-2"
                    style={{ borderBottom: "1px solid var(--border)" }}
                  >
                    <div>
                      <span
                        style={{
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                          fontStyle: "italic",
                          fontWeight: 600,
                          fontSize: "clamp(1rem, 2vw, 1.2rem)",
                          color: "var(--body-text)",
                          display: "block",
                        }}
                      >
                        {e.degree}
                      </span>
                      <span className="t-label mt-1 block" style={{ fontSize: "0.6rem", color: "var(--body-muted)" }}>
                        {e.school}
                      </span>
                    </div>
                    <span className="t-label" style={{ fontSize: "0.58rem", color: "var(--body-dim)", whiteSpace: "nowrap", paddingTop: "3px" }}>
                      {e.meta}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* RIGHT — Huawei photo card */}
          <Reveal delay={100} y={28} className="lg:mt-24">
            <div className="overflow-hidden">
              <div className="relative">
                <img
                  src={huaweiPhoto}
                  alt="Ahmad receiving Huawei Brand Ambassador recognition at NED University"
                  className="w-full object-cover block"
                  style={{ aspectRatio: "4 / 3", filter: "grayscale(10%) brightness(0.92)" }}
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: "linear-gradient(to top, var(--body-raised) 0%, transparent 55%)" }}
                />
              </div>
              <div
                className="px-6 py-6"
                style={{ background: "var(--body-raised)" }}
              >
                <span className="t-label block" style={{ color: "var(--accent)", fontSize: "0.58rem" }}>
                  Recognition · 2024
                </span>
                <span
                  className="block mt-2"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontStyle: "italic",
                    fontWeight: 600,
                    fontSize: "1.1rem",
                    color: "var(--body-text)",
                  }}
                >
                  Huawei Brand Ambassador
                </span>
                <p className="t-body mt-2.5" style={{ fontSize: "0.875rem" }}>
                  Represented Huawei's CCN certification program at NED University,
                  helping peers access fully-paid industry certifications.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   CONTACT — video re-emerges, light zone returns
   ═══════════════════════════════════════════════════════════ */
/* ═══════════════════════════════════════════════════════════
   CONTACT / CTA — the only footer, merged
   Light zone re-emerges over fixed video.
   4 equal floating social cards + mailto headline + CTAs.
   ═══════════════════════════════════════════════════════════ */
const SOCIAL_CARDS = [
  {
    label: "Phone",
    value: "+92 316-2177433",
    href: "tel:+923162177433",
    icon: Phone,
    external: false,
  },
  {
    label: "Location",
    value: "Karachi,\nPakistan",
    href: null,
    icon: MapPin,
    external: false,
  },
  {
    label: "GitHub",
    value: "github.com/\nahmadraza",
    href: "https://github.com/ahmadraza",
    icon: Github,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/\nahmad-raza27",
    href: "https://www.linkedin.com/in/ahmad-raza27/",
    icon: Linkedin,
    external: true,
  },
] as const;

function SocialCard({
  card, index,
}: {
  card: typeof SOCIAL_CARDS[number];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const Icon = card.icon;
  const isClickable = card.href !== null;
  const Tag = isClickable ? motion.a : motion.div;
  const tagProps = isClickable
    ? { href: card.href!, target: card.external ? "_blank" : undefined, rel: card.external ? "noreferrer" : undefined }
    : {};

  return (
    <Tag
      {...(tagProps as Record<string, unknown>)}
      className={`flex flex-col justify-between p-6 ${isClickable ? "cursor-pointer" : "cursor-default"}`}
      style={{
        background: hovered ? "var(--body-raised)" : "var(--body-subtle)",
        minHeight: "140px",
        transition: "background 0.22s ease, box-shadow 0.22s ease",
        boxShadow: hovered ? "0 8px 24px oklch(0 0 0 / 0.18)" : "none",
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.12 + index * 0.07, duration: 0.55, ease: EASE_OUT }}
      whileHover={{ y: -4 }}
    >
      {/* Top row — icon + label */}
      <div className="flex items-center justify-between">
        <Icon
          size={15}
          strokeWidth={1.6}
          style={{ color: hovered ? "var(--accent)" : "var(--body-muted)" }}
        />
        {isClickable && (
          <motion.div
            animate={{ x: hovered ? 2 : 0, y: hovered ? -2 : 0 }}
            transition={{ duration: 0.18 }}
          >
            <ArrowUpRight
              size={13}
              strokeWidth={1.75}
              style={{ color: hovered ? "var(--accent)" : "var(--body-dim)" }}
            />
          </motion.div>
        )}
      </div>

      {/* Bottom — label + value */}
      <div className="mt-4">
        <span
          className="t-label block mb-1.5"
          style={{ fontSize: "0.575rem", color: "var(--body-dim)" }}
        >
          {card.label}
        </span>
        <span
          className="t-body block"
          style={{
            fontSize: "0.8rem",
            lineHeight: 1.4,
            color: "var(--body-text)",
            whiteSpace: "pre-line",
            fontWeight: 500,
            fontFamily: "'Inter', sans-serif",
          }}
        >
          {card.value}
        </span>
      </div>
    </Tag>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative z-10 pt-16 pb-28 md:pb-36" style={{ background: "var(--body-bg)" }}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">

        {/* Eyebrow */}
        <Reveal className="mb-10">
          <span className="t-label" style={{ color: "var(--accent)", fontSize: "0.875rem", letterSpacing: "0.18em" }}>Let's work together</span>
        </Reveal>

        {/* Giant mailto headline */}
        <Reveal delay={30} y={28}>
          <a
            href="mailto:ahmadraza27.bckk@gmail.com"
            className="block"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: "italic",
              fontWeight: 600,
              fontSize: "clamp(1.6rem, 4.2vw, 3.8rem)",
              color: "var(--body-text)",
              lineHeight: 1.08,
              transition: "opacity 0.2s",
              wordBreak: "break-word",
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = "0.55")}
            onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
          >
            ahmadraza27.bckk@gmail.com
            <span className="inline-block ml-2 align-middle" style={{ color: "var(--accent)" }}>
              <ArrowUpRight size={22} strokeWidth={1.75} />
            </span>
          </a>
        </Reveal>

        {/* 4 equal social cards */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3">
          {SOCIAL_CARDS.map((card, i) => (
            <SocialCard key={card.label} card={card} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   ROOT
   ═══════════════════════════════════════════════════════════ */
export default function Portfolio() {
  useLenis();
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    const onReady = () => setVideoReady(true);
    vid.addEventListener("canplay", onReady, { once: true });
    /* Fallback — never block for more than 4s */
    const t = setTimeout(() => setVideoReady(true), 4000);
    return () => { vid.removeEventListener("canplay", onReady); clearTimeout(t); };
  }, []);

  return (
    <div className="grain">
      <LoadingScreen done={videoReady} />
      <ScrollProgress />
      <Nav />

      {/* Fixed video behind everything */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true"
        style={{ width: "100vw", height: "100vh" }}
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="bg-video"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.97)",
          }}
        >
          <source src={VIDEO_URL} type="video/mp4" />
        </video>
      </div>

      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Certifications />
      <Contact />
    </div>
  );
}
