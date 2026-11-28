"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Play,
  ChevronLeft,
  ChevronRight,
  Pause,
} from "lucide-react";

// ============================================================
// HERO MEDIA SLIDES
// REPLACE HERO VIDEO/IMAGE HERE — update src, type, and label
// ============================================================
const slides = [
  {
    id: 1,
    type: "image",
    label: "Social Media Campaigns",
    // REPLACE HERO IMAGE HERE — showreel thumbnail or campaign image
    src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 2,
    type: "image",
    label: "Website Projects",
    // REPLACE HERO IMAGE HERE — website showcase image
    src: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 3,
    type: "image",
    label: "Video Production",
    // REPLACE HERO IMAGE HERE — video production BTS or cinematic frame
    src: "https://images.unsplash.com/photo-1574717024453-354056aafa98?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 4,
    type: "image",
    label: "Photography & Drones",
    // REPLACE HERO IMAGE HERE — professional photography or drone shot
    src: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=2070&auto=format&fit=crop",
  },
];

const services = [
  "Social Media Marketing",
  "Branding & Design",
  "Website Development",
  "Video Production",
  "Photography",
  "E-commerce",
  "AI Solutions",
];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [serviceIndex, setServiceIndex] = useState(0);

  // Auto-advance slides
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [paused]);

  // Cycling service text
  useEffect(() => {
    const timer = setInterval(() => {
      setServiceIndex((prev) => (prev + 1) % services.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-[#0D0D0D]">
      {/* Background Glows */}
      <div className="absolute top-[-15%] left-[-10%] w-[55%] h-[55%] bg-[#8CC63F]/15 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-15%] right-[-10%] w-[55%] h-[55%] bg-[#FF1F8F]/15 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] bg-[#8CC63F]/5 blur-[200px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">
          {/* Left — Copy */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8CC63F]/10 border border-[#8CC63F]/20 text-[#8CC63F] text-xs font-bold mb-8 uppercase tracking-widest"
            >
              <span className="w-2 h-2 rounded-full bg-[#8CC63F] animate-pulse" />
              Premium Digital Agency
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.3,
                duration: 0.9,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-5xl md:text-6xl xl:text-7xl font-black leading-[1.05] mb-4"
            >
              We Build Brands
              <br />
              <span
                className="text-transparent bg-clip-text"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #8CC63F 0%, #FF1F8F 100%)",
                }}
              >
                That People
              </span>
              <br />
              Remember.
            </motion.h1>

            {/* Animated service label */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-3 mb-10"
            >
              <span className="text-gray-500 text-base md:text-lg font-medium">
                We do →
              </span>
              <div className="overflow-hidden h-8">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={serviceIndex}
                    initial={{ y: 32, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -32, opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="block text-[#8CC63F] text-base md:text-lg font-black"
                  >
                    {services[serviceIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Service Pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-2 mb-10"
            >
              {[
                "Social Media",
                "Branding",
                "Web Dev",
                "Video",
                "Photography",
                "AI",
              ].map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 rounded-full text-xs font-bold bg-white/5 border border-white/10 text-gray-400"
                >
                  {s}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#portfolio"
                className="group relative bg-[#8CC63F] text-black px-8 py-4 rounded-full font-black flex items-center gap-2 hover:scale-105 active:scale-95 transition-transform duration-200 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  View Portfolio
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </span>
              </a>
              <a
                href="#contact"
                className="group bg-white/5 border border-white/15 hover:border-[#FF1F8F]/50 hover:bg-[#FF1F8F]/10 px-8 py-4 rounded-full font-black flex items-center gap-2 transition-all duration-300"
              >
                Book Discovery Call
              </a>
            </motion.div>

            {/* Trust bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex items-center gap-6 mt-12 pt-8 border-t border-white/5"
            >
              <div className="text-center">
                <div className="text-2xl font-black text-[#8CC63F]">500+</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                  Designs
                </div>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div className="text-center">
                <div className="text-2xl font-black text-[#FF1F8F]">20M+</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                  Reach
                </div>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div className="text-center">
                <div className="text-2xl font-black">95%</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                  Retention
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — Slider */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Main Card */}
            <div
              className="relative rounded-[32px] overflow-hidden group cursor-pointer shadow-2xl border border-white/10"
              style={{
                boxShadow:
                  "0 0 80px rgba(140, 198, 63, 0.15), 0 0 30px rgba(0,0,0,0.8)",
              }}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <div className="aspect-[4/3]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current}
                    src={slides[current].src}
                    alt={slides[current].label}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
              </div>

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

              {/* Bottom info bar */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[#8CC63F] font-bold text-xs uppercase tracking-widest mb-1">
                      {slides[current].label}
                    </p>
                    <p className="text-white font-black text-lg">
                      ProprofileSolutions 2026
                    </p>
                  </div>
                  {/* Play toggle */}
                  <button
                    onClick={() => setPaused((p) => !p)}
                    className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 hover:bg-[#8CC63F] hover:border-[#8CC63F] transition-all"
                  >
                    {paused ? (
                      <Play size={18} fill="white" />
                    ) : (
                      <Pause size={18} />
                    )}
                  </button>
                </div>

                {/* Progress dots */}
                <div className="flex gap-2 mt-4">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrent(i)}
                      className={`h-1 rounded-full transition-all duration-500 ${
                        i === current
                          ? "w-8 bg-[#8CC63F]"
                          : "w-4 bg-white/20 hover:bg-white/40"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Nav arrows */}
              <button
                onClick={prev}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/10 hover:bg-white/20 transition-all opacity-0 group-hover:opacity-100"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={next}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/10 hover:bg-white/20 transition-all opacity-0 group-hover:opacity-100"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Floating card — reach */}
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-4 md:-right-8 bg-[#FF1F8F] p-4 rounded-2xl shadow-2xl z-20 hidden md:block"
            >
              <div className="font-black text-2xl leading-none">20M+</div>
              <div className="text-[10px] uppercase font-bold opacity-80 mt-1">
                Reach Generated
              </div>
            </motion.div>

            {/* Floating card — clients */}
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute -bottom-4 -left-4 md:-left-8 bg-[#0D0D0D] border border-[#8CC63F]/30 p-4 rounded-2xl shadow-2xl z-20 hidden md:block"
              style={{
                boxShadow: "0 0 30px rgba(140, 198, 63, 0.2)",
              }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#8CC63F]/20 flex items-center justify-center">
                  <span className="text-[#8CC63F] text-lg font-black">✓</span>
                </div>
                <div>
                  <div className="font-black text-sm">30+ Projects</div>
                  <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                    Delivered
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500"
      >
        <span className="text-[10px] uppercase tracking-widest font-bold">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-10 bg-gradient-to-b from-[#8CC63F] to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
