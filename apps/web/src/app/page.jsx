"use client";

import React from "react";
import Navbar from "../components/navbar";
import Hero from "../components/sections/hero";
import TrustedBy from "../components/sections/marquee";
import Stats from "../components/sections/stats";
import Services from "../components/sections/services";
import Portfolio from "../components/sections/portfolio";
import SocialPortfolio from "../components/sections/social-portfolio";
import VideoShowcase from "../components/sections/video-showcase";
import Photography from "../components/sections/photography";
import Team from "../components/sections/team";
import ToolsShowcase from "../components/sections/tools";
import WhyUs from "../components/sections/why-us";
import Testimonials from "../components/sections/testimonials";
import Pricing from "../components/sections/pricing";
import ContactCTA from "../components/sections/contact-cta";
import Footer from "../components/footer";

export default function LandingPage() {
  return (
    <main className="relative bg-[#0D0D0D] text-white">
      {/* SECTION 0 — Navigation */}
      <Navbar />

      {/* SECTION 1 — Hero */}
      <Hero />

      {/* SECTION 2 — Trusted By Marquee */}
      <TrustedBy />

      {/* SECTION 3 — Achievements / Stats */}
      <Stats />

      {/* SECTION 4 — Services */}
      <Services />

      {/* SECTION 5 — Featured Website Projects */}
      <Portfolio />

      {/* SECTION 6 — Social Media Portfolio (Masonry) */}
      <SocialPortfolio />

      {/* SECTION 7 — Video Production Showcase */}
      <VideoShowcase />

      {/* SECTION 8 — Photography Showcase */}
      <Photography />

      {/* SECTION 9 — Our Professional Team */}
      <Team />

      {/* SECTION 10 — Tools & Technologies */}
      <ToolsShowcase />

      {/* SECTION 11 — Why Choose Us */}
      <WhyUs />

      {/* SECTION 12 — Client Testimonials */}
      <Testimonials />

      {/* SECTION 13 — Social Media Packages / Pricing */}
      <Pricing />

      {/* SECTION 14 — Contact */}
      <ContactCTA />

      {/* Footer */}
      <Footer />

      {/* ============================================================
          GLOBAL STYLES
          ============================================================ */}
      <style jsx global>{`
        /* Smooth Scroll */
        html {
          scroll-behavior: smooth;
        }

        /* Body default */
        body {
          background-color: #0d0d0d;
          color: #ffffff;
          overflow-x: hidden;
        }

        /* Text Selection */
        ::selection {
          background: #8cc63f;
          color: #000;
        }

        /* Custom Scrollbar */
        ::-webkit-scrollbar {
          width: 6px;
        }
        ::-webkit-scrollbar-track {
          background: #0d0d0d;
        }
        ::-webkit-scrollbar-thumb {
          background: #222;
          border-radius: 99px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #8cc63f;
        }

        /* Hide horizontal scrollbar for video section */
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </main>
  );
}
