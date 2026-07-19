"use client";

import React from "react";
import { Instagram, MessageCircle, ArrowUp } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const getLinkHref = (name: string, hash: string) => {
    if (name === "Portfolio") {
      return "/portfolio";
    }
    if (pathname === "/portfolio") {
      if (name === "Home") return "/";
      return `/${hash}`;
    }
    return hash;
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, name: string, hash: string) => {
    if (pathname === "/portfolio" && name === "Portfolio") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (pathname === "/portfolio" || name === "Portfolio") {
      return;
    }

    e.preventDefault();
    const targetElement = document.querySelector(hash);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="bg-[#111111] text-white/60 border-t border-white/5 py-16 md:py-24 relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute right-0 bottom-0 w-[300px] h-[300px] rounded-full bg-[#C6A76A]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Logo & Intro */}
          <div className="space-y-4">
            <span className="font-serif text-xl font-bold tracking-widest text-white block">
              LUXEE.VOW
            </span>
            <p className="text-xs font-sans font-light leading-relaxed max-w-xs">
              Premium Wedding & Event Content Creator based in Central Java. Documenting genuine emotions into beautiful cinematic digital memories.
            </p>
            <div className="flex space-x-4 pt-2">
              <a
                href="https://instagram.com/luxee.vow"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/80 hover:text-[#C6A76A] hover:border-[#C6A76A] transition-all"
                aria-label="Instagram Page"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/6289647000008"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/80 hover:text-[#C6A76A] hover:border-[#C6A76A] transition-all"
                aria-label="WhatsApp Chat"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs font-sans">
              <li>
                <a href={getLinkHref("Home", "#home")} onClick={(e) => handleLinkClick(e, "Home", "#home")} className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href={getLinkHref("About", "#about")} onClick={(e) => handleLinkClick(e, "About", "#about")} className="hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href={getLinkHref("Services", "#services")} onClick={(e) => handleLinkClick(e, "Services", "#services")} className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href={getLinkHref("Portfolio", "#portfolio")} onClick={(e) => handleLinkClick(e, "Portfolio", "#portfolio")} className="hover:text-white transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href={getLinkHref("Process", "#process")} onClick={(e) => handleLinkClick(e, "Process", "#process")} className="hover:text-white transition-colors">
                  Creative Process
                </a>
              </li>
            </ul>
          </div>

          {/* Services Quick Nav */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-2.5 text-xs font-sans">
              <li>
                <span className="text-white/50">Wedding Content Creator</span>
              </li>
              <li>
                <span className="text-white/50">Same Day Edit Content</span>
              </li>
              <li>
                <span className="text-white/50">Event Highlight Reels</span>
              </li>
              <li>
                <span className="text-white/50">Behind the Scenes (BTS)</span>
              </li>
              <li>
                <span className="text-white/50">Corporate & Launch Coverage</span>
              </li>
            </ul>
          </div>

          {/* Contact Details summary */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
              Central Java Office
            </h4>
            <p className="text-xs font-sans font-light leading-relaxed max-w-xs">
              Semarang, Central Java, Indonesia.<br />
              Deployable across Indonesia.<br />
              Email: contact@luxeevow.com<br />
              WhatsApp: +62 896-4700-0008
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <p className="text-[10px] font-sans text-white/40 tracking-wider">
            © {new Date().getFullYear()} LUXEE.VOW. ALL RIGHTS RESERVED. CINEMATIC MEMORIES CREATOR.
          </p>

          <div className="text-[9px] font-sans text-white/[0.12] tracking-[0.25em] uppercase pointer-events-none select-none">
            BenchCode™
          </div>

          <button
            onClick={handleScrollToTop}
            className="inline-flex items-center text-[10px] font-sans font-bold uppercase tracking-widest text-[#C6A76A] hover:text-white transition-colors"
          >
            Back To Top <ArrowUp className="ml-1.5 h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
