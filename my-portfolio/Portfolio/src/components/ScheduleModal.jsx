import { useState, useEffect } from "react";
import X from "lucide-react/dist/esm/icons/x";
import Calendar from "lucide-react/dist/esm/icons/calendar";
import CheckCircle2 from "lucide-react/dist/esm/icons/check-circle-2";
import AlertCircle from "lucide-react/dist/esm/icons/alert-circle";
import { PROFILE } from "../data/portfolioData";

const TIME_SLOTS = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "01:00 PM",
  "01:30 PM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
  "05:00 PM",
];

const PURPOSES = [
  "New Project Discussion",
  "Full-Stack Web Development",
  "Frontend / UI Craft",
  "Opportunity / Role",
  "Consultation",
  "Other",
];

const TIMEZONES = [
  "Asia/Kolkata",
  "America/New_York",
  "America/Los_Angeles",
  "Europe/London",
  "Europe/Berlin",
  "Asia/Tokyo",
  "Australia/Sydney",
  "Asia/Dubai",
  "Asia/Singapore",
];

const INITIAL_FORM = {
  name: "",
  email: "",
  date: "",
  time: "",
  timezone: "Asia/Kolkata",
  purpose: "",
  message: "",
};

function getTomorrowIsoDate() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split("T")[0];
}

export default function ScheduleModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const fetchBookedSlots = async (date) => {
    if (!date) return;
    try {
      const res = await fetch(
        `${PROFILE.scheduleApiUrl}/booked-slots?date=${date}`
      );
      if (!res.ok) return;
      const data = await res.json();
      setBookedSlots(data.booked || []);
    } catch (err) {
      console.error("Failed to fetch booked slots:", err);
      setBookedSlots([]);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "date") {
      fetchBookedSlots(value);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage({ type: "", text: "" });

    try {
      const res = await fetch(`${PROFILE.scheduleApiUrl}/schedule`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to schedule meeting right now.");
      }

      setBookedSlots((prev) => [...prev, formData.time]);
      setFormData(INITIAL_FORM);
      setStatusMessage({
        type: "success",
        text: "Meeting scheduled! Check your email for confirmation.",
      });
    } catch (err) {
      console.error("Schedule error:", err);
      setStatusMessage({
        type: "error",
        text:
          err.message ||
          `Booking service is unavailable. Please email ${PROFILE.email} directly.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#faf8f4] dark:bg-[#101018] border border-[#c9a25d]/30 rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#c9a25d]/15 border border-[#c9a25d]/30 text-[#9a6f25] dark:text-[#e5c07b] flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#f8f5ef]">
              Schedule a Call
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full flex items-center justify-center text-slate-500 hover:bg-[#c9a25d]/15 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {statusMessage.type === "success" && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 flex items-center gap-3 text-sm">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{statusMessage.text}</span>
          </div>
        )}

        {statusMessage.type === "error" && (
          <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 flex items-center gap-3 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{statusMessage.text}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Your full name"
                className="w-full px-4 py-3 rounded-xl border border-[#c9a25d]/20 bg-white/70 dark:bg-[#0b0b10]/80 text-slate-900 dark:text-[#f4f1ea] text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a25d]/40 focus:border-[#c9a25d]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl border border-[#c9a25d]/20 bg-white/70 dark:bg-[#0b0b10]/80 text-slate-900 dark:text-[#f4f1ea] text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a25d]/40 focus:border-[#c9a25d]"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                Preferred Date *
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                min={getTomorrowIsoDate()}
                required
                className="w-full px-4 py-3 rounded-xl border border-[#c9a25d]/20 bg-white/70 dark:bg-[#0b0b10]/80 text-slate-900 dark:text-[#f4f1ea] text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a25d]/40 focus:border-[#c9a25d]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                Preferred Time *
              </label>
              <select
                name="time"
                value={formData.time}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 rounded-xl border border-[#c9a25d]/20 bg-white/70 dark:bg-[#0b0b10]/80 text-slate-900 dark:text-[#f4f1ea] text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a25d]/40 focus:border-[#c9a25d] cursor-pointer"
              >
                <option value="">Select time</option>
                {TIME_SLOTS.map((slot) => (
                  <option
                    key={slot}
                    value={slot}
                    disabled={bookedSlots.includes(slot)}
                  >
                    {slot}
                    {bookedSlots.includes(slot) ? " (Booked)" : ""}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                Timezone *
              </label>
              <select
                name="timezone"
                value={formData.timezone}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 rounded-xl border border-[#c9a25d]/20 bg-white/70 dark:bg-[#0b0b10]/80 text-slate-900 dark:text-[#f4f1ea] text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a25d]/40 focus:border-[#c9a25d] cursor-pointer"
              >
                {TIMEZONES.map((tz) => (
                  <option key={tz} value={tz}>
                    {tz.replace(/_/g, " ")}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                Meeting Purpose *
              </label>
              <select
                name="purpose"
                value={formData.purpose}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 rounded-xl border border-[#c9a25d]/20 bg-white/70 dark:bg-[#0b0b10]/80 text-slate-900 dark:text-[#f4f1ea] text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a25d]/40 focus:border-[#c9a25d] cursor-pointer"
              >
                <option value="">Select purpose</option>
                {PURPOSES.map((purpose) => (
                  <option key={purpose} value={purpose}>
                    {purpose}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
              Additional Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              maxLength={500}
              rows={3}
              placeholder="Share a quick summary of what you'd like to discuss..."
              className="w-full px-4 py-3 rounded-xl border border-[#c9a25d]/20 bg-white/70 dark:bg-[#0b0b10]/80 text-slate-900 dark:text-[#f4f1ea] text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#c9a25d]/40 focus:border-[#c9a25d]"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1 px-6 py-3 rounded-xl border border-[#c9a25d]/30 text-slate-700 dark:text-slate-300 hover:bg-[#c9a25d]/10 text-sm font-medium transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#f0d59b] to-[#c9a25d] text-[#0b0b0f] hover:brightness-105 disabled:opacity-50 py-3 px-6 rounded-xl text-sm font-semibold transition-all cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-[#0b0b0f] border-t-transparent rounded-full animate-spin" />
                  <span>Scheduling...</span>
                </>
              ) : (
                <>
                  <Calendar className="w-4 h-4" />
                  <span>Confirm Meeting</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
