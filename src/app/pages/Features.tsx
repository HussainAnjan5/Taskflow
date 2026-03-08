import { useState, useEffect, useRef } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  Layout,
  Bell,
  Users,
  ClipboardList,
  BarChart3,
  Smartphone,
  CalendarDays,
  MessageSquare,
  Paperclip,
  TrendingUp,
  Wifi,
  Check,
  Minus,
} from "lucide-react";
import { CTABanner } from "../components/CTABanner";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "none" : "translateY(24px)",
      transition: `all 0.6s ease ${delay}ms`,
    }}>{children}</div>
  );
}

export function Features() {
  const featureGrid = [
    { icon: Layout, label: "Task Boards" },
    { icon: Bell, label: "Deadlines" },
    { icon: MessageSquare, label: "Team Chat" },
    { icon: Paperclip, label: "File Attachments" },
    { icon: CalendarDays, label: "Calendar Sync" },
    { icon: TrendingUp, label: "Progress Tracking" },
    { icon: Smartphone, label: "Mobile App" },
    { icon: Wifi, label: "Integrations" },
  ];

  const deepDives = [
    {
      title: "Smart Task Boards",
      desc: "Organise tasks visually with drag-and-drop boards. Create custom columns to match your workflow.",
      bullets: ["Drag-and-drop tasks", "Priority labels", "Due date indicators", "Assignee avatars"],
      img: "https://images.unsplash.com/photo-1758876201787-bd6ad98b7d6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYW5iYW4lMjBib2FyZCUyMHByb2plY3QlMjBtYW5hZ2VtZW50JTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3Mjk5ODAzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Smart task board with kanban columns",
    },
    {
      title: "Never Miss a Deadline",
      desc: "Smart reminders before every deadline. Sync with your timetable and never submit late again.",
      bullets: ["Email & push reminders", "Countdown timers", "Recurring deadlines", "Calendar export (iCal)"],
      img: "https://images.unsplash.com/photo-1657040298726-7189d3090d5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxlbmRhciUyMGRlYWRsaW5lJTIwcGxhbm5lciUyMGFwcHxlbnwxfHx8fDE3NzI5OTgwMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Calendar view with deadline reminders",
    },
    {
      title: "Built for Group Projects",
      desc: "Invite classmates, assign tasks, and track who's doing what in one shared workspace.",
      bullets: ["Real-time updates", "Task assignments", "Comment threads", "Progress visibility"],
      img: "https://images.unsplash.com/photo-1758270705290-62b6294dd044?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwc3R1ZGVudHMlMjBncm91cCUyMHByb2plY3QlMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc3Mjk5ODAzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Students collaborating on group project",
    },
    {
      title: "Deadline Tracker for University Students",
      desc: "Track all assignment deadlines across every module in one clean dashboard.",
      bullets: ["Module tagging", "Completion status", "Priority scoring", "Export to PDF"],
      img: "https://images.unsplash.com/photo-1758598304910-ba7c82381f98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwbGFwdG9wJTIwcHJvZHVjdGl2aXR5JTIwd29ya3NwYWNlfGVufDF8fHx8MTc3Mjk5ODAzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Student workspace with deadline tracker",
    },
    {
      title: "Progress Analytics",
      desc: "See weekly performance with visual completion charts and productivity scores.",
      bullets: ["Weekly completion rate", "Upcoming workload forecast", "Personal productivity score"],
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFseXRpY3MlMjBkYXNoYm9hcmQlMjBjaGFydHMlMjBwcm9ncmVzc3xlbnwxfHx8fDE3NzI5OTgwMzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Analytics dashboard with progress charts",
    },
    {
      title: "Works Everywhere",
      desc: "Access from any device — everything syncs automatically in real time.",
      bullets: ["Mobile-responsive", "PWA installable", "Offline mode", "Cross-device sync"],
      img: "https://images.unsplash.com/photo-1740591318085-092777c9c9ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdWx0aXBsZSUyMGRldmljZXMlMjBsYXB0b3AlMjB0YWJsZXQlMjBwaG9uZXxlbnwxfHx8fDE3NzI5OTgwMzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "TaskFlow Pro on multiple devices",
    },
  ];

  const comparisonRows = [
    { label: "Price", tf: "Free / £4.99", trello: "Free / $5", notion: "Free / $8", asana: "Free / $10.99" },
    { label: "Student-focused", tf: true, trello: false, notion: false, asana: false },
    { label: "Deadline reminders", tf: true, trello: false, notion: false, asana: true },
    { label: "Team collaboration", tf: true, trello: true, notion: true, asana: true },
    { label: "Mobile app", tf: true, trello: true, notion: true, asana: true },
    { label: "Free tier", tf: true, trello: true, notion: true, asana: true },
    { label: "UK support", tf: true, trello: false, notion: false, asana: false },
  ];

  const integrations = ["Google Calendar", "Google Drive", "Outlook", "Slack", "Zoom", "Blackboard"];

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* Page Hero */}
      <section className="pt-32 pb-16 relative" style={{ background: "linear-gradient(160deg, #0D1B3E 0%, #1a2f6e 100%)" }}>
        <div className="max-w-[800px] mx-auto px-6 text-center">
          <h1 className="text-[2.25rem] md:text-[3rem] font-[700] text-white leading-tight mb-4">
            Powerful Features for{" "}
            <span className="text-[#00C9A7]">University Students</span>
          </h1>
          <p className="text-white/60 text-[1.05rem] mb-8 max-w-[550px] mx-auto">
            Built for the way students actually work &mdash; not corporate project managers.
          </p>
          <Link to="/pricing" className="inline-flex items-center px-8 py-3.5 bg-[#1A6BFF] text-white text-[0.95rem] font-[600] rounded-lg no-underline hover:bg-[#1557e0] transition-all">
            Start Free <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-16 bg-[#F8FAFF]">
        <div className="max-w-[900px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featureGrid.map((f, i) => (
              <Reveal key={i} delay={i * 60}>
                <a href={`#feature-${i}`} className="flex flex-col items-center gap-3 p-6 bg-white rounded-2xl border border-[#E2E8F0] hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(26,107,255,0.12)] transition-all no-underline">
                  <div className="w-12 h-12 rounded-xl bg-[#1A6BFF]/8 flex items-center justify-center">
                    <f.icon className="w-6 h-6 text-[#1A6BFF]" />
                  </div>
                  <span className="text-[0.85rem] font-[600] text-[#0D1B3E]">{f.label}</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Dives */}
      <section className="py-20 bg-white">
        <div className="max-w-[1100px] mx-auto px-6">
          <div className="flex flex-col gap-24">
            {deepDives.map((f, i) => (
              <Reveal key={i} delay={0}>
                <div id={`feature-${i}`} className={`grid md:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "md:[direction:rtl]" : ""}`}>
                  <div className="rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.08)]" style={{ direction: "ltr" }}>
                    <ImageWithFallback src={f.img} alt={f.alt} className="w-full aspect-[16/10] object-cover" width={600} height={375} />
                  </div>
                  <div style={{ direction: "ltr" }}>
                    <h2 className="text-[1.75rem] font-[700] text-[#0D1B3E] mb-3">{f.title}</h2>
                    <p className="text-[1rem] text-[#4A5568] leading-relaxed mb-5">{f.desc}</p>
                    <ul className="space-y-2.5 mb-6">
                      {f.bullets.map((b, j) => (
                        <li key={j} className="flex items-center gap-3">
                          <Check className="w-4 h-4 text-[#00C9A7] shrink-0" />
                          <span className="text-[0.9rem] text-[#4A5568]">{b}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/pricing" className="inline-flex items-center text-[0.9rem] font-[600] text-[#1A6BFF] no-underline hover:gap-3 transition-all">
                      Try it free <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-[#F8FAFF]">
        <div className="max-w-[900px] mx-auto px-6">
          <Reveal className="text-center mb-12">
            <h2 className="text-[2rem] font-[700] text-[#0D1B3E] mb-3">How TaskFlow Pro compares</h2>
          </Reveal>
          <Reveal>
            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.08),0_4px_16px_rgba(0,0,0,0.06)]">
                <thead>
                  <tr className="border-b border-[#E2E8F0]">
                    <th className="p-4 text-left text-[0.8rem] font-[600] text-[#4A5568]">Feature</th>
                    <th className="p-4 text-center text-[0.8rem] font-[700] text-[#1A6BFF] bg-[#1A6BFF]/5">TaskFlow Pro</th>
                    <th className="p-4 text-center text-[0.8rem] font-[600] text-[#4A5568]">Trello</th>
                    <th className="p-4 text-center text-[0.8rem] font-[600] text-[#4A5568]">Notion</th>
                    <th className="p-4 text-center text-[0.8rem] font-[600] text-[#4A5568]">Asana</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <tr key={i} className="border-b border-[#E2E8F0] last:border-b-0">
                      <td className="p-4 text-[0.85rem] font-[500] text-[#0D1B3E]">{row.label}</td>
                      {["tf", "trello", "notion", "asana"].map((col) => {
                        const val = row[col as keyof typeof row];
                        return (
                          <td key={col} className={`p-4 text-center ${col === "tf" ? "bg-[#1A6BFF]/5" : ""}`}>
                            {typeof val === "boolean" ? (
                              val ? <Check className="w-5 h-5 text-[#00C9A7] mx-auto" /> : <Minus className="w-5 h-5 text-[#E2E8F0] mx-auto" />
                            ) : (
                              <span className={`text-[0.85rem] ${col === "tf" ? "font-[600] text-[#1A6BFF]" : "text-[#4A5568]"}`}>{val as string}</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-16 bg-white">
        <div className="max-w-[900px] mx-auto px-6 text-center">
          <Reveal>
            <h2 className="text-[1.75rem] font-[700] text-[#0D1B3E] mb-10">Plays well with your existing tools</h2>
          </Reveal>
          <div className="flex flex-wrap justify-center gap-6">
            {integrations.map((name, i) => (
              <Reveal key={i} delay={i * 60}>
                <div className="px-6 py-3 bg-[#F8FAFF] rounded-xl border border-[#E2E8F0] text-[0.85rem] font-[600] text-[#4A5568] hover:text-[#1A6BFF] hover:border-[#1A6BFF]/30 transition-all cursor-default">
                  {name}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
