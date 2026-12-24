import { motion } from "framer-motion";
import Briefcase from "lucide-react/dist/esm/icons/briefcase";
import MapPin from "lucide-react/dist/esm/icons/map-pin";
import Calendar from "lucide-react/dist/esm/icons/calendar";
import CheckCircle2 from "lucide-react/dist/esm/icons/check-circle-2";
import Tilt3DCard from "./Tilt3DCard";
import { EXPERIENCE } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#9a6f25] dark:text-[#d9b26f] mb-3">
            Experience
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 dark:text-[#f8f5ef] tracking-tight">
            Where I&apos;m{" "}
            <span className="font-editorial italic font-medium text-gold-gradient">
              building
            </span>{" "}
            now
          </h2>
        </motion.div>

        <div className="space-y-8">
          {EXPERIENCE.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
            >
              <Tilt3DCard maxTilt={5} scale={1.015} className="rounded-[2rem]">
                <div className="luxury-card rounded-[2rem] p-7 sm:p-10 relative overflow-hidden">
                  {/* Subtle top champagne accent bar */}
                  <div
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#c9a25d] to-transparent opacity-70"
                  />

                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-3">
                        {item.current && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/12 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Currently Building
                          </span>
                        )}
                        {item.badge && (
                          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#c9a25d]/15 border border-[#c9a25d]/30 text-[#8a621f] dark:text-[#f0d59b] text-xs font-semibold">
                            {item.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#f8f5ef] mb-1">
                        {item.role}
                      </h3>

                      <div className="flex items-center gap-2 text-[#9a6f25] dark:text-[#e5c07b] font-semibold text-base sm:text-lg">
                        <Briefcase className="w-4 h-4 shrink-0" />
                        <span>{item.company}</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 md:items-end shrink-0">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#c9a25d]/10 border border-[#c9a25d]/20 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-[#9a6f25] dark:text-[#e5c07b]" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                        <MapPin className="w-3.5 h-3.5 text-[#9a6f25] dark:text-[#e5c07b] shrink-0" />
                        <span>{item.location}</span>
                      </span>
                    </div>
                  </div>

                  <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
                    {item.summary}
                  </p>

                  <ul className="space-y-3 mb-7">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm sm:text-base text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#c9a25d] shrink-0 mt-1" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-5 border-t border-[#c9a25d]/15">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium px-3 py-1.5 rounded-full bg-slate-900/5 dark:bg-white/5 border border-[#c9a25d]/20 text-slate-700 dark:text-[#e8e3d8]"
                      >
                        {tech}
                      </span>
                    ))}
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
