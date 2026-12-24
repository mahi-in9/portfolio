import { useState, useEffect } from "react";
import Sun from "lucide-react/dist/esm/icons/sun";
import Moon from "lucide-react/dist/esm/icons/moon";
import Menu from "lucide-react/dist/esm/icons/menu";
import X from "lucide-react/dist/esm/icons/x";
import ExternalLink from "lucide-react/dist/esm/icons/external-link";
import { useTheme } from "../context/ThemeContext";
import { NAV_ITEMS, PROFILE, downloadResume } from "../data/portfolioData";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { darkMode, toggleDarkMode } = useTheme();

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
      const scrollY = window.scrollY + 180;
      let current = "home";

      NAV_ITEMS.forEach((item) => {
        const section = document.getElementById(item.id);
        if (!section) return;
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollY >= top && scrollY < top + height) {
          current = item.id;
        }
      });

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-50 px-4">
        <nav
          aria-label="Primary navigation"
          className={`mx-auto max-w-6xl rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between transition-all duration-300 border backdrop-blur-xl ${
            scrolled
              ? "bg-white/85 dark:bg-[#0d0d13]/85 shadow-xl shadow-black/5 dark:shadow-black/50 border-[#c9a25d]/30"
              : "bg-white/65 dark:bg-[#0d0d13]/60 border-[#c9a25d]/15"
          }`}
        >
          {/* Monogram */}
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-2.5 cursor-pointer group"
            aria-label="Go to top"
          >
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#e5c07b] via-[#c9a25d] to-[#8a621f] text-[#0b0b0f] text-xs font-bold flex items-center justify-center shadow-md shadow-[#c9a25d]/20 group-hover:scale-105 transition-transform">
              {PROFILE.initials}
            </span>
            <span className="font-semibold tracking-tight text-slate-900 dark:text-[#f4f1ea] hidden sm:inline">
              {PROFILE.shortName}
              <span className="text-[#c9a25d]">.</span>
            </span>
          </button>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? "bg-[#c9a25d]/15 text-[#9a6f25] dark:text-[#e5c07b]"
                      : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-[#c9a25d]/10"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleDarkMode}
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              className="w-9 h-9 rounded-full flex items-center justify-center text-slate-700 dark:text-[#e5c07b] hover:bg-[#c9a25d]/15 transition-colors cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href={PROFILE.resumeViewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#141418] hover:bg-[#9a6f25] dark:bg-gradient-to-r dark:from-[#e5c07b] dark:to-[#c9a25d] dark:hover:brightness-110 text-[#faf8f4] dark:text-[#0b0b0f] px-4 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap shadow-sm"
            >
              <span>Resume</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center text-slate-800 dark:text-[#f4f1ea] hover:bg-[#c9a25d]/15 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end lg:hidden"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="w-72 max-w-[85vw] h-full bg-[#faf8f4] dark:bg-[#0d0d13] shadow-2xl p-6 flex flex-col justify-between border-l border-[#c9a25d]/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#e5c07b] to-[#8a621f] text-[#0b0b0f] text-xs font-bold flex items-center justify-center">
                    {PROFILE.initials}
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-[#f4f1ea]">
                    {PROFILE.shortName}
                  </span>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-[#c9a25d]/15 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const active = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? "bg-[#c9a25d]/15 text-[#9a6f25] dark:text-[#e5c07b]"
                          : "text-slate-700 dark:text-slate-300 hover:bg-[#c9a25d]/10"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 border-t border-[#c9a25d]/20">
              <button
                onClick={() => {
                  setMenuOpen(false);
                  downloadResume();
                }}
                className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#e5c07b] to-[#c9a25d] text-[#0b0b0f] px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
              >
                <span>View &amp; Download Resume</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
