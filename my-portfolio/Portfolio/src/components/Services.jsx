import { motion } from "framer-motion";
import Layers from "lucide-react/dist/esm/icons/layers";
import Code2 from "lucide-react/dist/esm/icons/code-2";
import Server from "lucide-react/dist/esm/icons/server";
import CheckCircle2 from "lucide-react/dist/esm/icons/check-circle-2";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import Tilt3DCard from "./Tilt3DCard";
import { SERVICES } from "../data/portfolioData";

const iconMap = {
  layers: Layers,
  code: Code2,
  server: Server,
};

export default function Services({ onSelectService }) {
  const handleInquire = (subject) => {
    if (onSelectService) {
      onSelectService(subject);
    }
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="relative py-24 px-4">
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
            Services
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 dark:text-[#f8f5ef] tracking-tight mb-4">
            What I{" "}
            <span className="font-editorial italic font-medium text-gold-gradient">
              deliver
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Thoughtful engineering from interface design to scalable cloud
            deployments.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.iconKey] || Layers;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="h-full"
              >
                <Tilt3DCard maxTilt={7} scale={1.02} className="rounded-3xl h-full">
                  <div className="group luxury-card rounded-3xl p-7 flex flex-col h-full">
                    <div className="w-12 h-12 rounded-2xl bg-[#c9a25d]/15 border border-[#c9a25d]/30 text-[#9a6f25] dark:text-[#e5c07b] flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 dark:text-[#f8f5ef] mb-3">
                      {service.title}
                    </h3>

                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <ul className="space-y-2.5 mb-8">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#c9a25d] shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => handleInquire(service.inquirySubject)}
                      className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[#9a6f25] dark:text-[#e5c07b] hover:gap-3 transition-all cursor-pointer"
                    >
                      <span>Start a conversation</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
