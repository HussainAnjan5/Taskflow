import { Link } from "react-router";
import { CheckSquare, Github, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer
      className="bg-[#0D1B3E] pt-16 pb-8"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Logo column */}
          <div>
            <Link to="/" className="flex items-center gap-2 no-underline mb-4">
              <div className="w-9 h-9 rounded-lg bg-[#1A6BFF] flex items-center justify-center">
                <CheckSquare className="w-5 h-5 text-white" />
              </div>
              <span className="text-[1.125rem] font-[700] text-white">TaskFlow Pro</span>
            </Link>
            <p className="text-[#94A3B8] text-[0.875rem] leading-relaxed">
              Get everything done. Miss nothing. The task management app built for students.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-white text-[0.875rem] font-[600] mb-4 uppercase tracking-wider">Product</h4>
            <div className="flex flex-col gap-3">
              {[
                { to: "/features", label: "Features" },
                { to: "/pricing", label: "Pricing" },
                { to: "/blog", label: "Blog" },
              ].map((link) => (
                <Link key={link.to} to={link.to} className="text-[#94A3B8] text-[0.875rem] no-underline hover:text-white transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white text-[0.875rem] font-[600] mb-4 uppercase tracking-wider">Company</h4>
            <div className="flex flex-col gap-3">
              {[
                { to: "/about", label: "About Us" },
                { to: "/about", label: "Contact" },
                { to: "/blog", label: "Careers" },
              ].map((link, i) => (
                <Link key={i} to={link.to} className="text-[#94A3B8] text-[0.875rem] no-underline hover:text-white transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-white text-[0.875rem] font-[600] mb-4 uppercase tracking-wider">Connect</h4>
            <div className="flex gap-4 mb-4">
              {[
                { icon: Twitter, label: "Twitter" },
                { icon: Linkedin, label: "LinkedIn" },
                { icon: Github, label: "GitHub" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-[#94A3B8] hover:text-[#00C9A7] hover:bg-white/10 transition-all"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            <p className="text-[#94A3B8] text-[0.8rem]">hello@taskflowpro.com</p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#94A3B8] text-[0.8rem]">
            &copy; 2026 TaskFlow Pro. All rights reserved.
          </p>
          <p className="text-[#94A3B8] text-[0.8rem]">
            GDPR Compliant &middot; Made with love for students
          </p>
        </div>
      </div>
    </footer>
  );
}
