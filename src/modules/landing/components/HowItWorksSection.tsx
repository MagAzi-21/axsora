"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface StepItem {
  number: number;
  title: string;
  description: string;
  image: string;
}

const STEPS: StepItem[] = [
  {
    number: 1,
    title: "Sign Up",
    description:
      "Create your free account. Confirm your email and you are ready to start building.",
    image: "/ui/hiw1.jpg",
  },
  {
    number: 2,
    title: "Complete Your Profile",
    description:
      "Add your restaurant's logo, cover photo, phone number, and social links to show your brand.",
    image: "/ui/hiw2.jpg",
  },
  {
    number: 3,
    title: "Build your menu",
    description:
      "Structure your menu with clean sections and categories that are easy for guests to browse.",
    image: "/ui/hiw3.jpg",
  },
  {
    number: 4,
    title: "Add some categories",
    description:
      "Organize your items with categories like Appetizers, Main Course, Desserts, and Drinks.",
    image: "/ui/hiw4.jpg",
  },
  {
    number: 5,
    title: "Add some items",
    description:
      "Fill in dish names, prices, descriptions, and high-quality food photos to boost orders.",
    image: "/ui/hiw5.jpg",
  },
  {
    number: 6,
    title: "Get your QR code",
    description:
      "Preview how your menu looks, download your branded table QR code, and print it.",
    image: "/ui/hiw6.jpg",
  },
];

export function HowItWorksSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [fillHeight, setFillHeight] = useState(0);
  const [activeSteps, setActiveSteps] = useState<boolean[]>(() =>
    STEPS.map(() => false)
  );

  useEffect(() => {
    let ticking = false;

    const updateScrollProgress = () => {
      if (!timelineRef.current) return;
      const rect = timelineRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Fill starts smoothly when the timeline enters the viewport (~50% height)
      const triggerPoint = windowHeight * 0.52;
      const relativeTop = triggerPoint - rect.top;

      // Clamp between 0 and total timeline height
      const clamped = Math.max(0, Math.min(rect.height, relativeTop));
      setFillHeight(clamped);

      setActiveSteps(
        STEPS.map((_, index) => {
          if (clamped === 0) return false;
          const el = stepRefs.current[index];
          if (!el) return clamped > index * 120;
          return clamped >= el.offsetTop + 32;
        })
      );
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScrollProgress();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    updateScrollProgress();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section
      id="how-it-works"
      className="w-full bg-white dark:bg-black py-20 sm:py-28 lg:py-36 border-t border-zinc-200 dark:border-zinc-800 transition-colors"
    >
      <div className="w-full px-6 sm:px-12 lg:px-20 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-24 lg:mb-28">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            How It Works
          </h2>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg lg:text-xl text-zinc-700 dark:text-zinc-300 font-normal leading-relaxed">
            A simple step-by-step process from setup to your first scan.
          </p>
        </div>

        {/* Interactive Scroll Timeline Container */}
        <div ref={timelineRef} className="relative w-full max-w-5xl">
          {/* 1. Empty Tube (Hollow Track Stroke - thick bold matching circles) */}
          <div
            className="absolute left-[28px] sm:left-[32px] top-8 bottom-8 w-[8px] sm:w-[10px] -translate-x-1/2 rounded-full border-2 border-zinc-300 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900/40 transition-colors"
            aria-hidden="true"
          />

          {/* 2. Liquid Filling Tube (Active Clean Flat Orange Pouring Line - No Glow) */}
          <div
            className="absolute left-[28px] sm:left-[32px] top-8 w-[8px] sm:w-[10px] -translate-x-1/2 bg-[#F05423] rounded-full will-change-[height]"
            style={{
              height: `${fillHeight}px`,
              transition: "height 75ms linear",
            }}
            aria-hidden="true"
          />

          {/* Steps List - Cohesive Balanced Grid aligned with Figma */}
          <div className="flex flex-col gap-20 sm:gap-28 lg:gap-36">
            {STEPS.map((step, index) => {
              const active = activeSteps[index];

              return (
                <div
                  key={step.number}
                  ref={(el) => {
                    stepRefs.current[index] = el;
                  }}
                  className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 sm:gap-10 lg:gap-14 transition-all duration-300"
                >
                  {/* Left Group: Number Circle + Title & Description */}
                  <div className="flex items-start gap-5 sm:gap-8 flex-1 max-w-xl">
                    {/* Number Circle Badge (Clean Solid Fill - No Glow) */}
                    <div
                      className={`relative z-10 flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all duration-300 ease-out shadow-none ${active
                          ? "border-[6px] sm:border-[8px] border-[#F05423] bg-white dark:bg-black font-black text-xl sm:text-2xl text-zinc-950 dark:text-zinc-50 scale-105"
                          : "border-[4px] sm:border-[5px] border-zinc-300 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950 font-bold text-lg sm:text-xl text-zinc-400 dark:text-zinc-600 scale-95"
                        }`}
                    >
                      {step.number}
                    </div>

                    {/* Title & Description */}
                    <div className="flex-1 pt-1.5 sm:pt-2">
                      <h3
                        className={`text-2xl sm:text-3xl lg:text-[32px] font-bold tracking-tight transition-colors duration-300 ${active
                            ? "text-zinc-900 dark:text-zinc-50"
                            : "text-zinc-600 dark:text-zinc-400"
                          }`}
                      >
                        {step.title}
                      </h3>
                      <p className="mt-3 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed max-w-sm sm:max-w-md">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Right: Prominent Mockup Image (Scaled Up to Match Figma) */}
                  <div
                    className={`ml-19 lg:ml-0 flex-shrink-0 w-[calc(100%-4.75rem)] max-w-[340px] sm:max-w-[420px] lg:w-[460px] xl:w-[500px] aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800 transition-all duration-300 ${active
                        ? "shadow-xl scale-100 opacity-100 bg-zinc-50 dark:bg-zinc-900"
                        : "shadow-md scale-[0.98] opacity-85 bg-zinc-100 dark:bg-zinc-950"
                      }`}
                  >
                    <Image
                      src={step.image}
                      alt={`${step.title} preview`}
                      width={600}
                      height={450}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
