import { useState } from "react";
import { ExternalLink, Phone, Mail, User } from "lucide-react";

const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSe-GscswDB6LJbkzSgwwD5fRBSFTzXS_laY7xLi7t6uW3ypUg/viewform";
const GOOGLE_FORM_ACTION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSe-GscswDB6LJbkzSgwwD5fRBSFTzXS_laY7xLi7t6uW3ypUg/formResponse";
const NAME_ENTRY_ID = "2005620554";
const PHONE_ENTRY_ID = "1166974658";

interface ContactFormProps {
  /** "dark" for navy/dark backgrounds, "light" for white/light backgrounds */
  variant?: "dark" | "light";
  /** Override the submit button text */
  buttonText?: string;
  /** Compact layout (inline on larger screens) */
  compact?: boolean;
}

export function ContactForm({
  variant = "dark",
  buttonText = "Join the Community",
  compact = false,
}: ContactFormProps) {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const isDark = variant === "dark";

  const inputBase = isDark
    ? "w-full h-12 px-4 pl-11 rounded-lg bg-white/10 border border-white/15 text-white text-[0.9rem] placeholder:text-white/35 focus:border-[#1A6BFF] focus:ring-2 focus:ring-[#1A6BFF]/20 outline-none transition-all"
    : "w-full h-12 px-4 pl-11 rounded-lg border-[1.5px] border-[#E2E8F0] bg-white text-[0.9rem] text-[#0D1B3E] placeholder:text-[#4A5568]/40 focus:border-[#1A6BFF] focus:ring-2 focus:ring-[#1A6BFF]/15 outline-none transition-all";

  const iconColor = isDark ? "text-white/30" : "text-[#4A5568]/40";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const payload = new URLSearchParams();
      // This form is configured to collect respondent email via the built-in emailAddress field.
      payload.append("emailAddress", form.email);
      payload.append(`entry.${NAME_ENTRY_ID}`, form.name);
      payload.append(`entry.${PHONE_ENTRY_ID}`, form.phone);

      // Google Forms does not return CORS headers, so no-cors is required.
      await fetch(GOOGLE_FORM_ACTION_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        },
        body: payload.toString(),
      });

      setSubmitted(true);
      setForm({ name: "", email: "", phone: "" });
    } catch {
      setErrorMessage("Could not submit right now. Please try again in a moment.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const openGoogleForm = () => {
    window.open(GOOGLE_FORM_URL, "_blank", "noopener,noreferrer");
  };

  if (submitted) {
    return (
      <div className={`rounded-2xl p-6 md:p-8 text-center ${isDark ? "bg-white/5 border border-white/10" : "bg-[#F0F6FF] border border-[#1A6BFF]/10"}`}>
        <div className="w-14 h-14 rounded-full bg-[#00C9A7]/15 flex items-center justify-center mx-auto mb-4">
          <Mail className="w-7 h-7 text-[#00C9A7]" />
        </div>
        <h3 className={`text-[1.15rem] font-[600] mb-2 ${isDark ? "text-white" : "text-[#0D1B3E]"}`}>
          Thanks for joining!
        </h3>
        <p className={`text-[0.9rem] mb-5 ${isDark ? "text-white/50" : "text-[#4A5568]"}`}>
          Check your inbox for a confirmation email.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className={`text-[0.85rem] font-[500] underline underline-offset-2 transition-colors ${isDark ? "text-white/40 hover:text-white/70" : "text-[#4A5568]/60 hover:text-[#4A5568]"}`}
        >
          Submit another response
        </button>
      </div>
    );
  }

  return (
    <div className={`rounded-2xl p-6 md:p-8 ${isDark ? "bg-white/5 border border-white/10" : "bg-[#F0F6FF] border border-[#1A6BFF]/10"}`}>
      <form
        onSubmit={handleSubmit}
        className={`flex flex-col gap-4 ${compact ? "md:gap-3" : ""}`}
      >
        {/* Name */}
        <div className="relative">
          <User className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${iconColor}`} />
          <input
            type="text"
            placeholder="Your name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
            disabled={isSubmitting}
            className={inputBase}
          />
        </div>

        {/* Email */}
        <div className="relative">
          <Mail className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${iconColor}`} />
          <input
            type="email"
            placeholder="Your email address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            disabled={isSubmitting}
            className={inputBase}
          />
        </div>

        {/* Phone */}
        <div className="relative">
          <Phone className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${iconColor}`} />
          <input
            type="tel"
            placeholder="Your phone number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            required
            disabled={isSubmitting}
            className={inputBase}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-12 rounded-lg bg-[#FF8C42] text-white text-[0.95rem] font-[600] hover:bg-[#e87d38] hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          {isSubmitting ? "Submitting..." : `${buttonText} →`}
        </button>

        {errorMessage ? (
          <p className={`text-[0.82rem] ${isDark ? "text-[#FFD0D0]" : "text-[#B42318]"}`}>
            {errorMessage}
          </p>
        ) : null}
      </form>

      {/* Divider + Google Form link */}
      <div className="mt-5 pt-4 border-t border-dashed" style={{ borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)" }}>
        <button
          type="button"
          onClick={openGoogleForm}
          className={`w-full flex items-center justify-center gap-2 h-11 rounded-lg border text-[0.85rem] font-[500] transition-all cursor-pointer ${
            isDark
              ? "border-white/15 text-white/60 hover:text-white hover:border-white/30 hover:bg-white/5 bg-transparent"
              : "border-[#E2E8F0] text-[#4A5568] hover:text-[#1A6BFF] hover:border-[#1A6BFF]/30 hover:bg-[#1A6BFF]/5 bg-white"
          }`}
        >
          <ExternalLink className="w-4 h-4" />
          Or fill out the Google Form directly
        </button>
      </div>
    </div>
  );
}
