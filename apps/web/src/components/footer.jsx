"use client";
import React from "react";
import {
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  ArrowUp,
  MessageSquare,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const scrollToTop = () => {
  if (typeof window !== "undefined") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};

const Footer = () => {
  const year = new Date().getFullYear();

  const services = [
    "Social Media Marketing",
    "Creative Design",
    "Video Production",
    "Photography",
    "Website Development",
    "Shopify Development",
    "Event Management",
    "AI Solutions",
  ];

  const socials = [
    {
      Icon: Instagram,
      href: "https://instagram.com/proprofilesolutions",
      label: "Instagram",
    },
    {
      Icon: Facebook,
      href: "https://facebook.com/proprofilesolutions",
      label: "Facebook",
    },
    {
      Icon: Linkedin,
      href: "https://linkedin.com/company/proprofilesolutions",
      label: "LinkedIn",
    },
    {
      Icon: Youtube,
      href: "https://youtube.com/@proprofilesolutions",
      label: "YouTube",
    },
  ];

  return (
    <footer className="relative bg-[#060606] pt-24 pb-10 border-t border-white/[0.04] overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[300px] bg-[#8CC63F]/4 blur-[180px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Top CTA Banner */}
        <div
          className="rounded-[32px] p-8 md:p-12 mb-20 flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative"
          style={{
            background:
              "linear-gradient(135deg, rgba(140,198,63,0.12), rgba(255,31,143,0.08))",
            border: "1px solid rgba(140,198,63,0.15)",
          }}
        >
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#8CC63F]/10 blur-[100px] rounded-full pointer-events-none" />
          <div>
            <h3 className="text-3xl md:text-4xl font-black mb-2">
              Start your growth journey today.
            </h3>
            <p className="text-gray-400 text-sm font-medium">
              No commitment needed — just a conversation about your brand.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0 relative z-10">
            <a
              href="https://wa.me/923001234567"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#8CC63F] text-black px-6 py-3.5 rounded-full font-black text-sm hover:scale-105 transition-transform"
            >
              <MessageSquare size={16} />
              WhatsApp Us
            </a>
            <a
              href="mailto:hello@proprofilesolutions.com"
              className="flex items-center gap-2 bg-white/10 border border-white/15 px-6 py-3.5 rounded-full font-black text-sm hover:bg-white/20 transition-all"
            >
              <Mail size={16} />
              Send Email
            </a>
          </div>
        </div>

        {/* Main footer grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-6">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-black text-base"
                style={{ backgroundColor: "#8CC63F" }}
              >
                P
              </div>
              <span className="text-lg font-black tracking-tighter">
                PROPROFILE<span style={{ color: "#8CC63F" }}>SOLUTIONS</span>
              </span>
            </a>
            <p className="text-gray-600 text-sm leading-relaxed mb-8 max-w-xs">
              Premium digital agency delivering world-class marketing, creative
              content, and technology solutions for modern brands.
            </p>
            <div className="flex gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-gray-500 hover:bg-[#FF1F8F] hover:border-[#FF1F8F] hover:text-white transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4
              className="font-black mb-6 text-xs uppercase tracking-[0.2em]"
              style={{ color: "#8CC63F" }}
            >
              Services
            </h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-gray-600 text-sm font-medium hover:text-white transition-colors duration-200"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4
              className="font-black mb-6 text-xs uppercase tracking-[0.2em]"
              style={{ color: "#8CC63F" }}
            >
              Company
            </h4>
            <ul className="space-y-3">
              {[
                { name: "About Us", href: "#" },
                { name: "Our Team", href: "#team" },
                { name: "Portfolio", href: "#portfolio" },
                { name: "Testimonials", href: "#testimonials" },
                { name: "Packages", href: "#packages" },
                { name: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-600 text-sm font-medium hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="font-black mb-6 text-xs uppercase tracking-[0.2em]"
              style={{ color: "#8CC63F" }}
            >
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://wa.me/923001234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 group"
                >
                  <MessageSquare
                    size={15}
                    className="mt-0.5 shrink-0 text-gray-600 group-hover:text-[#25D366] transition-colors"
                  />
                  <span className="text-gray-600 text-sm group-hover:text-white transition-colors font-medium">
                    +92 300 1234 567
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@proprofilesolutions.com"
                  className="flex items-start gap-3 group"
                >
                  <Mail
                    size={15}
                    className="mt-0.5 shrink-0 text-gray-600 group-hover:text-[#8CC63F] transition-colors"
                  />
                  <span className="text-gray-600 text-sm group-hover:text-white transition-colors font-medium break-all">
                    hello@proprofilesolutions.com
                  </span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <MapPin size={15} className="mt-0.5 shrink-0 text-gray-600" />
                  <span className="text-gray-600 text-sm font-medium leading-relaxed">
                    Lahore, Pakistan
                    <br />& Dubai, UAE
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-700 text-xs font-bold uppercase tracking-[0.15em]">
            © {year} PROPROFILE SOLUTIONS. ALL RIGHTS RESERVED.
          </p>
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-600 hover:text-[#8CC63F] transition-colors"
          >
            Back to Top
            <ArrowUp
              size={14}
              className="group-hover:-translate-y-1 transition-transform"
            />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
