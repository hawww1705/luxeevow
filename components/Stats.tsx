"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface StatItem {
  targetValue: number;
  suffix: string;
  label: string;
}

const statsList: StatItem[] = [
  { targetValue: 100, suffix: "+", label: "Events Covered" },
  { targetValue: 500, suffix: "+", label: "Reels Delivered" },
  { targetValue: 98, suffix: "%", label: "Happy Clients" },
  { targetValue: 15, suffix: "+", label: "Cities Served" },
];

function Counter({ targetValue, suffix }: { targetValue: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const isInView = useInView(elementRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000; // 2 seconds
    const increment = targetValue / (duration / 16); // ~60fps
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= targetValue) {
        setCount(targetValue);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, targetValue]);

  return (
    <span ref={elementRef}>
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="py-20 md:py-24 bg-[#FFFFFF] border-y border-[#EAEAEA]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {statsList.map((stat, idx) => (
            <div
              key={stat.label}
              className="flex flex-col items-center text-center group"
            >
              {/* Animated Counter */}
              <div className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-[#111111] tracking-tight mb-3 group-hover:text-[#C6A76A] transition-colors duration-300">
                <Counter targetValue={stat.targetValue} suffix={stat.suffix} />
              </div>
              {/* Divider line */}
              <div className="w-8 h-[1px] bg-[#C6A76A] mb-4 group-hover:w-16 transition-all duration-300" />
              {/* Label */}
              <span className="text-[11px] md:text-xs font-sans tracking-[0.25em] uppercase text-[#444444] font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
