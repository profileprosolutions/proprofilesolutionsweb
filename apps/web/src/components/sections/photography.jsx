"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Camera, X, ChevronLeft, ChevronRight } from "lucide-react";
import { photographyShowcase, photoCategories } from "../../data/agency-data";

const Lightbox = ({ images, currentIndex, onClose, onPrev, onNext }) => {
  const image = images[currentIndex];
  if (!image) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
        className="relative max-w-5xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-gray-400 hover:text-white flex items-center gap-2 text-sm font-bold"
        >
          <X size={18} /> Close
        </button>

        {/* REPLACE PHOTO HERE — update image URLs in agency-data.js photographyShowcase */}
        <div className="rounded-2xl overflow-hidden max-h-[75vh]">
          <img
            src={image.image}
            alt={image.title}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="mt-4 flex items-center justify-between px-2">
          <div>
            <h3 className="font-black">{image.title}</h3>
            <p className="text-[#8CC63F] text-xs font-bold uppercase tracking-widest mt-1">
              {image.category}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={onPrev}
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={onNext}
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Photography = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered =
    activeCategory === "All"
      ? photographyShowcase
      : photographyShowcase.filter((p) => p.category === activeCategory);

  const openLightbox = (i) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);
  const prevPhoto = () =>
    setLightboxIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
  const nextPhoto = () =>
    setLightboxIndex((prev) => (prev + 1) % filtered.length);

  return (
    <section
      id="photography"
      className="py-28 bg-black relative overflow-hidden"
    >
      {/* bg glow */}
      <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-[#8CC63F]/5 blur-[180px] rounded-full pointer-events-none" />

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
              Photography Showcase
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-black leading-[1.05]"
            >
              Every Frame
              <br />
              Tells a Story
            </motion.h2>
          </div>
          <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
            <Camera size={18} className="text-[#8CC63F]" />
            <span>Professional Equipment</span>
          </div>
        </div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {photoCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300"
              style={{
                backgroundColor:
                  activeCategory === cat ? "#8CC63F" : "rgba(255,255,255,0.04)",
                color: activeCategory === cat ? "#000" : "#6b7280",
                border:
                  activeCategory === cat
                    ? "1px solid #8CC63F"
                    : "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid Gallery */}
        {/* REMOVE SECTION SAFELY FROM HERE if you want to hide photography */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
          >
            {filtered.map((photo, i) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`relative group cursor-pointer rounded-2xl overflow-hidden border border-white/5 hover:border-white/20 transition-all duration-500 ${
                  photo.size === "large" ? "md:col-span-2 md:row-span-2" : ""
                }`}
                onClick={() => openLightbox(i)}
              >
                {/* REPLACE PHOTO HERE — update photographyShowcase in agency-data.js */}
                <div
                  className={
                    photo.size === "large" ? "aspect-square" : "aspect-[4/3]"
                  }
                >
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-4">
                  <p className="font-black text-sm leading-tight">
                    {photo.title}
                  </p>
                  <p className="text-[#8CC63F] text-[10px] font-bold uppercase tracking-widest mt-1">
                    {photo.category}
                  </p>
                </div>

                {/* Camera icon */}
                <div className="absolute top-3 right-3 w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/20">
                  <Camera size={14} />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
        {/* REMOVE SECTION SAFELY TO HERE */}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            images={filtered}
            currentIndex={lightboxIndex}
            onClose={closeLightbox}
            onPrev={prevPhoto}
            onNext={nextPhoto}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Photography;
