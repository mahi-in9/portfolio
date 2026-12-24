import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Mail from "lucide-react/dist/esm/icons/mail";
import MapPin from "lucide-react/dist/esm/icons/map-pin";
import Briefcase from "lucide-react/dist/esm/icons/briefcase";
import Calendar from "lucide-react/dist/esm/icons/calendar";
import Send from "lucide-react/dist/esm/icons/send";
import CheckCircle2 from "lucide-react/dist/esm/icons/check-circle-2";
import AlertCircle from "lucide-react/dist/esm/icons/alert-circle";
import ScheduleModal from "./ScheduleModal";
import Tilt3DCard from "./Tilt3DCard";
import MagneticButton from "./MagneticButton";
import { PROFILE } from "../data/portfolioData";

export default function Contact({ prefillSubject = "" }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);

  useEffect(() => {
    if (prefillSubject) {
      setFormData((prev) => ({ ...prev, subject: prefillSubject }));
    }
  }, [prefillSubject]);

  const handleInputChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("");

    try {
      const googleFormData = new FormData();
      googleFormData.append("Name", formData.name);
      googleFormData.append("Email", formData.email);
      googleFormData.append("Subject", formData.subject);
      googleFormData.append("Message", formData.message);
      googleFormData.append("Number", "");

      const response = await fetch(PROFILE.contactScriptUrl, {
        method: "POST",
        body: googleFormData,
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Contact form error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(""), 6000);
    }
  };

  const contactItems = [
    {
      icon: Mail,
      title: "Email",
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
    },
    {
      icon: Briefcase,
      title: "Currently At",
      value: "Velora · Inven8 Technologies",
      href: null,
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Golden-I, Techzone 4, Greater Noida, UP",
      href: null,
    },
  ];

  return (
    <>
      <section id="contact" className="relative py-24 px-4">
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
              Get In Touch
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 dark:text-[#f8f5ef] tracking-tight mb-4">
              Let&apos;s build something{" "}
              <span className="font-editorial italic font-medium text-gold-gradient">
                remarkable
              </span>
            </h2>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Reach out for collaborations, engineering discussions, or exciting
              product opportunities.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-4">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const CardTag = item.href ? "a" : "div";
                return (
                  <Tilt3DCard key={item.title} maxTilt={6} scale={1.02} className="rounded-2xl">
                    <CardTag
                      {...(item.href ? { href: item.href } : {})}
                      className={`flex items-center gap-4 p-5 rounded-2xl luxury-card transition-all ${
                        item.href
                          ? "hover:border-[#c9a25d]/50 cursor-pointer"
                          : ""
                      }`}
                    >
                      <div className="w-12 h-12 rounded-xl bg-[#c9a25d]/15 border border-[#c9a25d]/25 text-[#9a6f25] dark:text-[#e5c07b] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                          {item.title}
                        </p>
                        <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-[#f8f5ef] truncate">
                          {item.value}
                        </p>
                      </div>
                    </CardTag>
                  </Tilt3DCard>
                );
              })}

              {/* Schedule CTA */}
              <Tilt3DCard maxTilt={6} scale={1.02} className="rounded-3xl mt-6">
                <div className="p-7 rounded-3xl bg-gradient-to-br from-[#191610] via-[#12110e] to-[#261d10] dark:from-[#1f180e] dark:via-[#14110c] dark:to-[#2b2011] border border-[#c9a25d]/35 text-[#f8f5ef] shadow-xl">
                  <div className="w-11 h-11 rounded-xl bg-[#c9a25d]/20 border border-[#c9a25d]/35 text-[#f0d59b] flex items-center justify-center mb-4">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">
                    Prefer a scheduled call?
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    Pick a convenient time slot to discuss your product, role,
                    or idea directly.
                  </p>
                  <MagneticButton
                    onClick={() => setIsScheduleModalOpen(true)}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-[#f0d59b] to-[#c9a25d] text-[#0b0b0f] hover:brightness-105 px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Schedule a Call</span>
                  </MagneticButton>
                </div>
              </Tilt3DCard>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7 luxury-card rounded-3xl p-6 sm:p-9">
              <h3 className="text-xl font-bold text-slate-900 dark:text-[#f8f5ef] mb-6">
                Send a Private Message
              </h3>

              {submitStatus === "success" && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 flex items-center gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>Thank you! Your message has been delivered.</span>
                </div>
              )}

              {submitStatus === "error" && (
                <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 flex items-center gap-3 text-sm">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>
                    Could not send right now. Please email{" "}
                    <a href={`mailto:${PROFILE.email}`} className="underline">
                      {PROFILE.email}
                    </a>{" "}
                    directly.
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl border border-[#c9a25d]/20 bg-white/70 dark:bg-[#0b0b10]/80 text-slate-900 dark:text-[#f4f1ea] text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a25d]/40 focus:border-[#c9a25d] transition-all"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-[#c9a25d]/20 bg-white/70 dark:bg-[#0b0b10]/80 text-slate-900 dark:text-[#f4f1ea] text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a25d]/40 focus:border-[#c9a25d] transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    placeholder="Project discussion or opportunity"
                    className="w-full px-4 py-3 rounded-xl border border-[#c9a25d]/20 bg-white/70 dark:bg-[#0b0b10]/80 text-slate-900 dark:text-[#f4f1ea] text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a25d]/40 focus:border-[#c9a25d] transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    maxLength={500}
                    rows={5}
                    placeholder="Tell me about what you're building..."
                    className="w-full px-4 py-3 rounded-xl border border-[#c9a25d]/20 bg-white/70 dark:bg-[#0b0b10]/80 text-slate-900 dark:text-[#f4f1ea] text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#c9a25d]/40 focus:border-[#c9a25d] transition-all"
                  />
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 text-right">
                    {formData.message.length}/500
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || formData.message.length > 500}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#141418] hover:bg-[#9a6f25] dark:bg-gradient-to-r dark:from-[#f0d59b] dark:via-[#d9b26f] dark:to-[#b8893a] disabled:opacity-50 text-[#faf8f4] dark:text-[#0b0b0f] py-3.5 px-6 rounded-xl text-sm font-semibold shadow-lg shadow-[#c9a25d]/20 transition-all cursor-pointer disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <ScheduleModal
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
      />
    </>
  );
}
