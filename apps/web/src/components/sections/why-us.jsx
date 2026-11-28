"use client";
import React from "react";
import { motion } from "motion/react";
import * as Icons from "lucide-react";
import { whyUs } from "../../data/agency-data";

const WhyUs = () => {
  return (
    <section
      id="why-us"
      className="py-28 bg-[#050505] relative overflow-hidden"
    >
      {/* bg glows */}
      <div className="absolute top-0 right-0 w-[50%] h-[60%] bg-[#8CC63F]/5 blur-[200px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40%] h-[50%] bg-[#FF1F8F]/5 blur-[200px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 items-end mb-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#8CC63F] font-bold tracking-[0.25em] uppercase text-xs mb-4"
            >
              Why Choose Us
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-black leading-[1.05]"
            >
              Why Clients
              <br />
              <span
                className="text-transparent bg-clip-text"
                style={{
                  backgroundImage: "linear-gradient(90deg, #8CC63F, #FF1F8F)",
                }}
              >
                Choose Proprofile
              </span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-500 leading-relaxed text-sm max-w-md lg:ml-auto"
          >
            We're not just another agency. We're a premium creative powerhouse
            that delivers international-quality results for every client, every
            time.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {whyUs.map((item, index) => {
            const IconComponent = Icons[item.icon] || Icons.Star;
            const isGreen = item.color === "green";
            const isLast = index === whyUs.length - 1;
            const isSecondLast = index === whyUs.length - 2;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.07,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
                viewport={{ once: true }}
                className="group relative p-7 rounded-[24px] border border-white/[0.06] hover:border-white/20 transition-all duration-500 overflow-hidden cursor-default"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.025), rgba(255,255,255,0.005))",
                }}
              >
                {/* Glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-[24px]"
                  style={{
                    background: isGreen
                      ? "radial-gradient(circle at 20% 20%, rgba(140,198,63,0.08), transparent 60%)"
                      : "radial-gradient(circle at 20% 20%, rgba(255,31,143,0.08), transparent 60%)",
                  }}
                />

                {/* Number */}
                <div className="absolute top-5 right-5 text-4xl font-black opacity-5">
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500"
                  style={{
                    backgroundColor: isGreen
                      ? "rgba(140,198,63,0.12)"
                      : "rgba(255,31,143,0.12)",
                  }}
                >
                  <IconComponent
                    size={22}
                    color={isGreen ? "#8CC63F" : "#FF1F8F"}
                  />
                </div>

                <h4 className="text-lg font-black mb-2">{item.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
