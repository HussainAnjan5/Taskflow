import { Link } from "react-router";

export function CTABanner() {
  return (
    <section
      className="py-20 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #1A6BFF 0%, #0D1B3E 100%)",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-white/20" />
        <div className="absolute bottom-10 right-20 w-48 h-48 rounded-full bg-white/10" />
      </div>
      <div className="max-w-[700px] mx-auto px-6 text-center relative z-10">
        <h2 className="text-[2rem] md:text-[2.5rem] font-[700] text-white leading-tight mb-4">
          Ready to take control of your workload?
        </h2>
        <p className="text-white/70 text-[1rem] mb-8">
          Takes 2 minutes. Cancel anytime.
        </p>
        <Link
          to="/pricing"
          className="inline-flex items-center justify-center px-10 py-4 bg-white text-[#1A6BFF] text-[1rem] font-[600] rounded-full no-underline transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(255,255,255,0.2)]"
        >
          Start Free Trial &mdash; No Card Needed
        </Link>
      </div>
    </section>
  );
}
