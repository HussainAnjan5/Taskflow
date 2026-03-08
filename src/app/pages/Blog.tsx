import { useState, useEffect, useRef } from "react";
import { Link } from "react-router";
import { Search, ArrowRight, Clock, User } from "lucide-react";
import { CTABanner } from "../components/CTABanner";
import { ContactForm } from "../components/ContactForm";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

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

const categories = ["All", "Productivity", "Study Tips", "Tools", "Collaboration", "Career"];

const articles = [
  {
    id: 1,
    title: "Top 5 Productivity Tips Every University Student Needs",
    excerpt: "Simple but powerful strategies to help you get more done in less time, backed by research and student experience.",
    category: "Productivity",
    readTime: "5 min read",
    author: "Alex Chen",
    authorInitials: "AC",
    date: "Mar 5, 2026",
    featured: false,
  },
  {
    id: 2,
    title: "How to Manage Group Projects Without the Drama",
    excerpt: "A step-by-step guide to keeping everyone on track and reducing the stress of team assignments.",
    category: "Collaboration",
    readTime: "7 min read",
    author: "Priya Sharma",
    authorInitials: "PS",
    date: "Mar 2, 2026",
    featured: false,
  },
  {
    id: 3,
    title: "Deadline Tracker vs To-Do List: Which is Right for You?",
    excerpt: "We compare the pros and cons of both approaches and explain when to use each one.",
    category: "Tools",
    readTime: "4 min read",
    author: "Marcus Williams",
    authorInitials: "MW",
    date: "Feb 28, 2026",
    featured: false,
  },
  {
    id: 4,
    title: "The Pomodoro Technique: Does it Actually Work for Students?",
    excerpt: "We put the famous time management method to the test with real university students.",
    category: "Study Tips",
    readTime: "6 min read",
    author: "Sarah Johnson",
    authorInitials: "SJ",
    date: "Feb 24, 2026",
    featured: false,
  },
  {
    id: 5,
    title: "Free Project Management Software for University Students: Compared",
    excerpt: "An honest comparison of the best free tools for managing uni work, including TaskFlow Pro.",
    category: "Tools",
    readTime: "8 min read",
    author: "Alex Chen",
    authorInitials: "AC",
    date: "Feb 20, 2026",
    featured: false,
  },
  {
    id: 6,
    title: "How to Organise Your Dissertation with a Task Management App",
    excerpt: "Break down your dissertation into manageable tasks and stay on track from proposal to submission.",
    category: "Study Tips",
    readTime: "10 min read",
    author: "Priya Sharma",
    authorInitials: "PS",
    date: "Feb 15, 2026",
    featured: false,
  },
];

const featuredArticle = {
  title: "The Complete Guide to Managing University Deadlines in 2026",
  excerpt: "Everything you need to know about staying on top of assignments, exams, and coursework this academic year. We cover planning strategies, tools, and techniques used by top-performing students.",
  category: "Productivity",
  readTime: "12 min read",
  author: "Alex Chen",
  authorInitials: "AC",
  date: "Mar 7, 2026",
};

const categoryColors: Record<string, string> = {
  Productivity: "bg-[#1A6BFF]/10 text-[#1A6BFF]",
  "Study Tips": "bg-[#00C9A7]/10 text-[#00C9A7]",
  Tools: "bg-[#FF8C42]/10 text-[#FF8C42]",
  Collaboration: "bg-[#9333ea]/10 text-[#9333ea]",
  Career: "bg-[#E53E3E]/10 text-[#E53E3E]",
};

export function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = articles.filter((a) => {
    const matchCat = activeCategory === "All" || a.category === activeCategory;
    const matchSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* Hero */}
      <section className="pt-32 pb-12" style={{ background: "linear-gradient(160deg, #0D1B3E 0%, #1a2f6e 100%)" }}>
        <div className="max-w-[700px] mx-auto px-6 text-center">
          <h1 className="text-[2.25rem] md:text-[3rem] font-[700] text-white leading-tight mb-4">
            Productivity Tips &{" "}
            <span className="text-[#00C9A7]">Resources</span> for Students
          </h1>
          <p className="text-white/60 text-[1.05rem] mb-8">
            Guides, strategies, and insights to help you study smarter, not harder.
          </p>
          <div className="relative max-w-[480px] mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#4A5568]/50" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-4 rounded-full bg-white text-[0.9rem] text-[#0D1B3E] placeholder:text-[#4A5568]/40 border-0 outline-none shadow-[0_8px_32px_rgba(0,0,0,0.15)]"
            />
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-12 bg-[#F8FAFF]">
        <div className="max-w-[1100px] mx-auto px-6">
          <Reveal>
            <div className="grid md:grid-cols-2 gap-8 bg-white rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_4px_16px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_32px_rgba(26,107,255,0.12)] transition-all">
              <div className="aspect-[16/10] md:aspect-auto relative overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1600096036367-a2bf5895620e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwc3R1ZHlpbmclMjBsaWJyYXJ5JTIwdW5pdmVyc2l0eXxlbnwxfHx8fDE3NzI5OTgwMzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Student studying in a university library managing deadlines"
                  className="w-full h-full object-cover"
                  width={600}
                  height={400}
                />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <span className={`inline-block w-fit text-[0.7rem] font-[700] px-3 py-1 rounded-full mb-3 ${categoryColors[featuredArticle.category]}`}>
                  {featuredArticle.category}
                </span>
                <h2 className="text-[1.5rem] font-[700] text-[#0D1B3E] mb-3 leading-tight">
                  {featuredArticle.title}
                </h2>
                <p className="text-[0.9rem] text-[#4A5568] leading-relaxed mb-5">
                  {featuredArticle.excerpt}
                </p>
                <div className="flex items-center gap-4 mb-5">
                  <div className="flex items-center gap-1.5 text-[0.8rem] text-[#4A5568]">
                    <Clock className="w-3.5 h-3.5" /> {featuredArticle.readTime}
                  </div>
                  <div className="flex items-center gap-1.5 text-[0.8rem] text-[#4A5568]">
                    <User className="w-3.5 h-3.5" /> {featuredArticle.author}
                  </div>
                  <span className="text-[0.8rem] text-[#4A5568]">{featuredArticle.date}</span>
                </div>
                <a href="#" className="inline-flex items-center text-[0.9rem] font-[600] text-[#1A6BFF] no-underline">
                  Read Article <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-6 bg-white border-b border-[#E2E8F0] sticky top-[72px] z-30">
        <div className="max-w-[1100px] mx-auto px-6">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-[0.8rem] font-[600] transition-all ${
                  activeCategory === cat
                    ? "bg-[#1A6BFF] text-white"
                    : "border border-[#E2E8F0] text-[#4A5568] hover:border-[#1A6BFF] hover:text-[#1A6BFF]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Article Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-[1100px] mx-auto px-6">
          {filteredArticles.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-[1.1rem] text-[#4A5568]">No articles found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article, i) => (
                <Reveal key={article.id} delay={i * 80}>
                  <article className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.08)] hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(26,107,255,0.12)] transition-all">
                    <div className="aspect-[16/9] relative overflow-hidden" style={{
                      background: `linear-gradient(135deg, ${article.category === "Productivity" ? "#1A6BFF" : article.category === "Collaboration" ? "#9333ea" : article.category === "Tools" ? "#FF8C42" : "#00C9A7"}20, ${article.category === "Productivity" ? "#00C9A7" : article.category === "Collaboration" ? "#1A6BFF" : article.category === "Tools" ? "#1A6BFF" : "#1A6BFF"}20)`,
                    }}>
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-[2rem]">
                          {article.category === "Productivity" ? "🚀" : article.category === "Collaboration" ? "👥" : article.category === "Tools" ? "🛠️" : article.category === "Study Tips" ? "📚" : "💼"}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <span className={`inline-block text-[0.7rem] font-[700] px-3 py-1 rounded-full mb-3 ${categoryColors[article.category] || "bg-[#E2E8F0] text-[#4A5568]"}`}>
                        {article.category}
                      </span>
                      <h3 className="text-[1.05rem] font-[600] text-[#0D1B3E] mb-2 leading-snug">{article.title}</h3>
                      <p className="text-[0.85rem] text-[#4A5568] leading-relaxed mb-4 line-clamp-2">{article.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-7 h-7 rounded-full bg-[#1A6BFF] flex items-center justify-center text-white text-[0.6rem] font-[700]">
                            {article.authorInitials}
                          </div>
                          <div>
                            <p className="text-[0.75rem] font-[500] text-[#0D1B3E]">{article.author}</p>
                            <p className="text-[0.7rem] text-[#4A5568]">{article.date}</p>
                          </div>
                        </div>
                        <span className="text-[0.75rem] text-[#4A5568] flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {article.readTime}
                        </span>
                      </div>
                      <a href="#" className="inline-flex items-center text-[0.85rem] font-[600] text-[#1A6BFF] no-underline mt-4">
                        Read more <ArrowRight className="w-3.5 h-3.5 ml-1" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-16 bg-[#0D1B3E]">
        <div className="max-w-[600px] mx-auto px-6 text-center">
          <Reveal>
            <h2 className="text-[1.5rem] md:text-[1.75rem] font-[700] text-white mb-3">
              Get weekly productivity tips in your inbox
            </h2>
            <p className="text-white/50 text-[0.9rem] mb-6">
              Join 2,400+ students already using TaskFlow Pro
            </p>
            <ContactForm variant="dark" buttonText="Subscribe" />
            <p className="text-white/30 text-[0.7rem] mt-3">
              We respect your privacy. Unsubscribe anytime.
            </p>
          </Reveal>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}