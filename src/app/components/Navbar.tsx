import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, CheckSquare } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const links = [
    { to: "/", label: "Home" },
    { to: "/features", label: "Features" },
    { to: "/pricing", label: "Pricing" },
    { to: "/blog", label: "Blog" },
    { to: "/about", label: "About" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0D1B3E]/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
        style={{ height: 72, fontFamily: "'Poppins', sans-serif" }}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-[1200px] mx-auto px-6 h-full flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-white no-underline" aria-label="TaskFlow Pro Home">
            <div className="w-9 h-9 rounded-lg bg-[#1A6BFF] flex items-center justify-center">
              <CheckSquare className="w-5 h-5 text-white" />
            </div>
            <span className="text-[1.25rem] font-[700] text-white tracking-tight">
              TaskFlow Pro
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-[0.9rem] font-[500] transition-all duration-200 no-underline relative pb-1 ${
                  isActive(link.to)
                    ? "text-white after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#00C9A7]"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:block">
            <Link
              to="/pricing"
              className="inline-flex items-center justify-center px-6 py-2.5 bg-[#1A6BFF] text-white text-[0.875rem] font-[600] rounded-full no-underline transition-all duration-200 hover:bg-[#1557e0] hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(26,107,255,0.25)]"
            >
              Start Free Trial
            </Link>
          </div>

          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[#0D1B3E] transition-transform duration-300 lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-[1.5rem] font-[600] no-underline transition-colors ${
                isActive(link.to) ? "text-[#00C9A7]" : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/pricing"
            className="mt-4 inline-flex items-center justify-center px-8 py-3.5 bg-[#1A6BFF] text-white text-[1rem] font-[600] rounded-full no-underline"
          >
            Start Free Trial
          </Link>
        </div>
      </div>
    </>
  );
}
