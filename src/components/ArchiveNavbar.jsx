"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, FileText } from "lucide-react";
import { heroMeta } from "@/data/season4Data";

const SECTION_IDS = ["theme", "agenda", "speakers", "awards", "partners", "glimpses"];

export default function ArchiveNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const navLinks = [
    { name: "Theme", href: "#theme", id: "theme" },
    { name: "Sessions", href: "#agenda", id: "agenda" },
    { name: "Speakers", href: "#speakers", id: "speakers" },
    { name: "Awards", href: "#awards", id: "awards" },
    { name: "Partners", href: "#partners", id: "partners" },
    { name: "Glimpses", href: "#glimpses", id: "glimpses" },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
      {/* GPU Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2.5px] w-full bg-brand-primary origin-left fixed top-0 left-0 z-[60] pointer-events-none"
      />

      {/* Main Frosted Bar */}
      <div
        className={`w-full backdrop-blur-xl border-b transition-all duration-300 py-2 md:py-2.5 px-4 sm:px-6 md:px-10 ${
          scrolled
            ? "bg-brand-surface/95 border-brand-primary/15 shadow-md"
            : "bg-brand-surface/90 border-brand-primary/10 shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex-shrink-0 group cursor-pointer">
            <Link href="/seasons/season-4" className="flex items-center">
              <img
                src={heroMeta.navLogo}
                alt="Brand R.Comm Logo"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-9 sm:h-10 md:h-12 lg:h-14 -my-1.5 md:-my-3 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`relative text-sm transition-colors py-2 group ${
                    isActive
                      ? "text-brand-primary font-bold"
                      : "font-medium text-brand-dark/80 hover:text-brand-primary"
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-brand-primary transition-all duration-300 rounded-full ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              );
            })}
          </div>

          {/* After Event Report Action */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href={heroMeta.reportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brand-primary hover:bg-brand-primary-hover text-white px-5 py-2 rounded-lg text-xs font-bold tracking-wide transition-all shadow-md shadow-brand-primary/25 hover:-translate-y-0.5"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{heroMeta.reportLabel}</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center gap-2.5">
            <a
              href={heroMeta.reportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-brand-primary hover:bg-brand-primary-hover text-white px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-wide shadow-sm"
            >
              <FileText className="w-3 h-3" />
              <span>Report</span>
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
              className="text-brand-dark hover:text-brand-primary focus:outline-none p-1 cursor-pointer"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Animated Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="lg:hidden absolute top-full left-0 w-full bg-brand-surface/95 backdrop-blur-md border-b border-brand-dark/10 py-5 px-5 flex flex-col space-y-3 shadow-xl"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`flex items-center justify-between text-base font-serif border-b border-brand-dark/5 pb-2 transition-colors ${
                    isActive
                      ? "text-brand-primary font-bold"
                      : "text-brand-dark/90 hover:text-brand-primary"
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-brand-primary" />
                  )}
                </a>
              );
            })}
            <a
              href={heroMeta.reportUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 bg-brand-primary hover:bg-brand-primary-hover text-white px-5 py-3 rounded-xl text-sm font-bold tracking-wide transition-colors shadow-md"
            >
              <FileText className="w-4 h-4" />
              <span>{heroMeta.reportLabel}</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
