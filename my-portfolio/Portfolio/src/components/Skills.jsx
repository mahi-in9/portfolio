import { useState } from "react";
import { motion } from "framer-motion";
import Tilt3DCard from "./Tilt3DCard";
import { SKILL_CATEGORIES } from "../data/portfolioData";

export default function Skills() {
  const [activeTab, setActiveTab] = useState("all");

  const tabs = [
    { id: "all", label: "All Skills" },
    ...SKILL_CATEGORIES.map((category) => ({
      id: category.id,
      label: category.label,
    })),
  ];

  const visibleCategories =
    activeTab === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((category) => category.id === activeTab);

  return (
    <section id="skills" className="relative py-24 px-4">
      <div className="gold-divider h-px w-full max-w-5xl mx-auto mb-20" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#9a6f25] dark:text-[#d9b26f] mb-3">
            Tech Stack
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 dark:text-[#f8f5ef] tracking-tight mb-4">
            Skills &amp;{" "}
            <span className="font-editorial italic font-medium text-gold-gradient">
              craft
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            The technologies and tools I use daily to architect and ship modern
            web products.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-[#141418] text-[#faf8f4] dark:bg-gradient-to-r dark:from-[#e5c07b] dark:to-[#c9a25d] dark:text-[#0b0b0f] shadow-md"
                    : "luxury-card text-slate-700 dark:text-slate-300 hover:border-[#c9a25d]/50"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="space-y-10">
          {visibleCategories.map((category) => (
            <div key={category.id}>
              {activeTab === "all" && (
                <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9a6f25] dark:text-[#d9b26f] mb-4">
                  {category.label}
                </h3>
              )}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.3, delay: index * 0.04 }}
                  >
                    <Tilt3DCard maxTilt={10} scale={1.04} className="rounded-2xl">
                      <div className="group luxury-card rounded-2xl p-4 flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-xl bg-slate-900/5 dark:bg-white/5 border border-[#c9a25d]/15 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                          <img
                            src={skill.icon}
                            alt={`${skill.name} logo`}
                            className="w-7 h-7 object-contain"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-sm text-slate-900 dark:text-[#f8f5ef] truncate">
                            {skill.name}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {skill.level}
                          </p>
                        </div>
                      </div>
                    </Tilt3DCard>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
