"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Process", href: "#process" },
  { name: "Why Us", href: "#why-choose-us" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getLinkHref = (link: typeof navLinks[0]) => {
    if (link.name === "Portfolio") {
      return "/portfolio";
    }
    if (pathname === "/portfolio") {
      if (link.name === "Home") return "/";
      return `/${link.href}`;
    }
    return link.href;
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, link: typeof navLinks[0]) => {
    setIsMobileMenuOpen(false);

    if (pathname === "/portfolio" && link.name === "Portfolio") {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    if (pathname === "/portfolio") {
      // Let standard browser link navigation take over to return to /#hash
      return;
    }

    if (link.name === "Portfolio") {
      // Let standard link navigation go to /portfolio page
      return;
    }

    // Otherwise, smooth scroll on home page
    e.preventDefault();
    const targetElement = document.querySelector(link.href);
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
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#FAF8F6]/90 backdrop-blur-md border-b border-[#EAEAEA]/80 py-4 shadow-sm"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a
            href={pathname === "/portfolio" ? "/" : "#home"}
            onClick={(e) => handleLinkClick(e, { name: "Home", href: "#home" })}
            className="flex flex-col group cursor-pointer"
          >
            <span
              className={`font-serif text-2xl font-bold tracking-widest transition-colors duration-300 ${
                isScrolled ? "text-[#111111]" : "text-white"
              }`}
            >
              LUXEE.VOW
            </span>
            <span
              className={`text-[9px] tracking-[0.3em] uppercase font-sans font-medium transition-colors duration-300 ${
                isScrolled ? "text-[#C6A76A]" : "text-[#C6A76A]"
              }`}
            >
              Wedding & Event Creator
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-8">
            <ul className="flex items-center space-x-8">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={getLinkHref(link)}
                    onClick={(e) => handleLinkClick(e, link)}
                    className={`font-sans text-xs tracking-wider uppercase transition-all duration-300 hover:text-[#C6A76A] relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#C6A76A] after:transition-all after:duration-300 hover:after:w-full ${
                      isScrolled ? "text-[#444444]" : "text-white/80"
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href={pathname === "/portfolio" ? "/#contact" : "#contact"}
              onClick={(e) => handleLinkClick(e, { name: "Contact", href: "#contact" })}
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full font-sans text-xs font-semibold tracking-wider uppercase bg-[#C6A76A] hover:bg-[#B59659] text-white transition-all duration-300 hover:shadow-lg hover:shadow-[#C6A76A]/20"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 focus:outline-none transition-colors"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? (
              <X className={`h-6 w-6 ${isScrolled ? "text-[#111111]" : "text-white"}`} />
            ) : (
              <Menu className={`h-6 w-6 ${isScrolled ? "text-[#111111]" : "text-white"}`} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#FAF8F6] pt-24 px-6 pb-8 flex flex-col justify-between lg:hidden border-b border-[#EAEAEA]"
          >
            <div className="flex flex-col space-y-6 mt-8">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  href={getLinkHref(link)}
                  onClick={(e) => handleLinkClick(e, link)}
                  className="font-serif text-3xl text-[#111111] hover:text-[#C6A76A] transition-colors py-2 block border-b border-[#EAEAEA]/40"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="space-y-6"
            >
              <a
                href={pathname === "/portfolio" ? "/#contact" : "#contact"}
                onClick={(e) => handleLinkClick(e, { name: "Contact", href: "#contact" })}
                className="w-full inline-flex items-center justify-center px-6 py-4 rounded-full font-sans text-sm font-semibold tracking-widest uppercase bg-[#C6A76A] hover:bg-[#B59659] text-white transition-all"
              >
                Book Your Special Date <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <div className="text-center text-xs text-[#444444] tracking-wide">
                LUXEE.VOW — Based in Central Java, Indonesia
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
