"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import { stats } from "../../data/agency-data";

const useCounter = (target, suffix, duration, trigger) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [trigger, target, duration]);

  return `${count}${suffix}`;
};

const StatItem = ({ stat, index }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const display = useCounter(stat.num, stat.suffix, 1800, inView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.1,
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      }}
      viewport={{ once: true }}
      className="relative text-center group p-6"
    >
      {/* Separator */}
      {index !== 0 && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-16 w-px bg-white/5 hidden md:block" />
      )}

      {/* Glow on hover */}
      <div className="absolute inset-0 rounded-2xl bg-[#8CC63F]/0 group-hover:bg-[#8CC63F]/[0.03] transition-colors duration-500 pointer-events-none" />

      <div
        className="text-5xl md:text-6xl font-black mb-2 bg-clip-text text-transparent"
        style={{
          backgroundImage:
            index % 2 === 0
              ? "linear-gradient(135deg, #8CC63F, #a8e05a)"
              : "linear-gradient(135deg, #FF1F8F, #ff6ab5)",
        }}
      >
        {display}
      </div>
      <div className="text-gray-500 text-xs font-bold uppercase tracking-widest leading-relaxed">
        {stat.label}
      </div>
    </motion.div>
  );
};

const Stats = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[200px] bg-[#8CC63F]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="rounded-[40px] border border-white/5 bg-white/[0.02] overflow-hidden">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {stats.map((stat, i) => (
              <StatItem key={i} stat={stat} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
