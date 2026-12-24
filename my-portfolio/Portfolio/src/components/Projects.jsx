import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ExternalLink from "lucide-react/dist/esm/icons/external-link";
import Github from "lucide-react/dist/esm/icons/github";
import X from "lucide-react/dist/esm/icons/x";
import CheckCircle2 from "lucide-react/dist/esm/icons/check-circle-2";
import Sparkles from "lucide-react/dist/esm/icons/sparkles";
import Tilt3DCard from "./Tilt3DCard";
import { PROJECTS, PROJECT_FILTERS, PROFILE } from "../data/portfolioData";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="relative py-24 px-4">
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
            Selected Work
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 dark:text-[#f8f5ef] tracking-tight mb-4">
            Featured{" "}
            <span className="font-editorial italic font-medium text-gold-gradient">
              projects
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A curated collection of full-stack platforms and web experiences
            built with precision.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {PROJECT_FILTERS.map((filter) => {
            const active = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-[#141418] text-[#faf8f4] dark:bg-gradient-to-r dark:from-[#e5c07b] dark:to-[#c9a25d] dark:text-[#0b0b0f] shadow-md"
                    : "luxury-card text-slate-700 dark:text-slate-300 hover:border-[#c9a25d]/50"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* 3D Project Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="h-full"
            >
              <Tilt3DCard maxTilt={6} scale={1.02} className="rounded-3xl h-full">
                <article className="group luxury-card rounded-3xl overflow-hidden flex flex-col h-full">
                  {/* Thumbnail */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="relative block w-full h-56 overflow-hidden bg-slate-200 dark:bg-[#16161f] text-left cursor-pointer"
                    aria-label={`View details for ${project.title}`}
                  >
                    <img
                      loading="lazy"
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07070a]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                      <span className="text-[#f0d59b] text-sm font-medium">
                        View highlights →
                      </span>
                    </div>

                    {project.featured && (
                      <span className="absolute top-4 left-4 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0b0b0f]/80 border border-[#e5c07b]/35 text-[#f0d59b] text-xs font-medium backdrop-blur-md">
                        <Sparkles className="w-3 h-3" />
                        Featured
                      </span>
                    )}
                  </button>

                  {/* Body */}
                  <div className="p-6 sm:p-7 flex flex-col flex-grow">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-[#f8f5ef] leading-tight">
                        {project.title}
                      </h3>
                      <span className="shrink-0 text-xs font-medium text-[#8a621f] dark:text-[#e5c07b] bg-[#c9a25d]/15 border border-[#c9a25d]/25 px-2.5 py-1 rounded-full capitalize">
                        {project.category}
                      </span>
                    </div>

                    <p className="text-sm text-[#9a6f25] dark:text-[#d9b26f] font-medium mb-3">
                      {project.tagline}
                    </p>

                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-5 line-clamp-3">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-medium text-slate-700 dark:text-[#e8e3d8] bg-slate-900/5 dark:bg-white/5 border border-[#c9a25d]/15 px-2.5 py-1 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex items-center gap-3 pt-4 border-t border-[#c9a25d]/15">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#141418] hover:bg-[#9a6f25] dark:bg-gradient-to-r dark:from-[#e5c07b] dark:to-[#c9a25d] text-[#faf8f4] dark:text-[#0b0b0f] py-2.5 px-4 rounded-xl text-sm font-semibold transition-all"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 border border-[#c9a25d]/30 text-slate-800 dark:text-[#f4f1ea] hover:bg-[#c9a25d]/10 py-2.5 px-4 rounded-xl text-sm font-medium transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Source</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center mt-14">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 luxury-card hover:border-[#c9a25d]/60 text-slate-900 dark:text-[#f4f1ea] px-7 py-3.5 rounded-full text-sm sm:text-base font-medium transition-all"
          >
            <Github className="w-5 h-5 text-[#9a6f25] dark:text-[#e5c07b]" />
            <span>Explore More on GitHub</span>
          </a>
        </div>
      </div>

      {/* Case-Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#faf8f4] dark:bg-[#101018] border border-[#c9a25d]/30 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <div className="relative h-60 bg-slate-200 dark:bg-[#16161f]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover object-top"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/75 text-[#f0d59b] hover:bg-black flex items-center justify-center cursor-pointer backdrop-blur-sm border border-[#e5c07b]/25"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-[#f8f5ef]">
                    {selectedProject.title}
                  </h3>
                  <span className="text-xs font-medium text-[#8a621f] dark:text-[#e5c07b] bg-[#c9a25d]/15 border border-[#c9a25d]/25 px-3 py-1 rounded-full capitalize">
                    {selectedProject.category}
                  </span>
                </div>

                <p className="text-sm font-medium text-[#9a6f25] dark:text-[#d9b26f] mb-4">
                  {selectedProject.tagline}
                </p>

                <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {selectedProject.description}
                </p>

                {selectedProject.highlights?.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-3">
                      Key Highlights
                    </h4>
                    <ul className="space-y-2.5">
                      {selectedProject.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#c9a25d] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 mb-7">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium text-slate-700 dark:text-[#e8e3d8] bg-slate-900/5 dark:bg-white/5 border border-[#c9a25d]/20 px-3 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#e5c07b] to-[#c9a25d] text-[#0b0b0f] py-3 px-5 rounded-xl text-sm font-semibold hover:brightness-105 transition-all"
                    >
                      <span>Open Live Demo</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 border border-[#c9a25d]/30 text-slate-800 dark:text-[#f4f1ea] hover:bg-[#c9a25d]/10 py-3 px-5 rounded-xl text-sm font-medium transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Source Code</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
