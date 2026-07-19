"use client";

import React, { useState } from "react";
import { MessageSquare, Phone, Mail, Instagram, Clock, MapPin, Send, HelpCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    eventType: "Wedding",
    date: "",
    location: "",
    details: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const message = `Hello Luxee.Vow!\n\nI would like to inquire about booking my event. Here are the details:\n\n` +
      `- Name: ${formData.name}\n` +
      `- Event Type: ${formData.eventType}\n` +
      `- Date: ${formData.date || "To be decided"}\n` +
      `- Location: ${formData.location || "To be decided"}\n` +
      `- Special Requests: ${formData.details || "None"}\n\n` +
      `Looking forward to your reply!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/6289647000008?text=${encodedMessage}`;

    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <div id="contact" className="bg-[#FFFFFF]">
      {/* CTA Banner Section */}
      <section className="py-24 relative overflow-hidden bg-[#111111] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-900 via-neutral-950 to-black opacity-80" />
        {/* Soft gold lights glowing behind */}
        <div className="absolute -left-1/4 -bottom-1/4 w-[500px] h-[500px] rounded-full bg-[#C6A76A]/5 blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center flex flex-col items-center">
          <div className="flex items-center space-x-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]" />
            <span className="text-xs font-sans tracking-[0.4em] uppercase text-[#C6A76A] font-semibold">
              Begin Your Journey
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]" />
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif font-bold tracking-tight mb-8 max-w-3xl leading-[1.15]">
            Let's Capture Your Story <br />
            <span className="text-[#C6A76A] italic font-normal">Beautifully</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg font-sans font-light text-white/70 max-w-xl mb-10 leading-relaxed">
            Ready to secure your date or have questions? Let's connect and design the perfect coverage package for your special occasion.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
            <a
              href="#inquiry-form"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full font-sans text-xs font-bold tracking-widest uppercase bg-[#C6A76A] hover:bg-[#B59659] text-white transition-all shadow-lg shadow-[#C6A76A]/10"
            >
              Book Your Date
            </a>
            <a
              href="https://wa.me/6289647000008"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full font-sans text-xs font-bold tracking-widest uppercase border border-white/20 hover:border-white text-white hover:bg-white/5 transition-all"
            >
              WhatsApp Inquiry
            </a>
          </div>
        </div>
      </section>

      {/* Main Split Layout Contact & Form */}
      <section id="inquiry-form" className="py-24 md:py-32 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            
            {/* Left Side: Contact Information & Map (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 mb-6">
                  <span className="w-6 h-[1px] bg-[#C6A76A]" />
                  <span className="text-xs font-sans tracking-[0.35em] uppercase text-[#C6A76A] font-semibold">
                    Get In Touch
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-medium text-[#111111] mb-6">
                  Luxee.Vow
                </h3>
                <p className="text-sm font-sans font-light text-[#444444] leading-relaxed mb-8">
                  Based in Central Java, Indonesia. Available for projects and destination events throughout all provinces of Indonesia. Ready to deploy our creative team to your city ✈️
                </p>

                {/* Details List */}
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full border border-[#EAEAEA] flex items-center justify-center text-[#C6A76A]">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[10px] font-sans uppercase tracking-wider text-[#444444] font-bold">WhatsApp</p>
                      <a href="https://wa.me/6289647000008" target="_blank" rel="noopener noreferrer" className="text-sm font-sans font-medium text-[#111111] hover:text-[#C6A76A] transition-colors">
                        +62 896-4700-0008
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full border border-[#EAEAEA] flex items-center justify-center text-[#C6A76A]">
                      <Instagram className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[10px] font-sans uppercase tracking-wider text-[#444444] font-bold">Instagram</p>
                      <a href="https://instagram.com/luxee.vow" target="_blank" rel="noopener noreferrer" className="text-sm font-sans font-medium text-[#111111] hover:text-[#C6A76A] transition-colors">
                        @luxee.vow
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full border border-[#EAEAEA] flex items-center justify-center text-[#C6A76A]">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[10px] font-sans uppercase tracking-wider text-[#444444] font-bold">Business Hours</p>
                      <p className="text-sm font-sans font-medium text-[#111111]">
                        Every Day, 09.00 – 21.00
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="mt-12 rounded-[24px] border border-[#EAEAEA] overflow-hidden bg-[#FAF8F6] relative group aspect-[16/9]">
                <div className="absolute inset-0 bg-[#C6A76A]/5 flex flex-col items-center justify-center text-center p-6 pointer-events-none">
                  <MapPin className="h-7 w-7 text-[#C6A76A] mb-2 animate-bounce" />
                  <p className="font-serif text-sm font-bold text-[#111111]">Based in Semarang, Central Java</p>
                  <p className="text-[10px] font-sans text-[#444444] tracking-wider uppercase mt-1">Deploying all over Indonesia</p>
                </div>
                {/* Premium Stylized Map Mockup via static iframe */}
                <iframe
                  title="Central Java map placeholder"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1013444.6062770287!2d110.23194488310343!3d-7.151747864380126!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e708ab97455d315%3A0xe54b9d09c3cc7804!2sCentral%20Java!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
                  width="100%"
                  height="100%"
                  className="opacity-45 hover:opacity-85 transition-opacity duration-500 border-none"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>

            {/* Right Side: Form (7 cols) */}
            <div className="lg:col-span-7 bg-[#FAF8F6] border border-[#EAEAEA] rounded-[32px] p-8 md:p-12 shadow-sm">
              <h4 className="text-xl font-serif font-bold text-[#111111] mb-2">Book Your Coverage</h4>
              <p className="text-xs font-sans text-[#444444] mb-8">
                Fill in your details below and we will automatically format a message to launch directly into WhatsApp.
              </p>

              <form onSubmit={handleWhatsAppSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-[10px] font-sans uppercase tracking-widest text-[#444444] font-bold mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    className="w-full px-5 py-3.5 rounded-xl border border-[#EAEAEA] bg-white text-sm font-sans focus:outline-none focus:border-[#C6A76A] transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="eventType" className="block text-[10px] font-sans uppercase tracking-widest text-[#444444] font-bold mb-2">
                      Event Type
                    </label>
                    <select
                      id="eventType"
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3.5 rounded-xl border border-[#EAEAEA] bg-white text-sm font-sans focus:outline-none focus:border-[#C6A76A] transition-colors"
                    >
                      <option value="Wedding">Wedding Content</option>
                      <option value="Corporate">Corporate Event</option>
                      <option value="Birthday">Birthday Party</option>
                      <option value="Graduation">Graduation Event</option>
                      <option value="Engagement">Engagement Party</option>
                      <option value="Sports">Sports Events</option>
                      <option value="Entertainment">Music/Concert</option>
                      <option value="Custom">Other Custom Event</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="date" className="block text-[10px] font-sans uppercase tracking-widest text-[#444444] font-bold mb-2">
                      Event Date
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3.5 rounded-xl border border-[#EAEAEA] bg-white text-sm font-sans focus:outline-none focus:border-[#C6A76A] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="location" className="block text-[10px] font-sans uppercase tracking-widest text-[#444444] font-bold mb-2">
                    Event Location
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="City, Venue (e.g. Amanjiwo Magelang)"
                    className="w-full px-5 py-3.5 rounded-xl border border-[#EAEAEA] bg-white text-sm font-sans focus:outline-none focus:border-[#C6A76A] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="details" className="block text-[10px] font-sans uppercase tracking-widest text-[#444444] font-bold mb-2">
                    Event Details & Special Requests
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    rows={4}
                    value={formData.details}
                    onChange={handleInputChange}
                    placeholder="Tell us about your theme, mood, specific reels layout, or key moments to capture..."
                    className="w-full px-5 py-3.5 rounded-xl border border-[#EAEAEA] bg-white text-sm font-sans focus:outline-none focus:border-[#C6A76A] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center px-8 py-4 rounded-full font-sans text-xs font-bold tracking-widest uppercase bg-[#C6A76A] hover:bg-[#B59659] text-white transition-all shadow-md shadow-[#C6A76A]/10 disabled:opacity-50"
                >
                  {isSubmitting ? "Generating Link..." : "Book Date via WhatsApp"}
                  <Send className="ml-2.5 h-3.5 w-3.5" />
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
