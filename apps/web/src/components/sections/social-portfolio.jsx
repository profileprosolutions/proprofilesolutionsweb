"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Instagram, ExternalLink } from "lucide-react";
import { socialMediaPortfolio } from "../../data/agency-data";

const filterCategories = [
  "All",
  "Restaurant",
  "Fashion",
  "Automotive",
  "Education",
  "Ecommerce",
  "Agency",
];

const SocialPortfolio = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [hoveredId, setHoveredId] = useState(null);

  const filtered =
    activeFilter === "All"
      ? socialMediaPortfolio
      : socialMediaPortfolio.filter((item) => item.category === activeFilter);

  return (
    <section
      id="social-portfolio"
      className="py-28 bg-black relative overflow-hidden"
    >
      {/* bg glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#8CC63F]/4 blur-[200px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#8CC63F] font-bold tracking-[0.25em] uppercase text-xs mb-4"
            >
              Social Media Portfolio
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-black leading-[1.05]"
            >
              Content That
              <br />
              <span
                className="text-transparent bg-clip-text"
                style={{
                  backgroundImage: "linear-gradient(90deg, #8CC63F, #FF1F8F)",
                }}
              >
                Stops The Scroll
              </span>
            </motion.h2>
          </div>

          <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
            <Instagram size={18} className="text-[#FF1F8F]" />
            <span>Instagram-Ready Content</span>
          </div>
        </div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {filterCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className="px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300"
              style={{
                backgroundColor:
                  activeFilter === cat ? "#8CC63F" : "rgba(255,255,255,0.04)",
                color: activeFilter === cat ? "#000" : "#6b7280",
                border:
                  activeFilter === cat
                    ? "1px solid #8CC63F"
                    : "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Masonry Grid */}
        {/* REMOVE SECTION SAFELY FROM HERE if you want to hide social portfolio */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="columns-2 md:columns-3 lg:columns-4 gap-3 md:gap-4"
          >
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                className="break-inside-avoid mb-3 md:mb-4 relative rounded-2xl overflow-hidden group cursor-pointer border border-white/5 hover:border-white/15 transition-all duration-500"
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* REPLACE SOCIAL MEDIA IMAGE HERE — update image URLs in agency-data.js socialMediaPortfolio */}
                <div className={item.tall ? "aspect-[4/5]" : "aspect-square"}>
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {/* Hover overlay */}
                <AnimatePresence>
                  {hoveredId === item.id && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex flex-col items-center justify-center gap-2"
                    >
                      <div className="w-10 h-10 bg-[#8CC63F] rounded-full flex items-center justify-center">
                        <ExternalLink size={16} className="text-black" />
                      </div>
                      <span className="text-white font-black text-xs uppercase tracking-widest px-3 text-center">
                        {item.category}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
        {/* REMOVE SECTION SAFELY TO HERE */}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-500 text-sm mb-6 font-medium">
            Want content like this for your brand?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-[#8CC63F] text-black px-8 py-4 rounded-full font-black text-sm hover:scale-105 active:scale-95 transition-transform"
          >
            Get a Proposal <ExternalLink size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default SocialPortfolio;
