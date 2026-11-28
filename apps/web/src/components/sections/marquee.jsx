"use client";
import React from "react";

// ============================================================
// TRUSTED BY MARQUEE
// REPLACE CLIENT LOGO HERE — replace the name text with <img> tags
// when you have logo files ready
// ============================================================
const clients = [
  "Ozlume",
  "Pentium Institute",
  "LS Constructors",
  "Beauty Baazzar",
  "Aurex UAE",
  "Zenico Pro",
  "Team Elevens Cup",
];

const allClients = [...clients, ...clients, ...clients];

const ClientItem = ({ name }) => (
  <div className="flex items-center gap-4 group px-8 shrink-0">
    {/* REPLACE CLIENT LOGO HERE — swap this div for an <img> tag with your actual logo */}
    <div className="flex items-center gap-3 opacity-30 hover:opacity-100 transition-opacity duration-500 cursor-default">
      <div className="w-2 h-2 rounded-full bg-[#8CC63F] opacity-0 group-hover:opacity-100 transition-opacity" />
      <span className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-white group-hover:text-[#8CC63F] transition-colors duration-300">
        {name}
      </span>
    </div>
    <span className="text-white/10 text-3xl font-black">✦</span>
  </div>
);

const TrustedBy = () => {
  return (
    <section className="py-20 border-y border-white/[0.05] bg-white/[0.01] overflow-hidden relative">
      <div className="container mx-auto px-6 mb-10 text-center">
        <p className="text-gray-600 uppercase tracking-[0.3em] text-xs font-bold">
          Trusted by industry leaders
        </p>
      </div>

      <div className="relative overflow-hidden">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0D0D0D] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0D0D0D] to-transparent z-10 pointer-events-none" />

        {/* Scrolling row */}
        <div
          className="flex"
          style={{
            animation: "marqueeScroll 30s linear infinite",
            width: "max-content",
          }}
        >
          {allClients.map((client, i) => (
            <ClientItem key={i} name={client} />
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes marqueeScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        .marquee-row:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default TrustedBy;
