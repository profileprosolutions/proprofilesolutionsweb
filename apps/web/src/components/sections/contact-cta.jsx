"use client";
import React, { useState } from "react";
import { motion } from "motion/react";
import {
  MessageSquare,
  Phone,
  Calendar,
  ArrowUpRight,
  Send,
  MapPin,
  Mail,
} from "lucide-react";

const ContactCTA = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Build WhatsApp message from form
    const msg = `Hello ProprofileSolutions! 

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service: ${formData.service}
Message: ${formData.message}`;
    const waUrl = `https://wa.me/923001234567?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section
      id="contact"
      className="py-28 bg-[#080808] relative overflow-hidden"
    >
      {/* bg glows */}
      <div className="absolute top-0 left-0 w-[50%] h-[60%] bg-[#8CC63F]/8 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[50%] h-[60%] bg-[#FF1F8F]/8 blur-[180px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Big CTA headline */}
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#8CC63F] font-bold tracking-[0.25em] uppercase text-xs mb-4"
          >
            Let's Build Together
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl xl:text-8xl font-black leading-[1.02] mb-8"
          >
            Ready To{" "}
            <span
              className="text-transparent bg-clip-text italic"
              style={{
                backgroundImage: "linear-gradient(135deg, #8CC63F, #FF1F8F)",
              }}
            >
              Grow
            </span>
            <br />
            Your Brand?
          </motion.h2>

          {/* Quick action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            {/* WhatsApp — primary */}
            <a
              href="https://wa.me/923001234567?text=Hi%2C%20I%20want%20to%20grow%20my%20brand%20with%20ProprofileSolutions!"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-full font-black text-sm hover:scale-105 active:scale-95 transition-transform shadow-xl"
              style={{ boxShadow: "0 0 30px rgba(37,211,102,0.3)" }}
            >
              <MessageSquare size={20} />
              WhatsApp Us Now
            </a>
            {/* Call */}
            <a
              href="tel:+923001234567"
              className="flex items-center gap-3 bg-[#FF1F8F] text-white px-8 py-4 rounded-full font-black text-sm hover:scale-105 active:scale-95 transition-transform"
            >
              <Phone size={20} />
              Call Now
            </a>
            {/* Book meeting */}
            <a
              href="#"
              className="flex items-center gap-3 bg-white/5 border border-white/15 hover:border-[#8CC63F]/40 px-8 py-4 rounded-full font-black text-sm hover:bg-white/10 transition-all"
            >
              <Calendar size={20} />
              Book Meeting
            </a>
          </motion.div>
        </div>

        {/* Contact grid */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left — info */}
          <div className="space-y-6">
            {/* Contact blocks */}
            {[
              {
                icon: MessageSquare,
                label: "WhatsApp / Call",
                value: "+92 300 1234567",
                sub: "Available 9am–10pm PKT",
                href: "https://wa.me/923001234567",
                color: "#25D366",
              },
              {
                icon: Mail,
                label: "Email Address",
                value: "hello@proprofilesolutions.com",
                sub: "Reply within 24 hours",
                href: "mailto:hello@proprofilesolutions.com",
                color: "#8CC63F",
              },
              {
                icon: MapPin,
                label: "Our Location",
                value: "Lahore, Pakistan & Dubai, UAE",
                sub: "Serving clients internationally",
                href: "#",
                color: "#FF1F8F",
              },
            ].map((item, i) => (
              <motion.a
                key={i}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : "_self"}
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-5 p-5 rounded-2xl border border-white/[0.06] hover:border-white/15 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300 group"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300"
                  style={{ backgroundColor: `${item.color}15` }}
                >
                  <item.icon size={24} style={{ color: item.color }} />
                </div>
                <div className="flex-grow">
                  <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-0.5">
                    {item.label}
                  </div>
                  <div className="font-black text-base">{item.value}</div>
                  <div className="text-gray-500 text-xs mt-0.5">{item.sub}</div>
                </div>
                <ArrowUpRight
                  size={18}
                  className="text-gray-600 group-hover:text-white transition-colors"
                />
              </motion.a>
            ))}

            {/* Map embed */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden border border-white/[0.06] opacity-50 hover:opacity-80 transition-opacity h-44"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d218879.18780568068!2d74.16757279490966!3d31.48325163494591!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190483e58107d9%3A0xc23abe9765f14c!2sLahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2sae!4v1717600000000!5m2!1sen!2sae"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen=""
                loading="lazy"
              />
            </motion.div>
          </div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="relative p-8 md:p-10 rounded-[36px] border border-white/[0.07] overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(140,198,63,0.04), rgba(255,31,143,0.02), rgba(0,0,0,0.4))",
              backdropFilter: "blur(20px)",
            }}
          >
            {/* Glow inside */}
            <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-[#8CC63F]/10 blur-[80px] rounded-full pointer-events-none" />

            <h3 className="text-2xl font-black mb-2 relative z-10">
              Get a Free Proposal
            </h3>
            <p className="text-gray-500 text-sm mb-8 relative z-10">
              Tell us about your brand — we'll respond within 24 hours.
            </p>

            {submitted && (
              <div className="mb-6 p-4 rounded-2xl bg-[#8CC63F]/15 border border-[#8CC63F]/30 text-[#8CC63F] font-bold text-sm text-center">
                ✓ Redirecting to WhatsApp — we'll reply shortly!
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name *"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3.5 text-sm focus:border-[#8CC63F] focus:outline-none transition-all placeholder-gray-600 font-medium"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address *"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3.5 text-sm focus:border-[#8CC63F] focus:outline-none transition-all placeholder-gray-600 font-medium"
                />
              </div>
              <input
                type="tel"
                name="phone"
                placeholder="WhatsApp Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3.5 text-sm focus:border-[#8CC63F] focus:outline-none transition-all placeholder-gray-600 font-medium"
              />
              <select
                name="service"
                required
                value={formData.service}
                onChange={handleChange}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3.5 text-sm focus:border-[#8CC63F] focus:outline-none transition-all text-gray-500 font-medium"
              >
                <option value="">Select Service *</option>
                <option>Social Media Marketing</option>
                <option>Video Production</option>
                <option>Photography</option>
                <option>Website Development</option>
                <option>Shopify Store</option>
                <option>Event Coverage</option>
                <option>AI Solutions</option>
                <option>Full Package</option>
              </select>
              <textarea
                name="message"
                rows={4}
                placeholder="Tell us about your brand..."
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3.5 text-sm focus:border-[#8CC63F] focus:outline-none transition-all placeholder-gray-600 font-medium resize-none"
              />
              <button
                type="submit"
                className="w-full bg-[#8CC63F] text-black font-black py-4 rounded-xl flex items-center justify-center gap-2 text-sm hover:scale-[1.02] active:scale-[0.98] transition-transform"
              >
                <Send size={18} />
                Send via WhatsApp
              </button>
              <p className="text-gray-600 text-xs text-center font-medium">
                By clicking, you'll be taken to WhatsApp with your message
                pre-filled.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
