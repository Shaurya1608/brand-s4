"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useInView, AnimatePresence, MotionConfig } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  User,
  Calendar,
  MapPin,
  Star,
  Mic,
  Users,
  Award,
  Handshake,
  Phone,
  Mail,
  Globe,
  X,
  ChevronLeft,
  ChevronRight,
  FileText,
  Download,
  Play,
  Presentation,
  Images,
  Maximize2,
  ChevronDown,
  LayoutGrid,
  Columns2,
} from "lucide-react";
import ArchiveNavbar from "@/components/ArchiveNavbar";
import {
  heroMeta,
  themeContent,
  stats,
  sessions,
  brandPresentations,
  speakerGroups,
  awardsData,
  sponsorsMeta,
  sponsorsData,
  glimpseMeta,
  glimpseImages,
} from "@/data/season4Data";

const sectionReveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
};

const STAT_ICONS = {
  Mic,
  Users,
  Award,
  Handshake,
};

const AnimatedCounter = ({ value }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: "some" });

  const match = value.match(/^([\d,]+)(.*)$/);
  const numericValue = match ? parseInt(match[1].replace(/,/g, ""), 10) : 0;
  const suffix = match ? match[2] : "";
  const hasComma = match ? match[1].includes(",") : false;

  useEffect(() => {
    if (isInView && numericValue > 0) {
      let startTimestamp = null;
      const duration = 1400;

      const updateCounter = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const elapsedTime = timestamp - startTimestamp;
        if (elapsedTime < duration) {
          setCount(Math.floor((elapsedTime / duration) * numericValue));
          requestAnimationFrame(updateCounter);
        } else {
          setCount(numericValue);
        }
      };

      requestAnimationFrame(updateCounter);
    }
  }, [isInView, numericValue]);

  const formattedCount = hasComma ? count.toLocaleString() : count;

  return (
    <span ref={ref}>
      {formattedCount}
      {suffix}
    </span>
  );
};

const PortraitAvatar = ({ src, alt, imageClass = "" }) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-brand-primary/10 to-brand-primary/20 text-brand-primary/55">
        <User className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`w-full h-full transition-transform duration-500 ${
        imageClass || "object-contain object-bottom pt-1.5 group-hover:scale-105"
      }`}
      onError={() => setFailed(true)}
    />
  );
};

export default function Season4Page() {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [visibleGlimpses, setVisibleGlimpses] = useState(13);
  const [modalVisibleCount, setModalVisibleCount] = useState(24);
  const [galleryDensity, setGalleryDensity] = useState("grid");
  const touchStartX = useRef(null);
  const galleryScrollRef = useRef(null);
  const gallerySentinelRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isGalleryOpen || selectedImageIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isGalleryOpen, selectedImageIndex]);

  useEffect(() => {
    if (!isGalleryOpen || selectedImageIndex !== null) return;
    const handleEsc = (e) => {
      if (e.key === "Escape") setIsGalleryOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isGalleryOpen, selectedImageIndex]);

  useEffect(() => {
    if (!isGalleryOpen) {
      setModalVisibleCount(24);
      return;
    }
    if (modalVisibleCount >= glimpseImages.length || !gallerySentinelRef.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setModalVisibleCount((c) => Math.min(c + 24, glimpseImages.length));
        }
      },
      { root: galleryScrollRef.current, rootMargin: "400px" }
    );
    obs.observe(gallerySentinelRef.current);
    return () => obs.disconnect();
  }, [isGalleryOpen, modalVisibleCount]);

  useEffect(() => {
    if (selectedImageIndex === null) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setSelectedImageIndex(null);
      if (e.key === "ArrowLeft") {
        setSelectedImageIndex((prev) =>
          prev === 0 ? glimpseImages.length - 1 : prev - 1
        );
      }
      if (e.key === "ArrowRight") {
        setSelectedImageIndex((prev) =>
          prev === glimpseImages.length - 1 ? 0 : prev + 1
        );
      }
    };
    window.addEventListener("keydown", handleKey);

    // Preload adjacent fullscreen lightbox images for instant arrow/swipe transitions
    const nextIdx = selectedImageIndex === glimpseImages.length - 1 ? 0 : selectedImageIndex + 1;
    const prevIdx = selectedImageIndex === 0 ? glimpseImages.length - 1 : selectedImageIndex - 1;
    [glimpseImages[nextIdx]?.full, glimpseImages[prevIdx]?.full].forEach((src) => {
      if (src) {
        const preloadImg = new window.Image();
        preloadImg.src = src;
      }
    });

    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedImageIndex]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        setSelectedImageIndex((prev) =>
          prev === glimpseImages.length - 1 ? 0 : prev + 1
        );
      } else {
        setSelectedImageIndex((prev) =>
          prev === 0 ? glimpseImages.length - 1 : prev - 1
        );
      }
    }
    touchStartX.current = null;
  };

  return (
    <MotionConfig reducedMotion="user">
    <main className="min-h-screen bg-brand-surface text-brand-dark font-sans selection:bg-brand-primary selection:text-white overflow-x-clip">
      {/* Static Archive Navigation */}
      <ArchiveNavbar />

      {/* 1. Hero Section */}
      <section
        className="relative min-h-[100svh] flex flex-col items-center justify-center pt-24 pb-10 sm:pt-24 sm:pb-12 text-white overflow-hidden"
      >
        <img
          src={heroMeta.heroBg}
          alt=""
          aria-hidden="true"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        />
        <div className="absolute inset-0 bg-black/68 pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="text-center flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/50 border border-white/25 text-[#a3d95b] font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-widest mb-3 shadow-lg backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#a3d95b] animate-pulse" />
              {heroMeta.editionBadge}
            </div>

            <div className="mb-3 flex justify-center">
              <img
                src={heroMeta.logo}
                alt="BRC 2026"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-11 sm:h-16 md:h-20 object-contain drop-shadow-2xl"
              />
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-[2.5rem] font-serif font-bold leading-[1.2] mb-3 text-white drop-shadow-lg max-w-3xl">
              From innovation to adoption:{" "}
              <span className="text-[#a3d95b] italic font-normal">
                the next generation of Indian agriculture.
              </span>
            </h1>

            <p className="text-xs sm:text-sm md:text-[15px] text-white/95 max-w-2xl mx-auto leading-relaxed mb-5 sm:mb-6 drop-shadow px-1">
              {heroMeta.description}
            </p>

            {/* 4 Metadata Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 w-full max-w-5xl mt-1 items-stretch">
              <div className="bg-black/45 backdrop-blur-md rounded-xl sm:rounded-2xl p-2.5 sm:p-3 border border-white/15 shadow-lg hover:bg-black/55 hover:border-[#a3d95b]/50 transition-all duration-300 flex items-center gap-3 text-left h-full">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 text-[#a3d95b] shadow-inner">
                  <Star className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[#a3d95b] font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-widest mb-0.5">
                    Event
                  </div>
                  <div className="font-semibold text-xs text-white leading-snug">
                    {heroMeta.event}
                  </div>
                </div>
              </div>

              <div className="bg-black/45 backdrop-blur-md rounded-xl sm:rounded-2xl p-2.5 sm:p-3 border border-white/15 shadow-lg hover:bg-black/55 hover:border-[#a3d95b]/50 transition-all duration-300 flex items-center gap-3 text-left h-full">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 text-[#a3d95b] shadow-inner">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[#a3d95b] font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-widest mb-0.5">
                    Venue
                  </div>
                  <div className="font-semibold text-xs text-white leading-snug">
                    {heroMeta.venue}
                  </div>
                </div>
              </div>

              <div className="bg-black/45 backdrop-blur-md rounded-xl sm:rounded-2xl p-2.5 sm:p-3 border border-white/15 shadow-lg hover:bg-black/55 hover:border-[#a3d95b]/50 transition-all duration-300 flex items-center gap-3 text-left h-full">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 text-[#a3d95b] shadow-inner">
                  <Calendar className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[#a3d95b] font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-widest mb-0.5">
                    Date
                  </div>
                  <div className="font-semibold text-xs text-white leading-snug">
                    {heroMeta.date}
                  </div>
                </div>
              </div>

              <a
                href={heroMeta.reportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#a3d95b]/25 via-black/45 to-black/55 backdrop-blur-md rounded-xl sm:rounded-2xl p-2.5 sm:p-3 border border-[#a3d95b]/60 hover:border-[#a3d95b] shadow-xl hover:shadow-[0_0_25px_rgba(163,217,91,0.3)] hover:from-[#a3d95b]/35 transition-all duration-300 flex items-center justify-between gap-2 text-left group cursor-pointer h-full"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#a3d95b] text-brand-dark flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[#a3d95b] font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-widest mb-0.5">
                      Report
                    </div>
                    <div className="font-bold text-xs text-white leading-snug">
                      {heroMeta.reportLabel}
                    </div>
                  </div>
                </div>
                <div className="w-7 h-7 rounded-lg bg-[#a3d95b]/20 border border-[#a3d95b]/30 flex items-center justify-center shrink-0 text-[#a3d95b] group-hover:bg-[#a3d95b] group-hover:text-brand-dark transition-all">
                  <Download className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
                </div>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Clickable Scroll Cue (Desktop) */}
        <a
          href="#theme"
          aria-label="Scroll to Theme section"
          className="hidden lg:flex flex-col items-center absolute bottom-4 left-1/2 -translate-x-1/2 z-10 opacity-75 hover:opacity-100 transition-opacity"
        >
          <span className="text-[9px] font-mono tracking-[0.28em] text-white/80 uppercase mb-1.5 font-bold">
            Scroll
          </span>
          <div className="w-[1.5px] h-7 bg-gradient-to-b from-[#a3d95b] to-transparent animate-pulse" />
        </a>
      </section>

      {/* 2. Theme Section */}
      <section id="theme" className="py-12 sm:py-16 md:py-20 bg-brand-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            {...sectionReveal}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start"
          >
            <div>
              <div className="text-brand-primary font-mono text-xs sm:text-sm font-bold uppercase tracking-widest mb-3">
                {themeContent.eyebrow}
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold leading-tight mb-5">
                {themeContent.heading}
              </h2>
              <div className="text-sm sm:text-base text-brand-dark/80 leading-relaxed space-y-4">
                {themeContent.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-5 sm:gap-6">
              <div className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl shadow-sm border border-brand-primary/10 relative">
                <div className="text-4xl sm:text-5xl text-brand-primary/20 font-serif absolute top-3 left-5">
                  &ldquo;
                </div>
                <p className="text-lg sm:text-xl font-serif italic leading-relaxed text-brand-dark relative z-10 pt-2 mb-5">
                  {themeContent.quote.text}
                </p>
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-brand-surface flex items-center justify-center overflow-hidden border border-brand-primary/20 shrink-0">
                    <PortraitAvatar
                      src={themeContent.quote.image}
                      alt={themeContent.quote.author}
                      imageClass="object-cover object-top"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-xs sm:text-sm uppercase tracking-wider text-brand-dark">
                      {themeContent.quote.author}
                    </div>
                    <div className="text-[11px] sm:text-xs text-brand-dark/60 font-mono mt-0.5">
                      {themeContent.quote.role}
                    </div>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl shadow-sm border border-brand-primary/10 group">
                <img
                  src={themeContent.stagePhoto}
                  alt="BRAND R.Comm Stage"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-52 sm:h-64 md:h-72 object-cover object-[center_30%] group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Stats Bar */}
      <section className="relative z-20 bg-brand-primary py-6 border-y border-brand-primary/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 md:gap-0 md:divide-x md:divide-white/20">
            {stats.map((stat, i) => {
              const Icon = STAT_ICONS[stat.icon] || Star;
              return (
                <div key={i} className="px-2 sm:px-4 flex flex-col items-center text-center">
                  <Icon className="text-white/80 w-4 h-4 sm:w-5 sm:h-5 mb-1.5 sm:mb-2" />
                  <div className="text-2xl sm:text-3xl md:text-4xl font-sans font-bold text-white mb-0.5 sm:mb-1">
                    <AnimatedCounter value={stat.value} />
                  </div>
                  <div className="text-[9px] sm:text-[10px] md:text-[11px] font-mono font-bold text-white uppercase tracking-widest">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. "On the Day" Sessions + Brand Presentations */}
      <section id="agenda" className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            {...sectionReveal}
            className="mb-10 sm:mb-12 text-center max-w-3xl mx-auto"
          >
            <div className="text-brand-primary font-mono text-xs sm:text-sm font-bold uppercase tracking-widest mb-2.5">
              On the day
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-2.5">
              Six conversations, one question
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-brand-dark/80">
              Each session built on the last, from the soil up to the screen.
            </p>
          </motion.div>

          <motion.div
            {...sectionReveal}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
          >
            {sessions.map((session, i) => (
              <div
                key={i}
                className="bg-brand-surface rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-brand-primary/10 group flex flex-col justify-between"
              >
                <div className="flex flex-col h-full">
                  <div className="h-44 sm:h-52 md:h-56 overflow-hidden bg-brand-primary/5 relative">
                    <img
                      src={session.image}
                      alt={session.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 sm:p-6 flex flex-col justify-between flex-1">
                    <div>
                      <div className="text-brand-primary font-mono text-[10px] font-bold uppercase tracking-widest mb-1.5">
                        {session.tag}
                      </div>
                      <h3 className="text-base sm:text-lg font-bold font-serif leading-tight mb-2 text-brand-dark">
                        {session.title}
                      </h3>
                      <p className="text-brand-dark/70 leading-relaxed text-xs sm:text-sm">
                        {session.description}
                      </p>
                    </div>
                    {session.hasVideo && session.videoUrl && (
                      <a
                        href={session.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 mt-4 pt-3 border-t border-brand-primary/10 text-xs font-bold text-[#2d5a27] hover:text-[#183815] transition-colors group/btn"
                      >
                        <Play className="w-3.5 h-3.5 fill-[#2d5a27] text-[#2d5a27]" />
                        <span>Watch Panel Discussion</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Mini-Section: Brand Presentations */}
          <motion.div
            {...sectionReveal}
            className="mt-10 sm:mt-14 pt-8 sm:pt-10 border-t border-brand-primary/10"
          >
            <div className="flex items-center justify-between mb-5 sm:mb-6">
              <div>
                <div className="text-brand-primary font-mono text-[10px] font-bold uppercase tracking-widest mb-1">
                  Between Panels
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-serif font-bold text-brand-dark">
                  Brand Presentations
                </h3>
              </div>
              <span className="text-brand-primary font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest">
                4 Presentations
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
              {brandPresentations.map((bp, idx) => (
                <div
                  key={idx}
                  className="bg-brand-surface rounded-2xl p-5 sm:p-6 border border-brand-primary/15 flex flex-col items-center text-center justify-between hover:border-brand-primary/40 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
                >
                  <div className="flex flex-col items-center w-full">
                    <div className="flex items-center justify-center gap-2 text-brand-primary font-mono text-[10px] font-bold uppercase tracking-widest mb-4">
                      <Presentation className="w-3.5 h-3.5 shrink-0" />
                      <span>{bp.company}</span>
                    </div>

                    {bp.images?.length > 0 && (
                      <div className="flex items-center justify-center gap-2.5 h-18 sm:h-20 mb-4">
                        {bp.images.map((img, iIdx) => (
                          <div
                            key={iIdx}
                            className={`${
                              bp.images.length > 1
                                ? "w-16 h-16 sm:w-[72px] sm:h-[72px]"
                                : "w-18 h-18 sm:w-20 sm:h-20"
                            } rounded-full overflow-hidden border-2 border-white ring-1 ring-brand-primary/20 group-hover:ring-brand-primary/60 shadow-sm bg-gradient-to-b from-white to-[#edf3e4] flex items-center justify-center shrink-0`}
                          >
                            <PortraitAvatar src={img.src} alt={img.alt} />
                          </div>
                        ))}
                      </div>
                    )}

                    <h4 className="font-serif font-bold text-base sm:text-lg text-[#183815] leading-snug group-hover:text-brand-primary transition-colors">
                      {bp.presenter}
                    </h4>
                  </div>
                  <p className="text-xs text-brand-dark/70 font-sans font-medium mt-1.5">
                    {bp.designation}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. Speakers Section (Panel-Wise Grouping) */}
      <section id="speakers" className="cv-auto py-12 sm:py-16 md:py-20 bg-brand-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            {...sectionReveal}
            className="mb-10 sm:mb-14 text-center max-w-3xl mx-auto"
          >
            <div className="text-brand-primary font-mono text-xs font-bold uppercase tracking-widest mb-2">
              Voices from the stage
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-2.5 text-brand-dark">
              50+ leaders who shaped the conversation
            </h2>
            <p className="text-sm sm:text-base text-brand-dark/75 leading-relaxed">
              Scientists, CEOs and policy leaders who spoke across the inaugural, four panels, the CEO roundtable and brand presentations.
            </p>
          </motion.div>

          <div className="space-y-8 sm:space-y-10">
            {speakerGroups.map((group, gIdx) => {
              const colonIdx = group.groupTitle.indexOf(":");
              const groupTag =
                colonIdx !== -1
                  ? group.groupTitle.slice(0, colonIdx).trim()
                  : null;
              const groupHeading =
                colonIdx !== -1
                  ? group.groupTitle.slice(colonIdx + 1).trim()
                  : group.groupTitle;

              return (
                <motion.div
                  key={gIdx}
                  {...sectionReveal}
                  className="bg-white/95 rounded-2xl sm:rounded-3xl border border-brand-primary/15 shadow-xs px-5 py-7 sm:px-8 sm:py-9 md:px-10 md:py-10"
                >
                  <div className="flex flex-col items-center text-center mb-7 sm:mb-9">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-surface border border-brand-primary/20 mb-2.5">
                      {groupTag && (
                        <>
                          <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#2d5a27]">
                            {groupTag}
                          </span>
                          <span className="w-1 h-1 rounded-full bg-brand-primary/50" />
                        </>
                      )}
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-brand-primary">
                        {group.speakers.length}{" "}
                        {group.speakers.length === 1 ? "Speaker" : "Speakers"}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl md:text-[28px] font-serif font-bold text-[#183815] leading-snug tracking-tight max-w-2xl">
                      {groupHeading}
                    </h3>
                    <div className="mt-3.5 flex items-center gap-2">
                      <span className="h-px w-8 bg-brand-primary/30" />
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                      <span className="h-px w-8 bg-brand-primary/30" />
                    </div>
                  </div>

                  <div className="flex flex-wrap justify-center gap-x-3.5 sm:gap-x-6 gap-y-7 sm:gap-y-9">
                    {group.speakers.map((speaker, sIdx) => (
                      <div
                        key={`${gIdx}-${sIdx}`}
                        className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-1rem)] md:w-[calc(25%-1.125rem)] lg:w-[calc(20%-1.2rem)] xl:w-[calc(16.666%-1.25rem)] flex flex-col items-center text-center group cursor-default"
                      >
                        <div className="w-18 h-18 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full overflow-hidden mb-2.5 sm:mb-3 relative border-2 border-brand-primary/15 group-hover:border-brand-primary transition-colors duration-300 shadow-sm bg-gradient-to-b from-[#f5f8f0] to-brand-surface flex items-center justify-center">
                          <PortraitAvatar
                            src={speaker.image}
                            alt={speaker.name}
                            imageClass={speaker.imageClass}
                          />
                        </div>
                        <h4 className="font-semibold text-xs sm:text-sm text-brand-dark group-hover:text-brand-primary transition-colors duration-200 leading-snug mb-0.5 sm:mb-1">
                          {speaker.name}
                        </h4>
                        <p className="text-[10px] sm:text-[11px] text-brand-dark/65 leading-snug font-sans font-medium px-0.5">
                          {speaker.designation}, {speaker.company}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Gala Awards Night (All 26 Winners) */}
      <section id="awards" className="cv-auto py-12 sm:py-16 bg-white text-brand-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div {...sectionReveal} className="mb-7 sm:mb-8">
            <div className="text-brand-primary font-mono text-xs font-bold uppercase tracking-widest mb-1.5">
              {awardsData.eyebrow}
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold mb-2.5 text-brand-dark">
              {awardsData.heading}
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-brand-dark/70 max-w-3xl leading-relaxed">
              {awardsData.intro}
            </p>
          </motion.div>

          {/* All Awardees Group Photo */}
          {awardsData.groupPhoto && (
            <motion.div
              {...sectionReveal}
              className="mb-8 sm:mb-10 rounded-2xl overflow-hidden border border-brand-primary/15 shadow-sm relative"
            >
              <img
                src={awardsData.groupPhoto}
                alt="BRAND R.Comm 2026 Awardees on Stage"
                loading="lazy"
                decoding="async"
                className="aspect-[16/9] sm:aspect-[21/9] max-h-[420px] w-full object-cover object-center"
              />
              <div className="bg-gradient-to-t from-black/75 via-black/30 to-transparent px-4 sm:px-6 py-3 sm:py-4 absolute inset-x-0 bottom-0 flex items-center justify-between">
                <span className="text-white text-xs sm:text-sm font-serif font-semibold tracking-wide">
                  BRAND R.Comm 2026 Awardees on Stage
                </span>
                <span className="text-[#a3d95b] font-mono text-[10px] font-bold uppercase tracking-widest">
                  26 Honours
                </span>
              </div>
            </motion.div>
          )}

          {/* Lifetime Achievement */}
          <motion.div
            {...sectionReveal}
            className="bg-brand-surface rounded-2xl overflow-hidden border border-brand-primary/10 mb-8 sm:mb-10 shadow-xs"
          >
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 aspect-[3/2] md:aspect-auto md:min-h-[240px] bg-gradient-to-br from-brand-primary/15 via-brand-surface to-brand-primary/5 flex items-center justify-center overflow-hidden">
                {awardsData.lifetimeAchievement.image ? (
                  <img
                    src={awardsData.lifetimeAchievement.image}
                    alt={awardsData.lifetimeAchievement.winner}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="flex flex-col items-center text-center p-5 text-brand-primary">
                    <Award className="w-12 h-12 sm:w-14 sm:h-14 mb-2 opacity-85" />
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest">
                      Lifetime Achievement
                    </span>
                  </div>
                )}
              </div>
              <div className="md:col-span-7 p-5 sm:p-6 md:p-8 flex flex-col justify-center text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                  <div>
                    <div className="text-brand-primary font-mono text-[10px] md:text-xs font-bold uppercase tracking-widest mb-1.5">
                      {awardsData.lifetimeAchievement.eyebrow}
                    </div>
                    <h3 className="text-xl md:text-2xl font-serif font-bold text-brand-dark mb-1">
                      {awardsData.lifetimeAchievement.winner}
                    </h3>
                    <div className="text-xs md:text-sm font-sans font-medium text-brand-primary/85">
                      {awardsData.lifetimeAchievement.subtitle}
                    </div>
                  </div>
                  {awardsData.lifetimeAchievement.logo && (
                    <div className="bg-white rounded-lg border border-brand-primary/15 px-3 py-1.5 shadow-2xs inline-flex items-center justify-center h-11 shrink-0 self-center md:self-start">
                      <img
                        src={awardsData.lifetimeAchievement.logo}
                        alt={awardsData.lifetimeAchievement.subtitle}
                        loading="lazy"
                        decoding="async"
                        className="max-h-7 max-w-[110px] w-auto object-contain"
                      />
                    </div>
                  )}
                </div>
                {awardsData.lifetimeAchievement.desc && (
                  <p className="text-brand-dark/70 leading-relaxed text-xs md:text-sm mt-3">
                    {awardsData.lifetimeAchievement.desc}
                  </p>
                )}
              </div>
            </div>
          </motion.div>

          {/* Jury-Choice & Nomination-Based Awards */}
          {[
            {
              heading: "Jury-Choice Awards",
              items: awardsData.juryChoiceAwards,
              mbClass: "mb-10 sm:mb-12",
            },
            {
              heading: "Nomination-Based Awards",
              items: awardsData.nominationAwards,
              mbClass: "",
            },
          ].map((group) => (
            <React.Fragment key={group.heading}>
              <div className="flex items-center justify-between border-b border-brand-primary/10 pb-2.5 mb-5">
                <h3 className="text-base sm:text-lg md:text-xl font-serif font-bold text-brand-dark">
                  {group.heading}
                </h3>
                <span className="text-brand-primary font-mono text-[10px] md:text-xs uppercase tracking-widest font-bold">
                  {group.items.length} Winners
                </span>
              </div>

              <motion.div
                {...sectionReveal}
                className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 md:gap-5 ${group.mbClass}`}
              >
                {group.items.map((award, i) => (
                  <div
                    key={i}
                    className="bg-brand-surface rounded-2xl overflow-hidden border border-brand-primary/10 group hover:border-brand-primary/50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col"
                  >
                    {award.image && (
                      <div className="aspect-[3/2] w-full overflow-hidden bg-[#183815]/5 relative">
                        <img
                          src={award.image}
                          alt={award.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    )}
                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="min-w-0">
                          <div className="text-brand-primary font-mono text-[9px] md:text-[10px] font-bold uppercase tracking-widest mb-1">
                            {award.category}
                          </div>
                          <h4 className="text-base font-serif font-bold text-brand-dark leading-snug">
                            {award.title}
                          </h4>
                        </div>
                        {award.logo && (
                          <div className="bg-white rounded-lg border border-brand-primary/15 px-2 py-1.5 shadow-2xs shrink-0 flex items-center justify-center h-10 sm:h-11 w-[88px] sm:w-[96px]">
                            <img
                              src={award.logo}
                              alt={`${award.winner} logo`}
                              loading="lazy"
                              decoding="async"
                              className="max-h-7 sm:max-h-8 max-w-full w-auto object-contain"
                            />
                          </div>
                        )}
                      </div>
                      <div>
                        <div className="text-xs font-sans font-semibold text-brand-primary/90 leading-snug">
                          {award.winner}
                        </div>
                        {award.desc && (
                          <p className="text-brand-dark/60 text-[11px] leading-relaxed mt-2">
                            {award.desc}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* 7. Sponsors & Partners */}
      <section
        id="partners"
        className="cv-auto relative w-full py-12 md:py-16 bg-[#fbfbf9] border-t border-brand-primary/10 overflow-hidden"
      >
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...sectionReveal}
            className="flex flex-col items-center text-center mb-8 sm:mb-10 md:mb-12"
          >
            <div className="flex items-center space-x-3 mb-2">
              <div className="h-px w-6 bg-brand-primary" />
              <span className="text-brand-primary tracking-[0.2em] text-[10px] md:text-xs font-bold uppercase">
                {sponsorsMeta.eyebrow}
              </span>
              <div className="h-px w-6 bg-brand-primary" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black text-brand-dark tracking-tight">
              {sponsorsMeta.heading}
            </h2>
            <p className="text-xs sm:text-sm text-brand-dark/60 mt-2 max-w-xl font-medium">
              {sponsorsMeta.subline}
            </p>
          </motion.div>

          {/* Main Category Sponsors (9 items) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6 mb-7 sm:mb-8 md:mb-10">
            {sponsorsData.mainSponsors.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <h3 className="text-[10px] sm:text-xs font-mono font-bold text-brand-dark/80 tracking-[0.12em] sm:tracking-[0.15em] uppercase mb-2 text-center">
                  {item.category}
                </h3>
                <div className="w-full h-20 sm:h-24 md:h-28 lg:h-32 bg-white rounded-xl sm:rounded-2xl border border-gray-200/90 shadow-xs hover:shadow-md hover:border-brand-primary/50 transition-all duration-300 p-2.5 sm:p-4 flex items-center justify-center group hover:-translate-y-0.5">
                  <img
                    src={item.logo}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="max-h-11 sm:max-h-14 md:max-h-16 max-w-[85%] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Gold Sponsors */}
          <div className="flex flex-col items-center mb-7 sm:mb-8 md:mb-10">
            <h3 className="text-[10px] sm:text-xs font-mono font-bold text-brand-dark/80 tracking-[0.15em] uppercase mb-2 text-center">
              GOLD SPONSORS
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6 w-full max-w-4xl mx-auto">
              {sponsorsData.goldSponsors.map((item, idx) => (
                <div
                  key={idx}
                  className={`h-20 sm:h-24 md:h-28 lg:h-32 bg-white rounded-xl sm:rounded-2xl border border-gray-200/90 shadow-xs hover:shadow-md hover:border-brand-primary/50 transition-all duration-300 p-2.5 sm:p-4 flex items-center justify-center group hover:-translate-y-0.5 ${
                    idx === 2 ? "col-span-2 sm:col-span-1 max-w-[60%] sm:max-w-none mx-auto w-full" : ""
                  }`}
                >
                  <img
                    src={item.logo}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className={`${
                      item.name === "Savannah Seeds"
                        ? "max-h-8 sm:max-h-11 md:max-h-13 max-w-[85%]"
                        : "max-h-11 sm:max-h-14 md:max-h-16 max-w-[80%]"
                    } w-auto object-contain transition-transform duration-300 group-hover:scale-105`}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Gala Dinner & Panel Sponsor */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6 max-w-2xl mx-auto mb-7 sm:mb-8 md:mb-10">
            {sponsorsData.galaAndPanelSponsors.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <h3 className="text-[10px] sm:text-xs font-mono font-bold text-brand-dark/80 tracking-[0.12em] sm:tracking-[0.15em] uppercase mb-2 text-center">
                  {item.category}
                </h3>
                <div className="w-full h-20 sm:h-24 md:h-28 lg:h-32 bg-white rounded-xl sm:rounded-2xl border border-gray-200/90 shadow-xs hover:shadow-md hover:border-brand-primary/50 transition-all duration-300 p-2.5 sm:p-4 flex items-center justify-center group hover:-translate-y-0.5">
                  <img
                    src={item.logo}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="max-h-11 sm:max-h-14 md:max-h-16 max-w-[85%] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Media Partners */}
          <div className="flex flex-col items-center mb-7 sm:mb-8 md:mb-10">
            <h3 className="text-[10px] sm:text-xs font-mono font-bold text-brand-dark/80 tracking-[0.15em] uppercase mb-2 text-center">
              MEDIA PARTNERS
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 md:gap-6 w-full">
              {sponsorsData.mediaPartners.map((item, idx) => (
                <div
                  key={idx}
                  className="h-20 sm:h-24 md:h-26 bg-white rounded-xl sm:rounded-2xl border border-gray-200/90 shadow-xs hover:shadow-md hover:border-brand-primary/50 transition-all duration-300 p-2.5 sm:p-4 flex items-center justify-center group hover:-translate-y-0.5"
                >
                  <img
                    src={item.logo}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="max-h-10 sm:max-h-12 md:max-h-14 max-w-[85%] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Industry Association Partners */}
          <div className="flex flex-col items-center mb-7 sm:mb-8 md:mb-10">
            <h3 className="text-[10px] sm:text-xs font-mono font-bold text-brand-dark/80 tracking-[0.15em] uppercase mb-2 text-center">
              INDUSTRY ASSOCIATION PARTNERS
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6 w-full mb-3 sm:mb-4 md:mb-6">
              {sponsorsData.associationPartnersTop.map((item, idx) => (
                <div
                  key={idx}
                  className={`h-20 sm:h-24 md:h-26 bg-white rounded-xl sm:rounded-2xl border border-gray-200/90 shadow-xs hover:shadow-md hover:border-brand-primary/50 transition-all duration-300 p-2.5 sm:p-4 flex items-center justify-center group hover:-translate-y-0.5 ${
                    idx === 2 ? "col-span-2 sm:col-span-1 max-w-[60%] sm:max-w-none mx-auto w-full" : ""
                  }`}
                >
                  <img
                    src={item.logo}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="max-h-10 sm:max-h-12 md:max-h-14 max-w-[85%] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6 w-full max-w-2xl mx-auto">
              {sponsorsData.associationPartnersBottom.map((item, idx) => (
                <div
                  key={idx}
                  className="h-20 sm:h-24 md:h-26 bg-white rounded-xl sm:rounded-2xl border border-gray-200/90 shadow-xs hover:shadow-md hover:border-brand-primary/50 transition-all duration-300 p-2.5 sm:p-4 flex items-center justify-center group hover:-translate-y-0.5"
                >
                  <img
                    src={item.logo}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="max-h-10 sm:max-h-12 md:max-h-14 max-w-[85%] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Strategic Partners */}
          <div className="flex flex-col items-center mb-7 sm:mb-8 md:mb-10">
            <h3 className="text-[10px] sm:text-xs font-mono font-bold text-brand-dark/80 tracking-[0.15em] uppercase mb-2 text-center">
              STRATEGIC PARTNERS
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6 w-full max-w-2xl mx-auto">
              {sponsorsData.strategicPartners.map((item, idx) => (
                <div
                  key={idx}
                  className="w-full h-20 sm:h-24 md:h-28 lg:h-32 bg-white rounded-xl sm:rounded-2xl border border-gray-200/90 shadow-xs hover:shadow-md hover:border-brand-primary/50 transition-all duration-300 p-2.5 sm:p-4 flex items-center justify-center group hover:-translate-y-0.5"
                >
                  <img
                    src={item.logo}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="max-h-11 sm:max-h-14 md:max-h-16 max-w-[85%] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Global Partner */}
          <div className="flex flex-col items-center mb-7 sm:mb-8 md:mb-10">
            <h3 className="text-[10px] sm:text-xs font-mono font-bold text-brand-dark/80 tracking-[0.15em] uppercase mb-2 text-center">
              GLOBAL PARTNER
            </h3>
            <div className="w-full max-w-xs sm:max-w-sm mx-auto">
              <div className="w-full h-20 sm:h-24 md:h-28 lg:h-32 bg-white rounded-xl sm:rounded-2xl border border-gray-200/90 shadow-xs hover:shadow-md hover:border-brand-primary/50 transition-all duration-300 p-3 sm:p-4 flex items-center justify-center group hover:-translate-y-0.5">
                <img
                  src={sponsorsData.globalPartners[0].logo}
                  alt={sponsorsData.globalPartners[0].alt}
                  loading="lazy"
                  decoding="async"
                  className="max-h-11 sm:max-h-14 md:max-h-16 max-w-[90%] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Agri EdTech & Podcast Partner */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6 max-w-2xl mx-auto">
            {sponsorsData.specialPartners.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <h3 className="text-[10px] sm:text-xs font-mono font-bold text-brand-dark/80 tracking-[0.12em] sm:tracking-[0.15em] uppercase mb-2 text-center">
                  {item.category}
                </h3>
                <div className="w-full h-20 sm:h-24 md:h-28 lg:h-30 bg-white rounded-xl sm:rounded-2xl border border-gray-200/90 shadow-xs hover:shadow-md hover:border-brand-primary/50 transition-all duration-300 p-2.5 sm:p-4 flex items-center justify-center group hover:-translate-y-0.5">
                  <img
                    src={item.logo}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="max-h-11 sm:max-h-14 md:max-h-16 max-w-[85%] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Glimpses (Photo Gallery) */}
      <section
        id="glimpses"
        className="cv-auto py-12 sm:py-16 md:py-20 bg-brand-surface text-brand-dark border-t border-brand-primary/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            {...sectionReveal}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 sm:mb-9"
          >
            <div className="text-center md:text-left">
              <div className="text-brand-primary font-mono text-xs font-bold uppercase tracking-widest mb-1.5">
                {glimpseMeta.eyebrow}
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#183815] mb-1.5">
                {glimpseMeta.heading}
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-brand-dark/70 max-w-2xl">
                {glimpseMeta.subline}
              </p>
            </div>

            <div className="flex items-center justify-center md:justify-end gap-2.5 shrink-0">
              <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-white/90 border border-brand-primary/15 text-[#2d5a27] font-mono text-[11px] font-bold uppercase tracking-wider shadow-2xs">
                {glimpseImages.length} Photos
              </span>
              <button
                type="button"
                onClick={() => setIsGalleryOpen(true)}
                className="bg-[#183815] hover:bg-brand-primary text-white rounded-full px-4 py-2 text-xs font-semibold inline-flex items-center gap-2 transition-colors shadow-sm cursor-pointer"
              >
                <Images className="w-3.5 h-3.5" />
                <span>View Full Gallery</span>
              </button>
            </div>
          </motion.div>

          {/* Featured Bento Mosaic (First 5 Photos) */}
          <motion.div
            {...sectionReveal}
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-3 sm:mb-4"
          >
            {glimpseImages.slice(0, 5).map((item, index) => (
              <div
                key={index}
                onClick={() => setSelectedImageIndex(index)}
                className={`cv-tile ${
                  index === 0
                    ? "col-span-2 lg:row-span-2 aspect-[16/10] lg:aspect-auto lg:h-full min-h-[220px] sm:min-h-[280px]"
                    : "aspect-[4/3]"
                } rounded-2xl overflow-hidden cursor-pointer relative group shadow-sm border border-brand-primary/10 hover:border-brand-primary/40 transition-colors duration-200`}
              >
                <img
                  src={item.thumb}
                  alt={`Summit glimpse ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-cover ${
                    item.portrait ? "object-top" : "object-center"
                  } transition-transform duration-300 group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none" />
                <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#183815] flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </motion.div>

          {/* Secondary Centered Grid */}
          {glimpseImages.length > 5 && (
            <motion.div
              {...sectionReveal}
              className="flex flex-wrap justify-center gap-3 sm:gap-4"
            >
              {glimpseImages.slice(5, visibleGlimpses).map((item, idx) => (
                <div
                  key={idx + 5}
                  onClick={() => setSelectedImageIndex(5 + idx)}
                  className="cv-tile w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.667rem)] lg:w-[calc(25%-0.75rem)] aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer relative group shadow-sm border border-brand-primary/10 hover:border-brand-primary/40 transition-colors duration-200"
                >
                  <img
                    src={item.thumb}
                    alt={`Summit glimpse ${5 + idx + 1}`}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover ${
                      item.portrait ? "object-top" : "object-center"
                    } transition-transform duration-300 group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none" />
                  <div className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 text-[#183815] flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                    <Maximize2 className="w-3 h-3" />
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {/* Bottom Gallery Actions */}
          <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3">
            {visibleGlimpses < glimpseImages.length && (
              <button
                type="button"
                onClick={() =>
                  setVisibleGlimpses((v) => Math.min(v + 16, glimpseImages.length))
                }
                className="bg-white hover:bg-[#183815] text-[#183815] hover:text-white border border-brand-primary/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/50 rounded-full px-6 py-2.5 text-xs sm:text-sm font-semibold shadow-sm transition-colors duration-200 cursor-pointer inline-flex items-center gap-2"
              >
                <span>
                  Load More Photos (+
                  {Math.min(16, glimpseImages.length - visibleGlimpses)} of{" "}
                  {glimpseImages.length - visibleGlimpses} left)
                </span>
                <ChevronDown className="w-4 h-4" />
              </button>
            )}
            {visibleGlimpses > 13 && (
              <button
                type="button"
                onClick={() => setVisibleGlimpses(13)}
                className="bg-white hover:bg-[#183815] text-[#183815] hover:text-white border border-brand-primary/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/50 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold shadow-sm transition-colors duration-200 cursor-pointer inline-flex items-center gap-2"
              >
                <span>Show Less</span>
                <ChevronDown className="w-4 h-4 rotate-180" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsGalleryOpen(true)}
              className="bg-[#183815] hover:bg-brand-primary text-white rounded-full px-6 py-2.5 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-200 shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/50"
            >
              <Images className="w-4 h-4" />
              <span>View Full Gallery</span>
            </button>
          </div>
        </div>
      </section>

      {/* Gallery Grid Modal */}
      <AnimatePresence>
        {isGalleryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-[100] flex flex-col bg-[#0d190c] text-white"
          >
            <div className="flex items-center justify-between gap-4 px-4 sm:px-8 py-4 border-b border-white/10 bg-[#0d190c] sticky top-0 z-20">
              <div>
                <div className="text-[#a3d95b] font-mono text-[10px] font-bold uppercase tracking-[0.2em] mb-1">
                  BRAND R.COMM 2026 • PHOTO ARCHIVE
                </div>
                <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-white leading-tight">
                  Season 4 Event Gallery
                </h3>
                <p className="text-[11px] sm:text-xs text-white/65 font-medium mt-0.5">
                  {glimpseImages.length} Photos • Click any photo to view fullscreen
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <div className="bg-white/10 border border-white/15 rounded-full p-1 hidden sm:inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setGalleryDensity("grid")}
                    aria-label="4-column grid view"
                    className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                      galleryDensity === "grid"
                        ? "bg-brand-primary text-white"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setGalleryDensity("large")}
                    aria-label="2-column large view"
                    className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                      galleryDensity === "large"
                        ? "bg-brand-primary text-white"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    <Columns2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setIsGalleryOpen(false)}
                  aria-label="Close Gallery"
                  className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-medium transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  <span className="hidden sm:inline">Close</span>
                </button>
              </div>
            </div>

            <div
              ref={galleryScrollRef}
              className="gallery-scroll flex-1 overflow-y-auto px-4 sm:px-8 py-6 sm:py-8"
            >
              <div
                className={`max-w-7xl mx-auto grid ${
                  galleryDensity === "large"
                    ? "grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6"
                    : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5"
                }`}
              >
                {glimpseImages.slice(0, modalVisibleCount).map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className="cv-tile group relative aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer bg-white/5 border border-white/10 hover:border-[#a3d95b]/70 transition-colors duration-200"
                  >
                    <img
                      src={item.thumb}
                      alt={`Gallery photo ${idx + 1}`}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full object-cover ${
                        item.portrait ? "object-top" : "object-center"
                      } group-hover:scale-105 transition-transform duration-300`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none" />
                    <span className="absolute bottom-2.5 left-2.5 font-mono text-[10px] bg-black/75 text-white/90 px-2 py-0.5 rounded-full pointer-events-none">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 text-[#183815] flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </div>
                  </div>
                ))}
              </div>

              <div
                ref={gallerySentinelRef}
                className="mt-6 flex flex-col items-center justify-center gap-2 py-4"
              >
                {modalVisibleCount < glimpseImages.length ? (
                  <>
                    <span className="text-xs font-mono text-white/60">
                      Showing {modalVisibleCount} of {glimpseImages.length} photos
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setModalVisibleCount((c) =>
                          Math.min(c + 24, glimpseImages.length)
                        )
                      }
                      className="px-5 py-2 rounded-full bg-white/10 hover:bg-brand-primary border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                      Load More Photos
                    </button>
                  </>
                ) : (
                  <span className="text-xs font-mono text-white/50">
                    All {glimpseImages.length} photos loaded
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Lightbox Modal (Keyboard + Mobile Touch Swipe) */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-[120] bg-black/95 flex items-center justify-center p-4 touch-pan-y"
          >
            <button
              onClick={() => setSelectedImageIndex(null)}
              aria-label="Close Lightbox"
              className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer z-20"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <button
              onClick={() =>
                setSelectedImageIndex((prev) =>
                  prev === 0 ? glimpseImages.length - 1 : prev - 1
                )
              }
              aria-label="Previous Image"
              className="absolute left-2 sm:left-6 p-2.5 sm:p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer z-20"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <div className="max-w-5xl max-h-[85vh] flex flex-col items-center">
              <img
                src={glimpseImages[selectedImageIndex].full}
                alt={`Gallery item ${selectedImageIndex + 1}`}
                decoding="async"
                className="max-h-[78vh] max-w-full object-contain rounded-lg shadow-2xl select-none"
              />
              <div className="text-white/70 font-mono text-xs mt-3 tracking-widest">
                {selectedImageIndex + 1} / {glimpseImages.length}
              </div>
            </div>

            <button
              onClick={() =>
                setSelectedImageIndex((prev) =>
                  prev === glimpseImages.length - 1 ? 0 : prev + 1
                )
              }
              aria-label="Next Image"
              className="absolute right-2 sm:right-6 p-2.5 sm:p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer z-20"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 9. Looking Ahead & 10. Footer */}
      <footer className="bg-brand-surface text-brand-dark pt-10 pb-8 border-t border-brand-primary/15 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center">
          <div className="flex flex-col items-center justify-center text-center gap-5 pb-8 border-b border-brand-primary/10 w-full">
            <div className="flex flex-col items-center text-center">
              <div className="text-brand-primary font-mono text-[10px] font-bold uppercase tracking-widest mb-2 flex items-center justify-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                LOOKING AHEAD
              </div>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-dark max-w-xl leading-snug text-center mx-auto">
                See you at the fifth edition of{" "}
                <span className="text-brand-primary italic font-normal">
                  BRAND R.Comm.
                </span>
              </h2>
            </div>

            <div className="shrink-0">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-brand-primary hover:bg-brand-primary-hover text-white font-sans font-bold text-xs rounded-full shadow-sm hover:shadow transition-all duration-300 hover:scale-105 group"
              >
                <span>Partner With Us</span>
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-b border-brand-primary/10 w-full text-center">
            <div className="space-y-2 flex flex-col items-center text-center">
              <div className="text-brand-primary font-mono text-[9px] font-bold uppercase tracking-widest">
                Organizer
              </div>
              <h3 className="font-serif font-bold text-base text-brand-dark">
                Snail Integral
              </h3>
              <p className="leading-relaxed text-brand-dark/70 text-xs font-sans text-center">
                Unit 1107 &amp; 1108, 11th Floor, Iconic Tower, Corenthum Complex
                <br />
                A-41, Sector 62, Near Noida Electronic City Metro Station
                <br />
                Noida - 201301 (UP) India
              </p>
            </div>

            <div className="space-y-2 flex flex-col items-center text-center">
              <div className="text-brand-primary font-mono text-[9px] font-bold uppercase tracking-widest">
                Contact &amp; Inquiries
              </div>
              <div className="space-y-1.5 text-xs font-sans text-brand-dark/80 font-medium flex flex-col items-center">
                <p>
                  <a
                    href="tel:+919354342588"
                    className="hover:text-brand-primary transition-colors inline-flex items-center justify-center gap-1.5"
                  >
                    <Phone size={13} className="text-brand-primary" />
                    <span>+91 93543 42588</span>
                  </a>
                </p>
                <p>
                  <a
                    href="tel:+918750807676"
                    className="hover:text-brand-primary transition-colors inline-flex items-center justify-center gap-1.5"
                  >
                    <Phone size={13} className="text-brand-primary" />
                    <span>+91 87508 07676</span>
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:info@snailintegral.com"
                    className="hover:text-brand-primary transition-colors inline-flex items-center justify-center gap-1.5"
                  >
                    <Mail size={13} className="text-brand-primary" />
                    <span>info@snailintegral.com</span>
                  </a>
                </p>
              </div>
            </div>

            <div className="space-y-2 flex flex-col items-center text-center">
              <div className="text-brand-primary font-mono text-[9px] font-bold uppercase tracking-widest">
                Official Website
              </div>
              <p className="text-xs text-brand-dark/70 text-center max-w-xs mx-auto">
                Explore our initiatives, recap videos, and summit updates.
              </p>
              <div className="flex flex-col items-center gap-1.5">
                <a
                  href="https://www.snailintegral.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-brand-primary hover:text-brand-primary-hover transition-colors border-b border-brand-primary/30 pb-0.5"
                >
                  <Globe size={13} />
                  <span>www.snailintegral.com</span>
                  <ArrowRight size={13} />
                </a>
                <a
                  href="https://www.bioagrinext.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-brand-primary hover:text-brand-primary-hover transition-colors border-b border-brand-primary/30 pb-0.5"
                >
                  <Globe size={13} />
                  <span>www.bioagrinext.com</span>
                  <ArrowRight size={13} />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col items-center justify-center gap-2 text-center text-[9px] md:text-[10px] font-mono tracking-wider text-brand-dark/50 uppercase w-full">
            <div>© 2026 SNAIL INTEGRAL PVT. LTD. — ALL RIGHTS RESERVED</div>
            <div>
              BRAND R.COMM AGRICULTURE &amp; RURAL COMMUNICATION SUMMIT &amp; AWARDS
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Scroll-to-Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to Top"
            className="fixed bottom-5 right-5 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white shadow-lg shadow-brand-primary/30 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </main>
    </MotionConfig>
  );
}
