import { useEffect, useRef, useState } from "react";
import {
  Users,
  Heart,
  Shield,
  RefreshCw,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";
import { CTABanner } from "../components/CTABanner";
import { ContactForm } from "../components/ContactForm";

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

export function About() {
  const team = [
    { name: "Alex Chen", role: "Lead Developer", bio: "Full-stack developer who hates missed deadlines.", initials: "AC", color: "#1A6BFF" },
    { name: "Priya Sharma", role: "UI/UX Designer", bio: "Believes every pixel should have a purpose.", initials: "PS", color: "#00C9A7" },
    { name: "Marcus Williams", role: "Marketing Lead", bio: "Making TaskFlow Pro the go-to student tool.", initials: "MW", color: "#FF8C42" },
    { name: "Sarah Johnson", role: "Product Manager", bio: "Keeps the roadmap focused on what students need.", initials: "SJ", color: "#9333ea" },
  ];

  const timeline = [
    { date: "Sept 2025", text: "Had the idea during a chaotic group project" },
    { date: "Oct 2025", text: "Built the first prototype in 3 weeks" },
    { date: "Nov 2025", text: "Launched beta to 50 students at our university" },
    { date: "Jan 2026", text: "Reached 500 users" },
    { date: "Mar 2026", text: "Officially launched TaskFlow Pro" },
  ];

  const values = [
    { icon: Users, title: "Student-First", desc: "Every decision starts with: does this help students?" },
    { icon: Heart, title: "Keep it Simple", desc: "No bloat. Only features that earn their place." },
    { icon: Shield, title: "Privacy Matters", desc: "Your data is yours. GDPR compliant, always." },
    { icon: RefreshCw, title: "Always Improving", desc: "We ship updates weekly based on your feedback." },
  ];

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* Hero */}
      <section className="pt-32 pb-16" style={{ background: "linear-gradient(160deg, #0D1B3E 0%, #1a2f6e 100%)" }}>
        <div className="max-w-[700px] mx-auto px-6 text-center">
          <h1 className="text-[2.25rem] md:text-[3rem] font-[700] text-white leading-tight mb-4">
            Built by Students. <span className="text-[#00C9A7]">For Students.</span>
          </h1>
          <p className="text-white/60 text-[1.05rem] max-w-[550px] mx-auto">
            We got tired of missing deadlines and chaotic group projects. So we built the tool we wished existed.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-[#F8FAFF]">
        <div className="max-w-[900px] mx-auto px-6">
          <Reveal className="text-center mb-14">
            <blockquote className="text-[1.5rem] md:text-[1.75rem] font-[600] text-[#0D1B3E] leading-relaxed italic">
              &ldquo;Our mission is to help every student stay on top of their work &mdash; without spending hours managing it.&rdquo;
            </blockquote>
          </Reveal>
          <div className="grid grid-cols-3 gap-6">
            {[
              { num: "2,400+", label: "Students" },
              { num: "3", label: "UK Universities" },
              { num: "94%", label: "Would Recommend" },
            ].map((stat, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="text-center p-6 bg-white rounded-2xl border border-[#E2E8F0] shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
                  <p className="text-[2rem] font-[700] text-[#1A6BFF]">{stat.num}</p>
                  <p className="text-[0.85rem] text-[#4A5568] font-[500]">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-[1000px] mx-auto px-6">
          <Reveal className="text-center mb-12">
            <h2 className="text-[2rem] font-[700] text-[#0D1B3E]">Meet the team</h2>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {team.map((person, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="text-center">
                  <div
                    className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-[1.25rem] font-[700]"
                    style={{ backgroundColor: person.color }}
                  >
                    {person.initials}
                  </div>
                  <h3 className="text-[1rem] font-[600] text-[#0D1B3E] mb-0.5">{person.name}</h3>
                  <p className="text-[0.8rem] font-[600] text-[#1A6BFF] mb-2">{person.role}</p>
                  <p className="text-[0.8rem] text-[#4A5568]">{person.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-[#F8FAFF]">
        <div className="max-w-[600px] mx-auto px-6">
          <Reveal className="text-center mb-12">
            <h2 className="text-[2rem] font-[700] text-[#0D1B3E]">Our story</h2>
          </Reveal>
          <div className="relative">
            <div className="absolute left-5 top-0 bottom-0 w-px bg-[#1A6BFF]/20" />
            <div className="flex flex-col gap-10">
              {timeline.map((item, i) => (
                <Reveal key={i} delay={i * 80}>
                  <div className="flex items-start gap-6 relative">
                    <div className="w-10 h-10 rounded-full bg-[#1A6BFF] flex items-center justify-center shrink-0 z-10 shadow-[0_4px_16px_rgba(26,107,255,0.3)]">
                      <div className="w-3 h-3 rounded-full bg-white" />
                    </div>
                    <div>
                      <p className="text-[0.8rem] font-[700] text-[#1A6BFF] mb-1">{item.date}</p>
                      <p className="text-[0.95rem] text-[#0D1B3E] font-[500]">{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-[1000px] mx-auto px-6">
          <Reveal className="text-center mb-12">
            <h2 className="text-[2rem] font-[700] text-[#0D1B3E]">What we stand for</h2>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="p-6 rounded-2xl bg-[#F8FAFF] border border-[#E2E8F0] text-center hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(26,107,255,0.12)] transition-all">
                  <div className="w-12 h-12 rounded-xl bg-[#1A6BFF]/10 flex items-center justify-center mx-auto mb-4">
                    <val.icon className="w-6 h-6 text-[#1A6BFF]" />
                  </div>
                  <h3 className="text-[1rem] font-[600] text-[#0D1B3E] mb-2">{val.title}</h3>
                  <p className="text-[0.85rem] text-[#4A5568] leading-relaxed">{val.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-[#F8FAFF]">
        <div className="max-w-[1000px] mx-auto px-6">
          <Reveal className="text-center mb-12">
            <h2 className="text-[2rem] font-[700] text-[#0D1B3E]">Get in touch</h2>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-12">
            <Reveal>
              <div className="space-y-6">
                {[
                  { icon: Mail, label: "Email", value: "hello@taskflowpro.com" },
                  { icon: MapPin, label: "Location", value: "United Kingdom" },
                  { icon: Clock, label: "Response time", value: "24hrs on weekdays" },
                ].map(({ icon: Icon, label, value }, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#1A6BFF]/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#1A6BFF]" />
                    </div>
                    <div>
                      <p className="text-[0.8rem] text-[#4A5568] font-[500]">{label}</p>
                      <p className="text-[0.95rem] text-[#0D1B3E] font-[600]">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={100}>
              <ContactForm variant="light" buttonText="Send Message" />
            </Reveal>
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}