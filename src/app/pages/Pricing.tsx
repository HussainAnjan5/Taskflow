import { useState, useEffect, useRef } from "react";
import { Link } from "react-router";
import { Check, Minus, ChevronDown, Shield, Globe, CreditCard, Headphones } from "lucide-react";
import { CTABanner } from "../components/CTABanner";

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true); }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, v };
}
function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, v } = useReveal();
  return <div ref={ref} className={className} style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(24px)", transition: `all 0.6s ease ${delay}ms` }}>{children}</div>;
}

export function Pricing() {
  const [annual, setAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const plans = [
    {
      name: "Free",
      badge: "Perfect to start",
      badgeColor: "bg-[#E2E8F0] text-[#4A5568]",
      price: "0",
      period: "forever",
      features: ["3 projects", "10 tasks per project", "1 team member", "Basic reminders", "Mobile access"],
      missing: ["Analytics", "Integrations", "Priority support"],
      cta: "Get Started Free",
      ctaStyle: "bg-[#1A6BFF] text-white hover:bg-[#1557e0]",
      highlighted: false,
    },
    {
      name: "Pro",
      badge: "Most Popular",
      badgeColor: "bg-[#1A6BFF] text-white",
      price: annual ? "2.99" : "4.99",
      period: annual ? "/month (billed annually)" : "/month",
      features: ["Unlimited projects", "Unlimited tasks", "5 team members", "Advanced reminders", "Calendar sync", "Analytics", "File attachments"],
      missing: [],
      cta: "Start 14-Day Free Trial",
      ctaStyle: "bg-[#1A6BFF] text-white hover:bg-[#1557e0] shadow-[0_0_0_0_rgba(26,107,255,0.4)] animate-[ctaPulse_2s_infinite]",
      highlighted: true,
    },
    {
      name: "Team",
      badge: "For study groups",
      badgeColor: "bg-[#00C9A7]/15 text-[#00C9A7]",
      price: annual ? "6.99" : "9.99",
      period: annual ? "/month per team (annual)" : "/month per team",
      features: ["Everything in Pro", "Unlimited members", "Team analytics", "Priority support", "Custom branding", "Onboarding"],
      missing: [],
      cta: "Contact Us",
      ctaStyle: "border-2 border-[#1A6BFF] text-[#1A6BFF] hover:bg-[#1A6BFF]/5",
      highlighted: false,
    },
  ];

  const faqs = [
    { q: "Is the free plan really free forever?", a: "Yes! The Free plan is completely free with no time limits. You can use it for as long as you want. We only charge if you want to unlock advanced features." },
    { q: "Do I need a credit card to start?", a: "Absolutely not. You can sign up and start using TaskFlow Pro without entering any payment information." },
    { q: "How does the student discount work?", a: "Simply verify your .ac.uk student email address and you'll get 6 months of TaskFlow Pro free. After that, you'll get a 50% discount for the rest of your studies." },
    { q: "Can I upgrade or downgrade my plan?", a: "Yes, you can change your plan at any time. When upgrading, you'll be charged the prorated difference. When downgrading, you'll keep access until the end of your billing period." },
    { q: "What happens to my data if I cancel?", a: "Your data stays safe for 30 days after cancellation. You can export everything at any time, and we'll send you a reminder before anything is deleted." },
    { q: "Is there a team plan for study groups?", a: "Yes! The Team plan is designed specifically for study groups. You get unlimited members, shared analytics, and priority support for just £9.99/month." },
    { q: "Do you offer university/institution licences?", a: "We're working on institutional licences. Get in touch with us at hello@taskflowpro.com and we'll create a custom plan for your university." },
    { q: "How secure is my data?", a: "Very secure. We use SSL encryption, comply with GDPR, and your data is stored on UK-based servers. We never sell your data to third parties." },
  ];

  const trustSignals = [
    { icon: Shield, text: "SSL Encrypted" },
    { icon: Globe, text: "GDPR Compliant" },
    { icon: CreditCard, text: "No Hidden Fees" },
    { icon: Headphones, text: "UK-Based Support" },
  ];

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* Hero */}
      <section className="pt-32 pb-12 text-center" style={{ background: "linear-gradient(160deg, #0D1B3E 0%, #1a2f6e 100%)" }}>
        <div className="max-w-[600px] mx-auto px-6">
          <h1 className="text-[2.25rem] md:text-[3rem] font-[700] text-white leading-tight mb-4">
            Simple Pricing. <span className="text-[#00C9A7]">Powerful Features.</span>
          </h1>
          <p className="text-white/60 text-[1.05rem] mb-8">
            Start free. Upgrade when you're ready. Cancel anytime.
          </p>
          {/* Toggle */}
          <div className="inline-flex items-center gap-4 bg-white/10 rounded-full px-2 py-1.5">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-full text-[0.85rem] font-[600] transition-all ${!annual ? "bg-white text-[#0D1B3E]" : "text-white/60 hover:text-white"}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-full text-[0.85rem] font-[600] transition-all flex items-center gap-2 ${annual ? "bg-white text-[#0D1B3E]" : "text-white/60 hover:text-white"}`}
            >
              Annual
              <span className="text-[0.7rem] font-[700] px-2 py-0.5 rounded-full bg-[#00C9A7] text-white">Save 40%</span>
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 bg-[#F8FAFF]">
        <div className="max-w-[1100px] mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 items-start">
            {plans.map((plan, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className={`rounded-2xl p-8 transition-all ${
                  plan.highlighted
                    ? "bg-white border-2 border-[#1A6BFF] shadow-[0_8px_32px_rgba(26,107,255,0.15)] md:scale-[1.04]"
                    : "bg-white border border-[#E2E8F0] shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
                }`}>
                  <span className={`inline-block text-[0.7rem] font-[700] px-3 py-1 rounded-full mb-4 ${plan.badgeColor}`}>
                    {plan.badge}
                  </span>
                  <h3 className="text-[1.5rem] font-[700] text-[#0D1B3E] mb-1">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-[2.5rem] font-[700] text-[#0D1B3E]">£{plan.price}</span>
                    <span className="text-[0.85rem] text-[#4A5568]">{plan.period}</span>
                  </div>
                  <div className="my-6 border-t border-[#E2E8F0]" />
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-3">
                        <Check className="w-4 h-4 text-[#00C9A7] shrink-0" />
                        <span className="text-[0.875rem] text-[#4A5568]">{f}</span>
                      </li>
                    ))}
                    {plan.missing.map((f, j) => (
                      <li key={j} className="flex items-center gap-3">
                        <Minus className="w-4 h-4 text-[#E2E8F0] shrink-0" />
                        <span className="text-[0.875rem] text-[#4A5568]/50">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full py-3.5 rounded-lg text-[0.9rem] font-[600] transition-all duration-200 hover:-translate-y-0.5 ${plan.ctaStyle}`}>
                    {plan.cta}
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <style>{`
          @keyframes ctaPulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(26,107,255,0.4); }
            50% { box-shadow: 0 0 0 12px rgba(26,107,255,0); }
          }
        `}</style>
      </section>

      {/* Student Discount Banner */}
      <section className="py-16" style={{ background: "linear-gradient(135deg, #00C9A7 0%, #1A6BFF 100%)" }}>
        <div className="max-w-[700px] mx-auto px-6 text-center">
          <Reveal>
            <h2 className="text-[1.75rem] md:text-[2.25rem] font-[700] text-white mb-3">
              Are you a student? Get Pro free for 6 months.
            </h2>
            <p className="text-white/80 text-[1rem] mb-8">
              Verify your student email and get 6 months of TaskFlow Pro at no cost.
            </p>
            <button className="inline-flex items-center px-8 py-4 bg-white text-[#1A6BFF] text-[1rem] font-[600] rounded-full transition-all hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(0,0,0,0.15)]">
              Claim Student Discount →
            </button>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-[750px] mx-auto px-6">
          <Reveal className="text-center mb-12">
            <h2 className="text-[2rem] font-[700] text-[#0D1B3E]">Frequently asked questions</h2>
          </Reveal>
          <div className="divide-y divide-[#E2E8F0]">
            {faqs.map((faq, i) => (
              <Reveal key={i} delay={i * 40}>
                <div>
                  <button
                    className="w-full flex items-center justify-between py-5 text-left"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                  >
                    <span className="text-[0.95rem] font-[600] text-[#0D1B3E] pr-4">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-[#4A5568] shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  <div
                    className="overflow-hidden transition-all duration-300"
                    style={{ maxHeight: openFaq === i ? 200 : 0, opacity: openFaq === i ? 1 : 0 }}
                  >
                    <p className="pb-5 text-[0.9rem] text-[#4A5568] leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-12 bg-[#F8FAFF] border-t border-[#E2E8F0]">
        <div className="max-w-[900px] mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
            {trustSignals.map(({ icon: Icon, text }, i) => (
              <div key={i} className="flex items-center gap-2.5">
                <Icon className="w-5 h-5 text-[#00C9A7]" />
                <span className="text-[0.85rem] font-[600] text-[#4A5568]">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
