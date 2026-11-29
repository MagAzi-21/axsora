"use client";

import Image from "next/image";
import { useState } from "react";

const PALETTE = [
  { name: "Orange", hex: "#F05423" },
  { name: "Charcoal", hex: "#18181B" },
  { name: "Rose", hex: "#E11D48" },
  { name: "Emerald", hex: "#059669" },
];

export function CustomizerSection() {
  const [selectedColor, setSelectedColor] = useState(PALETTE[0].hex);
  const [showPhotos, setShowPhotos] = useState(true);
  const [compactLayout, setCompactLayout] = useState(false);

  return (
    <section
      id="customizer"
      className="w-full bg-white dark:bg-black py-16 sm:py-24 border-t border-zinc-200 dark:border-zinc-800 transition-colors"
    >
      <div className="w-full px-6 sm:px-12 lg:px-20">
        {/* Main Card Container */}
        <div className="w-full rounded-2xl sm:rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-950/60 p-8 sm:p-12 lg:p-16 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Text Content */}
            <div className="lg:col-span-5 xl:col-span-6 max-w-xl">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                Match Your Place.
              </h2>
              <p className="mt-4 sm:mt-6 text-base sm:text-lg lg:text-xl text-zinc-700 dark:text-zinc-300 font-normal leading-relaxed">
                Your menu shouldn&apos;t look like everyone else&apos;s. Add your
                logo, pick your colors and set up your categories so guests see
                your restaurant, not our software.
              </p>
            </div>

            {/* Right: Axsora Menu Customizer Mockup Card */}
            <div className="lg:col-span-7 xl:col-span-6 w-full">
              <div className="w-full bg-[#161618] border border-zinc-800 rounded-2xl p-6 sm:p-8 text-white shadow-xl">
                {/* Header Bar */}
                <div className="flex items-center justify-between pb-5 border-b border-zinc-800/80">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                    <span className="ml-2 text-xs font-mono text-zinc-400 font-medium">
                      Axsora Menu Customizer
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                    Live Preview
                  </span>
                </div>

                {/* Main Control Panel Columns */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 items-start">
                  {/* Column 1: Colors & Accent Slider */}
                  <div className="flex flex-col gap-3">
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                      Colors
                    </label>
                    <div className="flex items-center gap-2">
                      {PALETTE.map((c) => (
                        <button
                          key={c.hex}
                          type="button"
                          onClick={() => setSelectedColor(c.hex)}
                          className={`w-6 h-6 rounded-md transition-transform ${selectedColor === c.hex
                              ? "scale-110 ring-2 ring-white ring-offset-2 ring-offset-[#161618]"
                              : "opacity-80 hover:opacity-100"
                            }`}
                          style={{ backgroundColor: c.hex }}
                          title={c.name}
                        />
                      ))}
                    </div>

                    {/* Accent Color Bar / Slider Preview */}
                    <div className="mt-3">
                      <span className="text-[11px] text-zinc-500 block mb-1">
                        Primary Tone
                      </span>
                      <div
                        className="h-7 w-full rounded-md transition-colors flex items-center px-3"
                        style={{ backgroundColor: selectedColor }}
                      >
                        <span className="text-[11px] font-mono text-white/90 font-bold">
                          {selectedColor}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Column 2: Logo Brand Preview */}
                  <div className="flex flex-col gap-3">
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                      Logo
                    </label>
                    <div className="h-20 w-full rounded-md bg-[#0F0F10] border border-zinc-800 flex items-center justify-center p-3">
                      <Image
                        src="/darkmode-logo.png"
                        alt="Axsora Brand Logo"
                        width={90}
                        height={28}
                        className="h-6 w-auto object-contain"
                      />
                    </div>
                    <span className="text-[11px] text-zinc-500 text-center">
                      restaurant_logo.png
                    </span>
                  </div>

                  {/* Column 3: Live Menu Skeleton Preview */}
                  <div className="flex flex-col gap-3">
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                      Menu
                    </label>
                    <div className="w-full rounded-md bg-[#0F0F10] border border-zinc-800 p-3 flex flex-col gap-2">
                      {/* Simulated Menu Header */}
                      <div
                        className="h-2.5 w-1/2 rounded transition-colors"
                        style={{ backgroundColor: selectedColor }}
                      />
                      {/* Simulated Menu Items */}
                      <div className="h-1.5 w-full bg-zinc-800 rounded mt-1" />
                      <div className="h-1.5 w-4/5 bg-zinc-800 rounded" />
                      <div className="h-1.5 w-2/3 bg-zinc-800 rounded" />
                      <div
                        className="h-3 w-1/3 rounded-sm mt-1 transition-colors"
                        style={{ backgroundColor: selectedColor }}
                      />
                    </div>
                  </div>
                </div>

                {/* Bottom Sliders & Toggle Switches */}
                <div className="mt-6 pt-5 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                  {/* Toggle 1: Dish Photos */}
                  <div className="w-full sm:w-auto flex items-center justify-between sm:justify-start gap-3">
                    <span className="text-xs text-zinc-400">Dish Photos</span>
                    <button
                      type="button"
                      onClick={() => setShowPhotos(!showPhotos)}
                      className="w-10 h-5 rounded-full p-0.5 transition-colors cursor-pointer"
                      style={{
                        backgroundColor: showPhotos ? selectedColor : "#27272A",
                      }}
                    >
                      <div
                        className={`w-4 h-4 rounded-full bg-white transition-transform ${showPhotos ? "translate-x-5" : "translate-x-0"
                          }`}
                      />
                    </button>
                  </div>

                  {/* Toggle 2: Compact Category Layout */}
                  <div className="w-full sm:w-auto flex items-center justify-between sm:justify-start gap-3">
                    <span className="text-xs text-zinc-400">Category Badges</span>
                    <button
                      type="button"
                      onClick={() => setCompactLayout(!compactLayout)}
                      className="w-10 h-5 rounded-full p-0.5 transition-colors cursor-pointer"
                      style={{
                        backgroundColor: compactLayout ? selectedColor : "#27272A",
                      }}
                    >
                      <div
                        className={`w-4 h-4 rounded-full bg-white transition-transform ${compactLayout ? "translate-x-5" : "translate-x-0"
                          }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Closing Callout: Highnote-inspired Stacked Headline */}
        <div className="mt-14 sm:mt-20 lg:mt-24 space-y-2 sm:space-y-3">
          {/* Line 1: Serve More [Tables.] */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.15]">
            Serve More{" "}
            <span className="inline-block bg-[#F05423] text-zinc-950 px-2 sm:px-3.5 py-0.5 rounded-lg sm:rounded-xl">
              Tables.
            </span>
          </h2>

          {/* Line 2: Save More [Time.] */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.15]">
            Save More{" "}
            <span className="inline-block bg-[#F05423] text-zinc-950 px-2 sm:px-3.5 py-0.5 rounded-lg sm:rounded-xl">
              Time.
            </span>
          </h2>

          {/* Line 3: Run With Axsora. */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.15]">
            Run With <span className="text-[#F05423]">Axsora.</span>
          </h2>
        </div>
      </div>
    </section>
  );
}
