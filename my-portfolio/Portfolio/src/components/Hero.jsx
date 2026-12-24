import { useState, useEffect } from "react";
import { useSpring, animated, to } from "@react-spring/web";
import ArrowDown from "lucide-react/dist/esm/icons/arrow-down";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import Download from "lucide-react/dist/esm/icons/download";
import Github from "lucide-react/dist/esm/icons/github";
import Linkedin from "lucide-react/dist/esm/icons/linkedin";
import Mail from "lucide-react/dist/esm/icons/mail";
import Briefcase from "lucide-react/dist/esm/icons/briefcase";
import Sparkles from "lucide-react/dist/esm/icons/sparkles";
import MagneticButton from "./MagneticButton";
import { PROFILE, downloadResume } from "../data/portfolioData";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  // Smooth entrance springs
  const heroEntrance = useSpring({
    from: { opacity: 0, y: 24 },
    to: { opacity: 1, y: 0 },
    config: { mass: 1, tension: 170, friction: 24 },
  });

  // 3D mouse-parallax stage
  const [{ mx, my }, parallaxApi] = useSpring(() => ({
    mx: 0,
    my: 0,
    config: { mass: 1.5, tension: 120, friction: 26 },
  }));

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const handlePointerMove = (e) => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    parallaxApi.start({ mx: x, my: y });
  };

  const handlePointerLeave = () => {
    parallaxApi.start({ mx: 0, my: 0 });
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-screen flex items-center justify-center px-4 pt-28 pb-16 overflow-hidden bg-luxury-grid"
    >
      {/* Ambient 3D floating spotlights */}
      <animated.div
        aria-hidden="true"
        style={{
          transform: to(
            [mx, my],
            (x, y) => `translate3d(${x * -32}px, ${y * -24}px, 0)`
          ),
        }}
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[38rem] h-[26rem] rounded-full bg-gradient-to-tr from-[#c9a25d]/22 via-[#e5c07b]/12 to-transparent blur-3xl dark:from-[#c9a25d]/16 dark:via-[#a67c37]/10"
      />
      <animated.div
        aria-hidden="true"
        style={{
          transform: to(
            [mx, my],
            (x, y) => `translate3d(${x * 26}px, ${y * 22}px, 0)`
          ),
        }}
        className="pointer-events-none absolute bottom-16 right-1/4 w-72 h-72 rounded-full bg-[#c9a25d]/10 blur-3xl"
      />

      {/* Decorative 3D floating cards on desktop */}
      <animated.div
        aria-hidden="true"
        style={{
          transform: to(
            [mx, my],
            (x, y) =>
              `perspective(900px) translate3d(${x * -24}px, ${y * -18}px, 0) rotateY(${x * 10}deg) rotateX(${y * -8}deg)`
          ),
        }}
        className="hidden xl:flex items-center gap-3 luxury-card rounded-2xl px-4 py-3 absolute left-14 top-1/3 z-10"
      >
        <div className="w-9 h-9 rounded-xl bg-[#c9a25d]/15 text-[#9a6f25] dark:text-[#e5c07b] flex items-center justify-center">
          <Briefcase className="w-4 h-4" />
        </div>
        <div className="text-left">
          <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Currently
          </p>
          <p className="text-xs font-semibold text-slate-900 dark:text-[#f4f1ea]">
            Velora · Inven8 Tech
          </p>
        </div>
      </animated.div>

      <animated.div
        aria-hidden="true"
        style={{
          transform: to(
            [mx, my],
            (x, y) =>
              `perspective(900px) translate3d(${x * 28}px, ${y * 20}px, 0) rotateY(${x * -10}deg) rotateX(${y * 8}deg)`
          ),
        }}
        className="hidden xl:flex items-center gap-3 luxury-card rounded-2xl px-4 py-3 absolute right-14 bottom-1/3 z-10"
      >
        <div className="w-9 h-9 rounded-xl bg-[#c9a25d]/15 text-[#9a6f25] dark:text-[#e5c07b] flex items-center justify-center">
          <Sparkles className="w-4 h-4" />
        </div>
        <div className="text-left">
          <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Focus
          </p>
          <p className="text-xs font-semibold text-slate-900 dark:text-[#f4f1ea]">
            0 → 1 Full-Stack Craft
          </p>
        </div>
      </animated.div>

      {/* Main Content */}
      <animated.div
        style={{
          opacity: heroEntrance.opacity,
          transform: heroEntrance.y.to((y) => `translate3d(0, ${y}px, 0)`),
        }}
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        {/* 3D Portrait Ring */}
        <div className="flex flex-col items-center gap-6 mb-9">
          <animated.div
            style={{
              transform: to(
                [mx, my],
                (x, y) =>
                  `perspective(900px) rotateX(${y * -8}deg) rotateY(${x * 10}deg)`
              ),
              transformStyle: "preserve-3d",
            }}
            className="relative"
          >
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full p-[3px] bg-gradient-to-br from-[#f7e7c1] via-[#c9a25d] to-[#6e4d17] shadow-2xl shadow-[#c9a25d]/25">
              <img
                src={PROFILE.photo}
                alt={PROFILE.name}
                className="w-full h-full rounded-full object-cover object-top border-[3px] border-[#faf8f4] dark:border-[#07070a]"
              />
            </div>
            <span
              title="Currently building at Velora"
              className="absolute bottom-1.5 right-1.5 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#faf8f4] dark:border-[#07070a] shadow"
            />
          </animated.div>

          <button
            onClick={() => scrollToSection("experience")}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full luxury-card text-xs sm:text-sm font-medium text-slate-800 dark:text-[#e8e3d8] hover:border-[#c9a25d]/50 transition-colors cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{PROFILE.availability}</span>
          </button>
        </div>

        {/* Luxury Editorial Headline */}
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#9a6f25] dark:text-[#d9b26f] mb-4">
          {PROFILE.name}
        </p>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-[#f8f5ef] leading-[1.06] mb-6">
          Crafting{" "}
          <span className="font-editorial italic font-medium text-gold-gradient">
            timeless
          </span>{" "}
          digital products
        </h1>

        {/* Rotating Role */}
        <div className="h-8 mb-6 flex items-center justify-center">
          <p
            key={PROFILE.roles[roleIndex]}
            className="text-base sm:text-xl font-medium text-slate-600 dark:text-slate-300 tracking-wide transition-opacity duration-500"
          >
            {PROFILE.roles[roleIndex]}
          </p>
        </div>

        <p className="text-sm sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10">
          {PROFILE.tagline}
        </p>

        {/* Magnetic CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <MagneticButton
            onClick={() => scrollToSection("projects")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#141418] hover:bg-[#9a6f25] dark:bg-gradient-to-r dark:from-[#f0d59b] dark:via-[#d9b26f] dark:to-[#b8893a] text-[#faf8f4] dark:text-[#0b0b0f] text-sm sm:text-base font-semibold shadow-xl shadow-[#c9a25d]/20 transition-colors cursor-pointer"
          >
            <span>Explore Selected Work</span>
            <ArrowRight className="w-4 h-4" />
          </MagneticButton>

          <MagneticButton
            onClick={downloadResume}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full luxury-card text-slate-900 dark:text-[#f4f1ea] hover:border-[#c9a25d]/60 text-sm sm:text-base font-medium transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 text-[#9a6f25] dark:text-[#e5c07b]" />
            <span>Download Resume</span>
          </MagneticButton>
        </div>

        {/* Minimal Socials */}
        <div className="flex items-center justify-center gap-3">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-11 h-11 rounded-full luxury-card text-slate-700 dark:text-slate-300 hover:text-[#9a6f25] dark:hover:text-[#e5c07b] flex items-center justify-center transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-11 h-11 rounded-full luxury-card text-slate-700 dark:text-slate-300 hover:text-[#9a6f25] dark:hover:text-[#e5c07b] flex items-center justify-center transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="w-11 h-11 rounded-full luxury-card text-slate-700 dark:text-slate-300 hover:text-[#9a6f25] dark:hover:text-[#e5c07b] flex items-center justify-center transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        <button
          onClick={() => scrollToSection("experience")}
          aria-label="Scroll to Experience section"
          className="mt-14 inline-flex items-center justify-center w-9 h-9 rounded-full text-[#9a6f25]/70 dark:text-[#d9b26f]/70 hover:text-[#c9a25d] transition-colors cursor-pointer animate-bounce"
        >
          <ArrowDown className="w-5 h-5" />
        </button>
      </animated.div>
    </section>
  );
}
