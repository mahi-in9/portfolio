import { motion } from "framer-motion";
import Award from "lucide-react/dist/esm/icons/award";
import ExternalLink from "lucide-react/dist/esm/icons/external-link";
import Tilt3DCard from "./Tilt3DCard";
import { ACHIEVEMENTS } from "../data/portfolioData";

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 px-4">
      <div className="gold-divider h-px w-full max-w-5xl mx-auto mb-20" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#9a6f25] dark:text-[#d9b26f] mb-3">
            Recognition
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 dark:text-[#f8f5ef] tracking-tight mb-4">
            Achievements &amp;{" "}
            <span className="font-editorial italic font-medium text-gold-gradient">
              certificates
            </span>
          </h2>
        </motion.div>

        <div
          className={`grid gap-6 ${
            ACHIEVEMENTS.length === 1
              ? "max-w-xl mx-auto"
              : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {ACHIEVEMENTS.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <Tilt3DCard maxTilt={6} scale={1.02} className="rounded-3xl">
                <div className="luxury-card rounded-3xl p-7 flex flex-col">
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-[#c9a25d]/15 border border-[#c9a25d]/30 text-[#9a6f25] dark:text-[#e5c07b] flex items-center justify-center shrink-0">
                      <Award className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-medium text-slate-700 dark:text-[#e8e3d8] bg-slate-900/5 dark:bg-white/5 border border-[#c9a25d]/20 px-3 py-1 rounded-full">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-[#f8f5ef] mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-sm font-medium text-[#9a6f25] dark:text-[#d9b26f] mb-3">
                    {cert.issuer}
                  </p>

                  {cert.description && (
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                      {cert.description}
                    </p>
                  )}

                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center justify-center gap-2 bg-[#141418] hover:bg-[#9a6f25] dark:bg-gradient-to-r dark:from-[#e5c07b] dark:to-[#c9a25d] text-[#faf8f4] dark:text-[#0b0b0f] px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
                  >
                    <span>View Certificate</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
