import { useState, useEffect, useRef } from "react";
import { Link } from "react-router";
import {
  Star,
  CheckCircle,
  Layout,
  Bell,
  Users,
  ArrowRight,
  AlertCircle,
  Frown,
  Layers,
  Zap,
  Shield,
  Clock,
} from "lucide-react";
import { CTABanner } from "../components/CTABanner";
import { ContactForm } from "../components/ContactForm";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function RevealSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, visible } = useScrollReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `all 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export function Home() {
  const [heroLoaded, setHeroLoaded] = useState(false);
  useEffect(() => { setHeroLoaded(true); }, []);

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* HERO */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: "linear-gradient(160deg, #0D1B3E 0%, #1a2f6e 100%)" }}
      >
        {/* Dot grid pattern */}
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }} />
        {/* Floating shapes */}
        <div className="absolute top-20 left-[10%] w-64 h-64 rounded-full bg-[#1A6BFF]/10 blur-3xl" />
        <div className="absolute bottom-20 right-[10%] w-96 h-96 rounded-full bg-[#00C9A7]/8 blur-3xl" />

        <div className="max-w-[1200px] mx-auto px-6 pt-24 pb-16 w-full relative z-10">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
            {/* Left */}
            <div>
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00C9A7]/15 border border-[#00C9A7]/30 mb-6"
                style={{
                  opacity: heroLoaded ? 1 : 0,
                  transform: heroLoaded ? "translateY(0)" : "translateY(20px)",
                  transition: "all 0.5s ease 0ms",
                }}
              >
                <span className="text-[0.75rem] font-[600] text-[#00C9A7]">
                  Built for students. Free to start.
                </span>
              </div>

              <h1
                className="text-[2.5rem] md:text-[3.25rem] lg:text-[3.5rem] font-[700] text-white leading-[1.12] mb-6"
                style={{
                  opacity: heroLoaded ? 1 : 0,
                  transform: heroLoaded ? "translateY(0)" : "translateY(20px)",
                  transition: "all 0.5s ease 100ms",
                }}
              >
                The Task Management App Built for How Students{" "}
                <span className="text-[#1A6BFF]">Actually Work</span>
              </h1>

              <p
                className="text-[1.1rem] text-white/65 leading-relaxed mb-8 max-w-[520px]"
                style={{
                  opacity: heroLoaded ? 1 : 0,
                  transform: heroLoaded ? "translateY(0)" : "translateY(20px)",
                  transition: "all 0.5s ease 200ms",
                }}
              >
                Manage deadlines, collaborate on group projects, and never miss a submission again.
              </p>

              <div
                className="flex flex-wrap gap-4 mb-10"
                style={{
                  opacity: heroLoaded ? 1 : 0,
                  transform: heroLoaded ? "translateY(0)" : "translateY(20px)",
                  transition: "all 0.5s ease 300ms",
                }}
              >
                <Link
                  to="/pricing"
                  className="inline-flex items-center justify-center px-8 py-4 bg-[#1A6BFF] text-white text-[1rem] font-[600] rounded-lg no-underline transition-all duration-200 hover:bg-[#1557e0] hover:-translate-y-0.5 shadow-[0_0_0_0_rgba(26,107,255,0.4)] animate-[ctaPulse_2s_infinite]"
                >
                  Start Free &mdash; No Card Needed
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center px-8 py-4 border border-white/30 text-white text-[1rem] font-[500] rounded-lg no-underline transition-all duration-200 hover:bg-white/10"
                >
                  Watch Demo <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </div>

              <div
                className="flex items-center gap-3"
                style={{
                  opacity: heroLoaded ? 1 : 0,
                  transform: heroLoaded ? "translateY(0)" : "translateY(20px)",
                  transition: "all 0.5s ease 400ms",
                }}
              >
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 text-[#FF8C42] fill-[#FF8C42]" />
                  ))}
                </div>
                <span className="text-[0.85rem] text-white/60">
                  Trusted by 2,400+ students across UK universities
                </span>
              </div>
            </div>

            {/* Right - mockup */}
            <div
              className="relative"
              style={{
                opacity: heroLoaded ? 1 : 0,
                transform: heroLoaded ? "translateX(0)" : "translateX(60px)",
                transition: "all 0.7s ease 200ms",
              }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-[0_16px_64px_rgba(26,107,255,0.3)] animate-[float_6s_ease-in-out_infinite]">
                <div className="bg-[#1e293b] px-4 py-2.5 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                    <div className="w-3 h-3 rounded-full bg-[#28ca41]" />
                  </div>
                  <div className="flex-1 text-center text-[0.7rem] text-white/40">taskflowpro.com/dashboard</div>
                </div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758876201787-bd6ad98b7d6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYW5iYW4lMjBib2FyZCUyMHByb2plY3QlMjBtYW5hZ2VtZW50JTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3Mjk5ODAzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="TaskFlow Pro dashboard showing kanban board with task management features"
                  className="w-full aspect-[16/10] object-cover"
                  width={800}
                  height={500}
                />
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes ctaPulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(26,107,255,0.4); }
            50% { box-shadow: 0 0 0 12px rgba(26,107,255,0); }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-12px); }
          }
        `}</style>
      </section>

      {/* SOCIAL PROOF BAR */}
      <section className="bg-[#F0F4FF] py-6 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
            <span className="text-[0.8rem] text-[#4A5568] font-[500] shrink-0">
              Trusted by students at:
            </span>
            {["UCL", "Manchester", "Edinburgh", "Kings College", "Bristol", "Leeds"].map((uni) => (
              <span key={uni} className="text-[0.9rem] font-[600] text-[#4A5568]/70 tracking-wide">
                {uni}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM / SOLUTION */}
      <section className="py-20 bg-[#F8FAFF]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Problems */}
            <RevealSection>
              <div className="mb-6">
                <span className="text-[0.8rem] font-[600] text-[#E53E3E] uppercase tracking-wider">Sound familiar?</span>
              </div>
              <div className="flex flex-col gap-4">
                {[
                  { icon: AlertCircle, text: "Missing deadlines because your notes are everywhere" },
                  { icon: Frown, text: "Group project chaos with no clear task ownership" },
                  { icon: Layers, text: "Using 5 different apps just to stay organised" },
                ].map(({ icon: Icon, text }, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#E53E3E]/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#E53E3E]" />
                    </div>
                    <p className="text-[0.95rem] text-[#0D1B3E] font-[500] leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </RevealSection>

            {/* Solutions */}
            <RevealSection delay={150}>
              <div className="mb-6">
                <span className="text-[0.8rem] font-[600] text-[#00C9A7] uppercase tracking-wider">TaskFlow Pro fixes this.</span>
              </div>
              <div className="flex flex-col gap-4">
                {[
                  { icon: Zap, text: "One dashboard for every deadline, task, and project" },
                  { icon: Shield, text: "Clear task ownership with real-time team collaboration" },
                  { icon: CheckCircle, text: "All-in-one tool that replaces your messy app stack" },
                ].map(({ icon: Icon, text }, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#00C9A7]/20 shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#00C9A7]/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#00C9A7]" />
                    </div>
                    <p className="text-[0.95rem] text-[#0D1B3E] font-[500] leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* KEY FEATURES TEASER */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <RevealSection className="text-center mb-14">
            <h2 className="text-[2rem] md:text-[2.25rem] font-[700] text-[#0D1B3E] mb-3">
              Everything you need. Nothing you don't.
            </h2>
            <p className="text-[#4A5568] text-[1rem] max-w-[500px] mx-auto">
              Powerful features designed for the way students actually study and collaborate.
            </p>
          </RevealSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Layout,
                title: "Task Board",
                desc: "Visual drag-and-drop boards to organise your assignments and projects effortlessly.",
              },
              {
                icon: Bell,
                title: "Deadline Reminders",
                desc: "Smart notifications that ensure you never miss a submission deadline again.",
              },
              {
                icon: Users,
                title: "Team Collaboration",
                desc: "Invite classmates, assign tasks, and track progress in shared workspaces.",
              },
            ].map((feature, i) => (
              <RevealSection key={i} delay={i * 100}>
                <div className="p-8 rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_4px_16px_rgba(0,0,0,0.06)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(26,107,255,0.12)]">
                  <div className="w-12 h-12 rounded-xl bg-[#00C9A7]/10 flex items-center justify-center mb-5">
                    <feature.icon className="w-6 h-6 text-[#00C9A7]" />
                  </div>
                  <h3 className="text-[1.25rem] font-[600] text-[#0D1B3E] mb-2">{feature.title}</h3>
                  <p className="text-[0.95rem] text-[#4A5568] leading-relaxed mb-4">{feature.desc}</p>
                  <Link
                    to="/features"
                    className="inline-flex items-center text-[0.875rem] font-[600] text-[#1A6BFF] no-underline hover:gap-3 transition-all"
                  >
                    Learn more <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-20 bg-[#F0F6FF]">
        <div className="max-w-[800px] mx-auto px-6">
          <RevealSection className="text-center mb-14">
            <h2 className="text-[2rem] md:text-[2.25rem] font-[700] text-[#0D1B3E] mb-3">
              Up and running in 3 minutes
            </h2>
          </RevealSection>

          <div className="relative">
            {/* Dashed line */}
            <div className="hidden md:block absolute left-1/2 top-8 bottom-8 w-px border-l-2 border-dashed border-[#1A6BFF]/25" />

            <div className="flex flex-col gap-12">
              {[
                { num: "1", title: "Create your workspace", desc: "Sign up free, no credit card needed. Set up in seconds." },
                { num: "2", title: "Add your tasks & deadlines", desc: "Import from your course schedule or add tasks manually." },
                { num: "3", title: "Invite your team", desc: "Share your workspace with classmates and start collaborating." },
              ].map((step, i) => (
                <RevealSection key={i} delay={i * 120}>
                  <div className="flex items-start gap-6 md:gap-8">
                    <div className="w-14 h-14 rounded-full bg-[#1A6BFF] flex items-center justify-center shrink-0 shadow-[0_8px_32px_rgba(26,107,255,0.3)]">
                      <span className="text-white text-[1.25rem] font-[700]">{step.num}</span>
                    </div>
                    <div>
                      <h3 className="text-[1.25rem] font-[600] text-[#0D1B3E] mb-1">{step.title}</h3>
                      <p className="text-[0.95rem] text-[#4A5568] leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EMAIL CAPTURE */}
      <section className="py-20 bg-[#0D1B3E]">
        <div className="max-w-[700px] mx-auto px-6 text-center">
          <RevealSection>
            <h2 className="text-[1.75rem] md:text-[2rem] font-[700] text-white mb-3">
              Get productivity tips + early access to new features
            </h2>
            <p className="text-white/50 text-[0.95rem] mb-8">
              Join 2,400+ students already using TaskFlow Pro
            </p>
            <ContactForm variant="dark" buttonText="Join the Community" />
            <p className="text-white/30 text-[0.75rem] mt-4">
              We respect your privacy. Unsubscribe anytime.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-[#F8FAFF]">
        <div className="max-w-[1200px] mx-auto px-6">
          <RevealSection className="text-center mb-14">
            <h2 className="text-[2rem] md:text-[2.25rem] font-[700] text-[#0D1B3E]">
              What students are saying
            </h2>
          </RevealSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "TaskFlow Pro completely changed how I manage my dissertation. I can see every deadline at a glance.",
                name: "Amara K.",
                uni: "UCL",
                initials: "AK",
              },
              {
                quote: "Our group project went from chaotic to super organised in one day. Everyone knows what they're doing now.",
                name: "James T.",
                uni: "Manchester",
                initials: "JT",
              },
              {
                quote: "The deadline reminder feature saved me more than once this semester! Absolutely essential for uni life.",
                name: "Sofia R.",
                uni: "Edinburgh",
                initials: "SR",
              },
            ].map((t, i) => (
              <RevealSection key={i} delay={i * 100}>
                <div className="p-6 bg-white rounded-2xl border-l-4 border-l-[#1A6BFF] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_4px_16px_rgba(0,0,0,0.06)]">
                  <div className="flex mb-3">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 text-[#FF8C42] fill-[#FF8C42]" />
                    ))}
                  </div>
                  <p className="text-[0.95rem] text-[#4A5568] leading-relaxed mb-5 italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#1A6BFF] flex items-center justify-center text-white text-[0.75rem] font-[700]">
                      {t.initials}
                    </div>
                    <div>
                      <p className="text-[0.875rem] font-[600] text-[#0D1B3E]">{t.name}</p>
                      <p className="text-[0.75rem] text-[#4A5568]">{t.uni}</p>
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <CTABanner />
    </div>
  );
}