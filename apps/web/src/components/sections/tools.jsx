"use client";
import React, { useState } from "react";
import { motion } from "motion/react";
import * as Icons from "lucide-react";
import { tools } from "../../data/agency-data";

const ToolBadge = ({ tool, isActive }) => (
  <motion.span
    whileHover={{ scale: 1.05 }}
    className="px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 cursor-default border"
    style={{
      backgroundColor: isActive
        ? "rgba(140,198,63,0.12)"
        : "rgba(255,255,255,0.04)",
      borderColor: isActive ? "rgba(140,198,63,0.3)" : "rgba(255,255,255,0.07)",
      color: isActive ? "#8CC63F" : "#6b7280",
    }}
  >
    {tool}
  </motion.span>
);

const ToolsShowcase = () => {
  const [activeCategory, setActiveCategory] = useState(null);

  return (
    <section id="tools" className="py-28 bg-black relative overflow-hidden">
      {/* bg glows */}
      <div className="absolute top-0 right-0 w-[40%] h-[50%] bg-[#FF1F8F]/5 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40%] h-[50%] bg-[#8CC63F]/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#FF1F8F] font-bold tracking-[0.25em] uppercase text-xs mb-4"
          >
            Tech Stack & Tools
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black italic leading-[1.05] mb-6"
          >
            Tools We Master
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-500 leading-relaxed text-sm"
          >
            Industry-leading tools across design, marketing, development, and
            AI. We stay ahead so you don't have to.
          </motion.p>
        </div>

        {/* Tools Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {tools.map((group, index) => {
            const IconComponent = Icons[group.icon] || Icons.Layers;
            const isHovered = activeCategory === group.category;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.08,
                  duration: 0.7,
                  ease: [0.16, 1, 0.3, 1],
                }}
                viewport={{ once: true }}
                onMouseEnter={() => setActiveCategory(group.category)}
                onMouseLeave={() => setActiveCategory(null)}
                className="p-8 rounded-[28px] border transition-all duration-500 group cursor-default"
                style={{
                  backgroundColor: isHovered
                    ? "rgba(140,198,63,0.04)"
                    : "rgba(255,255,255,0.02)",
                  borderColor: isHovered
                    ? "rgba(140,198,63,0.2)"
                    : "rgba(255,255,255,0.06)",
                }}
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500"
                    style={{
                      backgroundColor: isHovered
                        ? "#8CC63F"
                        : "rgba(140,198,63,0.1)",
                    }}
                  >
                    <IconComponent
                      size={18}
                      color={isHovered ? "#000" : "#8CC63F"}
                    />
                  </div>
                  <h4
                    className="font-black text-sm uppercase tracking-widest transition-colors duration-300"
                    style={{ color: isHovered ? "#8CC63F" : "#ffffff" }}
                  >
                    {group.category}
                  </h4>
                </div>

                {/* Tool badges */}
                <div className="flex flex-wrap gap-2">
                  {group.items.map((tool, i) => (
                    <ToolBadge key={i} tool={tool} isActive={isHovered} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ToolsShowcase;
