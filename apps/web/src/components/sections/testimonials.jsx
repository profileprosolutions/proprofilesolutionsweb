"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "../../data/agency-data";

const StarRating = ({ rating }) => (
  <div className="flex gap-1">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        size={14}
        fill={i < rating ? "#8CC63F" : "transparent"}
        color={i < rating ? "#8CC63F" : "#374151"}
      />
    ))}
  </div>
);

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const prev = () =>
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const testimonial = testimonials[current];

  return (
    <section
      id="testimonials"
      className="py-28 bg-black relative overflow-hidden"
    >
      {/* bg glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#8CC63F]/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#8CC63F] font-bold tracking-[0.25em] uppercase text-xs mb-4"
          >
            Client Testimonials
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black leading-[1.05]"
          >
            What Clients
            <br />
            Say About Us
          </motion.h2>
        </div>

        {/* Main testimonial card */}
        {/* REPLACE TESTIMONIAL HERE — update testimonials array in agency-data.js */}
        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative p-8 md:p-12 rounded-[36px] border border-white/[0.07]"
              style={{
                background:
                  "linear-gradient(135deg, rgba(140,198,63,0.04), rgba(255,31,143,0.02), rgba(0,0,0,0.5))",
                backdropFilter: "blur(20px)",
              }}
            >
              {/* Quote icon */}
              <div
                className="absolute top-8 right-8 opacity-10"
                style={{ color: "#8CC63F" }}
              >
                <Quote size={60} />
              </div>

              <div className="flex flex-col md:flex-row gap-8 items-start">
                {/* Avatar */}
                <div className="shrink-0">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#8CC63F]/30">
                    {/* REPLACE CLIENT PHOTO HERE — update avatar in testimonials array */}
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="flex-grow">
                  <StarRating rating={testimonial.rating} />
                  <blockquote className="text-xl md:text-2xl font-medium leading-relaxed text-gray-200 mt-5 mb-6 relative z-10">
                    "{testimonial.text}"
                  </blockquote>
                  <div>
                    <p className="font-black text-lg">{testimonial.name}</p>
                    <p className="text-[#8CC63F] text-xs font-bold uppercase tracking-widest mt-1">
                      {testimonial.role} — {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: i === current ? "32px" : "8px",
                    height: "8px",
                    backgroundColor:
                      i === current ? "#8CC63F" : "rgba(255,255,255,0.2)",
                  }}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-3">
              <button
                onClick={prev}
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-[#8CC63F]/30 transition-all"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={next}
                className="w-12 h-12 rounded-full bg-[#8CC63F] flex items-center justify-center text-black hover:scale-105 transition-transform"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-3 gap-4 max-w-2xl mx-auto text-center"
        >
          {[
            { value: "100%", label: "5-Star Reviews" },
            { value: "30+", label: "Happy Clients" },
            { value: "95%", label: "Retention Rate" },
          ].map((s, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl border border-white/5 bg-white/[0.02]"
            >
              <div className="text-2xl font-black text-[#8CC63F] mb-1">
                {s.value}
              </div>
              <div className="text-gray-500 text-xs font-bold uppercase tracking-wider">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
