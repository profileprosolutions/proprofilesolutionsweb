"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, X, Clock } from "lucide-react";
import { videoShowcase, videoCategories } from "../../data/agency-data";

const VideoModal = ({ video, onClose }) => {
  if (!video) return null;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-4xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-gray-400 hover:text-white flex items-center gap-2 text-sm font-bold"
        >
          <X size={20} />
          Close
        </button>

        <div className="aspect-video rounded-2xl overflow-hidden bg-[#111] border border-white/10">
          {/* REPLACE VIDEO HERE — swap with actual <video> or <iframe> element */}
          {video.videoUrl ? (
            <video
              src={video.videoUrl}
              controls
              autoPlay
              className="w-full h-full"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-4">
              <img
                src={video.thumbnail}
                alt={video.title}
                className="absolute inset-0 w-full h-full object-cover opacity-30"
              />
              <div className="relative z-10 text-center">
                <div className="w-20 h-20 bg-[#8CC63F]/20 border border-[#8CC63F]/40 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Play size={32} className="text-[#8CC63F]" />
                </div>
                <p className="text-gray-300 font-bold text-lg">{video.title}</p>
                {/* REPLACE VIDEO HERE — add videoUrl to this item in agency-data.js */}
                <p className="text-gray-500 text-sm mt-2">
                  Video URL not yet configured — update videoUrl in
                  agency-data.js
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between px-2">
          <div>
            <h3 className="font-black text-lg">{video.title}</h3>
            <p className="text-[#8CC63F] text-xs font-bold uppercase tracking-widest mt-1">
              {video.category}
            </p>
          </div>
          <div className="flex items-center gap-1 text-gray-500 text-sm font-medium">
            <Clock size={14} />
            {video.duration}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const VideoCard = ({ video, onClick }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative shrink-0 w-64 md:w-72 rounded-2xl overflow-hidden cursor-pointer group border border-white/5 hover:border-[#8CC63F]/30 transition-all duration-500"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onClick(video)}
    >
      {/* REPLACE VIDEO THUMBNAIL HERE — update thumbnail in agency-data.js */}
      <div className="aspect-video">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Play button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ scale: hovered ? 1.2 : 1, opacity: hovered ? 1 : 0.7 }}
          transition={{ duration: 0.3 }}
          className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-2xl"
        >
          <Play size={20} fill="#000" className="text-black ml-1" />
        </motion.div>
      </div>

      {/* Duration badge */}
      <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold text-gray-300">
        {video.duration}
      </div>

      {/* Bottom info */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <p className="font-black text-sm leading-tight">{video.title}</p>
        <p className="text-[#8CC63F] text-[10px] font-bold uppercase tracking-widest mt-1">
          {video.category}
        </p>
      </div>
    </div>
  );
};

const VideoShowcase = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeVideo, setActiveVideo] = useState(null);

  const filtered =
    activeCategory === "All"
      ? videoShowcase
      : videoShowcase.filter((v) => v.category === activeCategory);

  return (
    <section id="video" className="py-28 relative overflow-hidden bg-[#050505]">
      {/* bg glows */}
      <div className="absolute top-0 left-0 w-[50%] h-[50%] bg-[#FF1F8F]/5 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[40%] h-[50%] bg-[#8CC63F]/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#FF1F8F] font-bold tracking-[0.25em] uppercase text-xs mb-4"
            >
              Video Production
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-black leading-[1.05]"
            >
              Cinematic Content
              <br />
              That Converts
            </motion.h2>
          </div>
        </div>

        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-2 mb-8"
        >
          {videoCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300"
              style={{
                backgroundColor:
                  activeCategory === cat ? "#FF1F8F" : "rgba(255,255,255,0.04)",
                color: activeCategory === cat ? "#fff" : "#6b7280",
                border:
                  activeCategory === cat
                    ? "1px solid #FF1F8F"
                    : "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Netflix-style horizontal scroll */}
        {/* REMOVE SECTION SAFELY FROM HERE if you want to hide video showcase */}
        <div className="relative overflow-x-auto scrollbar-hide -mx-6 px-6">
          <div className="flex gap-4 pb-4" style={{ width: "max-content" }}>
            <AnimatePresence mode="wait">
              {filtered.map((video, i) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <VideoCard video={video} onClick={setActiveVideo} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
        {/* REMOVE SECTION SAFELY TO HERE */}

        <p className="text-gray-600 text-xs mt-4 font-medium">
          → Scroll horizontally to see more
        </p>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <VideoModal
            video={activeVideo}
            onClose={() => setActiveVideo(null)}
          />
        )}
      </AnimatePresence>

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default VideoShowcase;
