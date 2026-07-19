"use client";

import React, { useState } from "react";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function WhatsAppBubble() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const handleSuggestClick = (suggestion: string) => {
    setMessage(suggestion);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const finalMsg = message.trim() || "Hello Luxee.Vow, I would like to inquire about booking my event.";
    const encoded = encodeURIComponent(finalMsg);
    window.open(`https://wa.me/6289647000008?text=${encoded}`, "_blank");
    setIsOpen(false);
    setMessage("");
  };

  return (
    <>
      {/* Floating Gold Bubble */}
      <div className="fixed bottom-8 right-8 z-40">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-14 h-14 rounded-full bg-[#C6A76A] hover:bg-[#B59659] text-white flex items-center justify-center shadow-lg shadow-[#C6A76A]/20 cursor-pointer focus:outline-none"
          aria-label="Contact on WhatsApp"
        >
          {/* Subtle Ripple/Pulse Effect */}
          <span className="absolute inset-0 rounded-full bg-[#C6A76A]/40 animate-ping opacity-75 pointer-events-none" />
          
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -45, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 45, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="h-6 w-6" />
              </motion.div>
            ) : (
              <motion.div
                key="open"
                initial={{ rotate: 45, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -45, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <MessageSquare className="h-6 w-6" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Floating Elegant Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed bottom-24 right-8 z-40 w-full max-w-[340px] px-4 sm:px-0">
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.95 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="glass-luxury rounded-[24px] overflow-hidden shadow-2xl border border-[#EAEAEA] bg-white/90 backdrop-blur-md"
            >
              {/* Header Box */}
              <div className="bg-[#111111] text-white p-5 flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-full bg-[#C6A76A] flex items-center justify-center font-serif font-bold text-white text-base">
                  L
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-white flex items-center">
                    Luxee.Vow <Sparkles className="h-3 w-3 text-[#C6A76A] ml-1.5" />
                  </h4>
                  <span className="text-[10px] font-sans text-white/60 tracking-wider">
                    Online • Typically replies instantly
                  </span>
                </div>
              </div>

              {/* Chat Content Body */}
              <div className="p-5 space-y-4">
                <div className="bg-[#FAF8F6] border border-[#EAEAEA] p-3 rounded-2xl rounded-tl-sm max-w-[85%] shadow-sm">
                  <p className="text-xs font-sans text-[#444444] leading-relaxed">
                    Hello! How can we help capture your story? Select a query or type below to chat directly with our team.
                  </p>
                </div>

                {/* Suggestions List */}
                <div className="space-y-2 pt-2">
                  <button
                    onClick={() => handleSuggestClick("Hello Luxee.Vow, I would like to inquire about a wedding coverage package.")}
                    className="w-full text-left px-4 py-2 rounded-xl border border-[#EAEAEA] bg-white hover:bg-[#FAF8F6] text-[11px] font-sans text-[#444444] hover:text-[#C6A76A] transition-all"
                  >
                    💍 Inquire Wedding Coverage
                  </button>
                  <button
                    onClick={() => handleSuggestClick("Hi Luxee.Vow, do you have team availability for Central Java on my date?")}
                    className="w-full text-left px-4 py-2 rounded-xl border border-[#EAEAEA] bg-white hover:bg-[#FAF8F6] text-[11px] font-sans text-[#444444] hover:text-[#C6A76A] transition-all"
                  >
                    📅 Check Date Availability
                  </button>
                </div>

                {/* Form Input */}
                <form onSubmit={handleSend} className="relative mt-4 flex items-center">
                  <input
                    type="text"
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="w-full px-4 py-3 rounded-xl border border-[#EAEAEA] bg-white text-xs font-sans focus:outline-none focus:border-[#C6A76A] pr-12 transition-colors"
                  />
                  <button
                    type="submit"
                    className="absolute right-2.5 p-2 rounded-lg bg-[#C6A76A] hover:bg-[#B59659] text-white transition-all cursor-pointer"
                    aria-label="Send WhatsApp message"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>

              {/* Footer */}
              <div className="bg-[#FAF8F6] border-t border-[#EAEAEA] py-2.5 px-5 text-center">
                <span className="text-[9px] font-sans text-white/20 select-none tracking-widest pointer-events-none">
                  BENCHCODE™
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
