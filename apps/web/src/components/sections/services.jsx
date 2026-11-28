"use client";
import React, { useState } from "react";
import { motion } from "motion/react";
import * as Icons from "lucide-react";
import { services } from "../../data/agency-data";

const ServiceCard = ({ service, index }) => {
  const [hovered, setHovered] = useState(false);
  const IconComponent = Icons[service.icon] || Icons.Layout;
  const isGreen = service.color === "green";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.07,
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      }}
      viewport={{ once: true }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative p-8 rounded-[28px] bg-white/[0.02] border border-white/[0.07] hover:border-white/20 transition-all duration-500 group cursor-default overflow-hidden"
    >
      {/* Background glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-[28px]"
        style={{
          background: isGreen
            ? "radial-gradient(circle at 20% 20%, rgba(140,198,63,0.07), transparent 70%)"
            : "radial-gradient(circle at 20% 20%, rgba(255,31,143,0.07), transparent 70%)",
        }}
      />

      {/* Icon */}
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 shrink-0"
        style={{
          backgroundColor: hovered
            ? isGreen
              ? "#8CC63F"
              : "#FF1F8F"
            : isGreen
              ? "rgba(140,198,63,0.1)"
              : "rgba(255,31,143,0.1)",
        }}
      >
        <IconComponent
          size={26}
          color={hovered ? "#000" : isGreen ? "#8CC63F" : "#FF1F8F"}
        />
      </div>

      {/* Content */}
      <h4 className="text-xl font-black mb-2 tracking-tight">
        {service.title}
      </h4>
      <p className="text-gray-500 text-sm mb-5 leading-relaxed">
        {service.desc}
      </p>

      <ul className="space-y-2">
        {service.items.map((item, i) => (
          <li key={i} className="flex items-center gap-2 text-sm text-gray-400">
            <span
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ backgroundColor: isGreen ? "#8CC63F" : "#FF1F8F" }}
            />
            {item}
          </li>
        ))}
      </ul>

      {/* Arrow */}
      <div
        className="mt-6 flex items-center gap-1 text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ color: isGreen ? "#8CC63F" : "#FF1F8F" }}
      >
        Learn More
        <Icons.ArrowRight size={12} />
      </div>
    </motion.div>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-28 bg-black relative overflow-hidden">
      {/* bg glows */}
      <div className="absolute top-1/3 left-0 w-[40%] h-[60%] bg-[#8CC63F]/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[40%] h-[50%] bg-[#FF1F8F]/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#8CC63F] font-bold tracking-[0.25em] uppercase text-xs mb-4"
            >
              What We Do
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-black leading-[1.05]"
            >
              Comprehensive
              <br />
              <span
                className="text-transparent bg-clip-text"
                style={{
                  backgroundImage: "linear-gradient(90deg, #8CC63F, #FF1F8F)",
                }}
              >
                Digital Solutions
              </span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-500 max-w-sm text-sm leading-relaxed md:text-right"
          >
            From brand identity to AI automation — everything your brand needs
            to dominate the digital landscape.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
