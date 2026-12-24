import { motion } from "framer-motion";
import MapPin from "lucide-react/dist/esm/icons/map-pin";
import Briefcase from "lucide-react/dist/esm/icons/briefcase";
import Sparkles from "lucide-react/dist/esm/icons/sparkles";
import Tilt3DCard from "./Tilt3DCard";
import { PROFILE, STATS } from "../data/portfolioData";

const badgeIcons = [MapPin, Briefcase, Sparkles];

export default function About() {
  return (
    <section id="about" className="relative py-24 px-4">
      <div className="gold-divider h-px w-full max-w-5xl mx-auto mb-20" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#9a6f25] dark:text-[#d9b26f] mb-3">
            About Me
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 dark:text-[#f8f5ef] tracking-tight max-w-3xl mx-auto leading-tight">
            {PROFILE.aboutHeading}
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-6"
          >
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed"
              >
                {paragraph}
              </p>
            ))}

            <div className="flex flex-wrap gap-3 pt-2">
              {PROFILE.badges.map((badge, index) => {
                const Icon = badgeIcons[index] || Sparkles;
                return (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full luxury-card text-sm font-medium text-slate-800 dark:text-[#e8e3d8]"
                  >
                    <Icon className="w-4 h-4 text-[#9a6f25] dark:text-[#e5c07b]" />
                    {badge}
                  </span>
                );
              })}
            </div>
          </motion.div>

          {/* 3D React Spring Portrait */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 flex justify-center"
          >
            <Tilt3DCard maxTilt={12} scale={1.03} className="rounded-[2rem]">
              <div className="relative w-72 h-80 sm:w-80 sm:h-96 rounded-[2rem] p-2.5 luxury-card shadow-2xl">
                <img
                  src={PROFILE.photo}
                  alt={PROFILE.name}
                  className="w-full h-full object-cover object-top rounded-[1.5rem]"
                />

                {/* Subtle floating bottom glass plate */}
                <div
                  style={{ transform: "translateZ(30px)" }}
                  className="absolute left-5 right-5 bottom-5 px-4 py-3 rounded-2xl bg-[#0b0b0f]/75 backdrop-blur-md border border-[#e5c07b]/25 text-white flex items-center justify-between"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#f0d59b]">
                      {PROFILE.shortName} · {PROFILE.nickname}
                    </p>
                    <p className="text-[11px] text-slate-300">
                      Velora · Inven8 Tech
                    </p>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>
        </div>

        {/* 3D Stat Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <Tilt3DCard maxTilt={9} scale={1.04} className="rounded-2xl h-full">
                <div className="luxury-card rounded-2xl p-6 text-center h-full">
                  <div className="text-3xl sm:text-4xl font-bold text-gold-gradient mb-1.5">
                    {stat.number}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
