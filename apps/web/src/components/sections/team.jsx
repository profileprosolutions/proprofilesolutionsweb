"use client";
import React from "react";
import { motion } from "motion/react";
import * as Icons from "lucide-react";
import { teamDepartments } from "../../data/agency-data";

const TeamCard = ({ dept, index }) => {
  const IconComponent = Icons[dept.icon] || Icons.Users;
  const isGreen = dept.color === "green";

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
      className="relative p-7 rounded-[28px] group cursor-default overflow-hidden border border-white/[0.06] hover:border-white/20 transition-all duration-500"
      style={{
        background:
          "linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))",
        backdropFilter: "blur(20px)",
      }}
    >
      {/* Glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-[28px]"
        style={{
          background: isGreen
            ? "radial-gradient(circle at 30% 30%, rgba(140,198,63,0.08), transparent 70%)"
            : "radial-gradient(circle at 30% 30%, rgba(255,31,143,0.08), transparent 70%)",
        }}
      />

      {/* Count badge */}
      <div
        className="absolute top-5 right-5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest"
        style={{
          backgroundColor: isGreen
            ? "rgba(140,198,63,0.12)"
            : "rgba(255,31,143,0.12)",
          color: isGreen ? "#8CC63F" : "#FF1F8F",
          border: `1px solid ${isGreen ? "rgba(140,198,63,0.2)" : "rgba(255,31,143,0.2)"}`,
        }}
      >
        {dept.count} Members
      </div>

      {/* Icon */}
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110"
        style={{
          backgroundColor: isGreen
            ? "rgba(140,198,63,0.12)"
            : "rgba(255,31,143,0.12)",
        }}
      >
        <IconComponent size={26} color={isGreen ? "#8CC63F" : "#FF1F8F"} />
      </div>

      <h3 className="text-xl font-black mb-1 tracking-tight">{dept.dept}</h3>
      <p
        className="text-xs font-bold uppercase tracking-widest mb-4"
        style={{ color: isGreen ? "#8CC63F" : "#FF1F8F" }}
      >
        {dept.role}
      </p>
      <p className="text-gray-500 text-sm leading-relaxed">{dept.desc}</p>
    </motion.div>
  );
};

const Team = () => {
  return (
    <section id="team" className="py-28 bg-[#080808] relative overflow-hidden">
      {/* bg glows */}
      <div className="absolute top-0 right-0 w-[40%] h-[50%] bg-[#8CC63F]/5 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40%] h-[50%] bg-[#FF1F8F]/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#FF1F8F] font-bold tracking-[0.25em] uppercase text-xs mb-4"
          >
            Our Professional Team
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black leading-[1.05] mb-6"
          >
            The Experts
            <br />
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage: "linear-gradient(90deg, #8CC63F, #FF1F8F)",
              }}
            >
              Behind Your Brand
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-500 leading-relaxed"
          >
            A complete in-house team of creative, technical, and strategic
            specialists — no outsourcing, ever.
          </motion.p>
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {teamDepartments.map((dept, i) => (
            <TeamCard key={i} dept={dept} index={i} />
          ))}
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-8 rounded-[28px] border border-white/5 bg-white/[0.02] flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left"
        >
          <div>
            <p className="font-black text-xl mb-1">
              Hiring top talent — always growing.
            </p>
            <p className="text-gray-500 text-sm">
              Our team grows with every client we serve.
            </p>
          </div>
          <a
            href="#contact"
            className="shrink-0 bg-[#8CC63F] text-black px-8 py-3.5 rounded-full font-black text-sm hover:scale-105 active:scale-95 transition-transform"
          >
            Work With Us
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Team;
