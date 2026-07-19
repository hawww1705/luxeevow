"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import PortfolioTeaser from "@/components/PortfolioTeaser";
import ReelsShowcase from "@/components/ReelsShowcase";
import WhyChooseUs from "@/components/WhyChooseUs";
import Process from "@/components/Process";
import SameDayContent from "@/components/SameDayContent";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import InstagramFeed from "@/components/InstagramFeed";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppBubble from "@/components/WhatsAppBubble";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Premium Sticky Navigation */}
      <Navbar />

      <main className="flex-grow">
        {/* Cinematic Hero Header */}
        <Hero />

        {/* Brand Philosophy / Editorial About */}
        <About />

        {/* Services & Offerings Catalog with Modals */}
        <Services />

        {/* Pinterest Masonry Filterable Portfolio Grid Teaser */}
        <PortfolioTeaser />

        {/* Reels Phone Preview Mockups */}
        <ReelsShowcase />

        {/* Brand Value Propositions */}
        <WhyChooseUs />

        {/* Step-by-Step Horizontal Process Timeline */}
        <Process />

        {/* Specialized Value: Same Day Content */}
        <SameDayContent />

        {/* Statistical Counter Accomplishments */}
        <Stats />

        {/* Auto-sliding Glass Carousel Testimonials */}
        <Testimonials />

        {/* Interactive FAQ Accordion */}
        <FAQ />

        {/* Mock Instagram Feed Grid */}
        <InstagramFeed />

        {/* Contact Form with Map & WhatsApp Link */}
        <Contact />
      </main>

      {/* Minimal Luxury Footer */}
      <Footer />

      {/* Floating WhatsApp Quick Chat Bubble */}
      <WhatsAppBubble />
    </div>
  );
}
