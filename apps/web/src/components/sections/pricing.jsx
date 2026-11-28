"use client";
import React, { useState } from "react";
import { motion } from "motion/react";
import { Check, ArrowRight, MessageSquare } from "lucide-react";
import { pricingPlans } from "../../data/agency-data";

const PricingCard = ({ plan, index }) => {
  const [hovered, setHovered] = useState(false);

  const isWhite = plan.color === "white";
  const isGreen = plan.color === "green";
  const isPink = plan.color === "pink";

  const accentColor = isGreen ? "#8CC63F" : isPink ? "#FF1F8F" : "#0D0D0D";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.12,
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      }}
      viewport={{ once: true }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex flex-col rounded-[36px] overflow-hidden transition-all duration-500"
      style={{
        backgroundColor: isWhite ? "#ffffff" : "#0D0D0D",
        border: isWhite
          ? "2px solid rgba(255,255,255,0.9)"
          : `1px solid ${hovered ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.07)"}`,
        transform: isWhite
          ? "scale(1.04)"
          : hovered
            ? "translateY(-8px)"
            : "translateY(0)",
        boxShadow: isWhite
          ? "0 40px 120px rgba(0,0,0,0.8), 0 0 60px rgba(140,198,63,0.15)"
          : "none",
        zIndex: isWhite ? 10 : 1,
      }}
    >
      {/* Badge */}
      {plan.badge && (
        <div
          className="text-center py-2.5 text-xs font-black uppercase tracking-[0.2em]"
          style={{
            backgroundColor:
              plan.badge === "Most Popular" ? "#FF1F8F" : "#8CC63F",
            color: plan.badge === "Best Value" ? "#000" : "#fff",
          }}
        >
          {plan.badge}
        </div>
      )}

      <div className="flex flex-col flex-grow p-8 md:p-10">
        {/* Plan header */}
        <div className="mb-8">
          <h3
            className="text-2xl font-black uppercase tracking-tighter mb-1"
            style={{ color: isWhite ? "#000" : "#fff" }}
          >
            {plan.name}
          </h3>
          <p
            className="text-xs font-bold uppercase tracking-widest mb-6"
            style={{
              color: isWhite ? "#666" : "#6b7280",
            }}
          >
            Social Media Package
          </p>

          <div className="flex items-baseline gap-1">
            <span
              className="text-sm font-bold"
              style={{ color: isWhite ? "#666" : "#9ca3af" }}
            >
              PKR
            </span>
            <span
              className="text-5xl font-black italic leading-none"
              style={{ color: isWhite ? "#000" : "#fff" }}
            >
              {plan.price}
            </span>
            <span
              className="text-sm font-bold"
              style={{ color: isWhite ? "#666" : "#9ca3af" }}
            >
              /mo
            </span>
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-px mb-8"
          style={{
            backgroundColor: isWhite
              ? "rgba(0,0,0,0.1)"
              : "rgba(255,255,255,0.06)",
          }}
        />

        {/* Features */}
        <div className="flex-grow space-y-3.5 mb-10">
          {plan.features.map((feature, i) => (
            <div key={i} className="flex items-start gap-3">
              <div
                className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: isWhite
                    ? "#0D0D0D"
                    : isGreen
                      ? "rgba(140,198,63,0.15)"
                      : "rgba(255,31,143,0.15)",
                }}
              >
                <Check
                  size={11}
                  strokeWidth={3}
                  color={isWhite ? "#fff" : isGreen ? "#8CC63F" : "#FF1F8F"}
                />
              </div>
              <span
                className="text-sm font-medium leading-relaxed"
                style={{ color: isWhite ? "#444" : "#9ca3af" }}
              >
                {feature}
              </span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <a
          href="https://wa.me/923001234567?text=Hi%2C%20I'm%20interested%20in%20the%20{plan.name}%20package"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-4 rounded-2xl font-black flex items-center justify-center gap-2 transition-all duration-300 text-sm"
          style={{
            backgroundColor: isWhite
              ? "#0D0D0D"
              : isGreen
                ? "#8CC63F"
                : "#FF1F8F",
            color: isWhite || isGreen ? (isGreen ? "#000" : "#fff") : "#fff",
          }}
        >
          <MessageSquare size={16} />
          Get Started via WhatsApp
        </a>
      </div>
    </motion.div>
  );
};

const Pricing = () => {
  return (
    <section id="packages" className="py-28 relative overflow-hidden">
      {/* bg glows */}
      <div className="absolute top-0 right-0 w-[40%] h-[60%] bg-[#FF1F8F]/8 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40%] h-[60%] bg-[#8CC63F]/8 blur-[160px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#8CC63F] font-bold tracking-[0.25em] uppercase text-xs mb-4"
          >
            Investment Plans
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black italic leading-[1.05] mb-6"
          >
            Ready to Scale?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-500 leading-relaxed"
          >
            Choose the plan that fits your brand's growth trajectory. Premium
            execution is guaranteed on every package.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-3 gap-5 max-w-5xl mx-auto items-start">
          {pricingPlans.map((plan, index) => (
            <PricingCard key={index} plan={plan} index={index} />
          ))}
        </div>

        {/* Custom note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-6 md:p-8 rounded-[28px] border border-white/5 bg-white/[0.02] text-center"
        >
          <p className="text-gray-400 font-medium text-sm">
            Need a fully custom package for your brand?{" "}
            <a
              href="#contact"
              className="text-[#8CC63F] font-black underline underline-offset-4 hover:text-[#FF1F8F] transition-colors"
            >
              Contact us for custom pricing
            </a>{" "}
            — we build tailored solutions.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
