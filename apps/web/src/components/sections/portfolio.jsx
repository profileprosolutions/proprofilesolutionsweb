"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Eye, ArrowRight } from "lucide-react";
import { portfolioWeb } from "../../data/agency-data";

const WebCard = ({ project, index }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.08,
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      }}
      viewport={{ once: true }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative rounded-3xl overflow-hidden cursor-pointer border border-white/5 hover:border-white/15 transition-all duration-500"
    >
      {/* REPLACE WEBSITE SCREENSHOT HERE — update the image src in portfolioWeb data */}
      <div className="aspect-[4/3] bg-[#111] overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover object-top transition-transform duration-[1200ms] group-hover:scale-105"
        />
      </div>

      {/* Hover overlay */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-[2px] flex flex-col items-center justify-center gap-4"
          >
            <p className="text-gray-300 text-sm font-medium px-8 text-center">
              {project.desc}
            </p>
            <div className="flex gap-3">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#8CC63F] text-black px-5 py-2.5 rounded-full font-black text-xs hover:scale-105 transition-transform"
              >
                <ExternalLink size={14} />
                Visit Site
              </a>
              <button className="flex items-center gap-2 bg-white/10 border border-white/20 px-5 py-2.5 rounded-full font-black text-xs hover:bg-white/20 transition-all">
                <Eye size={14} />
                Case Study
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom label */}
      <div className="p-5 bg-[#0a0a0a] border-t border-white/5">
        <div className="flex items-center justify-between">
          <div>
            <h5 className="text-base font-black uppercase tracking-tight">
              {project.name}
            </h5>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-0.5">
              {project.category}
            </p>
          </div>
          <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-[#8CC63F] group-hover:border-[#8CC63F] transition-all duration-300">
            <ArrowRight
              size={14}
              className="group-hover:text-black transition-colors duration-300"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Portfolio = () => {
  const featured = portfolioWeb[0];
  const rest = portfolioWeb.slice(1);

  return (
    <section id="portfolio" className="py-28 relative overflow-hidden">
      {/* bg glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FF1F8F]/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#FF1F8F] font-bold tracking-[0.25em] uppercase text-xs mb-4"
            >
              Featured Projects
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-black leading-[1.05]"
            >
              Websites We
              <br />
              Built & Launched
            </motion.h2>
          </div>
          <motion.a
            href="#contact"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 text-sm font-black text-[#8CC63F] hover:gap-3 transition-all"
          >
            Start your project <ArrowRight size={16} />
          </motion.a>
        </div>

        {/* FEATURED — Ozlume */}
        {/* REPLACE WEBSITE SCREENSHOT HERE — update portfolioWeb[0].image in agency-data.js */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="relative rounded-[40px] overflow-hidden group mb-8 border border-white/5 hover:border-[#8CC63F]/20 transition-all duration-700"
          style={{
            boxShadow: "0 40px 120px rgba(0,0,0,0.8)",
          }}
        >
          <div className="aspect-[21/9] md:aspect-[21/8] bg-gray-900 overflow-hidden">
            <img
              src={featured.image}
              alt={featured.name}
              className="w-full h-full object-cover object-top opacity-60 group-hover:scale-[1.03] transition-transform duration-[1500ms]"
            />
          </div>

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />

          {/* Content */}
          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-12 h-px bg-[#8CC63F]" />
                <span className="text-[#8CC63F] font-bold text-xs uppercase tracking-[0.2em]">
                  Flagship Project
                </span>
              </div>
              <h3 className="text-5xl md:text-8xl font-black italic mb-4 leading-none">
                OZLUME
              </h3>
              <p className="text-gray-300 text-lg mb-8 max-w-lg leading-relaxed hidden md:block">
                {featured.desc}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={featured.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-white text-black px-7 py-3.5 rounded-full font-black text-sm hover:bg-[#8CC63F] transition-colors"
                >
                  Visit Website <ExternalLink size={16} />
                </a>
                <button className="flex items-center gap-2 bg-white/10 border border-white/20 px-7 py-3.5 rounded-full font-black text-sm hover:bg-white/20 transition-all">
                  Case Study <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Category badge */}
          <div className="absolute top-8 right-8 bg-[#8CC63F] text-black px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
            {featured.category}
          </div>
        </motion.div>

        {/* Grid — rest of projects */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.map((project, i) => (
            <WebCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
