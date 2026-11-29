"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { QrCode, RefreshCw, Camera, EyeOff } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Checkbox } from "@/shared/ui/checkbox";

export function FeaturesSection() {
  const router = useRouter();
  const [restaurantName, setRestaurantName] = useState("");
  const [email, setEmail] = useState("");
  const [accepted, setAccepted] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (restaurantName) params.set("restaurant", restaurantName);
    if (email) params.set("email", email);
    router.push(`/signup?${params.toString()}`);
  };

  return (
    <section
      id="features"
      className="w-full border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black transition-colors"
    >
      <div className="w-full px-6 sm:px-12 lg:px-20 py-20 lg:py-28">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Run Digital Menus
          </h2>
          <p className="mt-4 sm:mt-6 text-lg sm:text-xl text-zinc-800 dark:text-zinc-300 font-normal leading-relaxed">
            Simple tools to run your restaurant menu without the usual headaches.
          </p>
        </div>

        {/* 2-Column Section Layout: Continuous 2x2 Grid on Left, Fast Signup Card on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Unified 2x2 Features Grid with Continuous Cross Dividing Lines */}
          <div className="lg:col-span-7 xl:col-span-8 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black grid grid-cols-1 sm:grid-cols-2 sm:grid-rows-2">
            {/* Cell 1: Top-Left (Table QR Codes) */}
            <div className="p-8 sm:p-10 border-b border-zinc-200 dark:border-zinc-800 sm:border-r flex flex-col justify-start hover:bg-zinc-50/60 dark:hover:bg-zinc-900/40 transition-colors">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-md bg-zinc-100 dark:bg-zinc-800/80 flex items-center justify-center mb-6">
                <QrCode className="h-5 w-5 text-zinc-900 dark:text-zinc-100 stroke-[1.8]" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#F05423]">
                Table QR Codes
              </h3>
              <p className="mt-3 text-base text-zinc-700 dark:text-zinc-400 leading-relaxed">
                Print a code for each table. Guests scan it with their phone and
                your menu opens right away.
              </p>
            </div>

            {/* Cell 2: Top-Right (Instant Updates) */}
            <div className="p-8 sm:p-10 border-b border-zinc-200 dark:border-zinc-800 flex flex-col justify-start hover:bg-zinc-50/60 dark:hover:bg-zinc-900/40 transition-colors">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-md bg-zinc-100 dark:bg-zinc-800/80 flex items-center justify-center mb-6">
                <RefreshCw className="h-5 w-5 text-zinc-900 dark:text-zinc-100 stroke-[1.8]" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#F05423]">
                Instant Updates
              </h3>
              <p className="mt-3 text-base text-zinc-700 dark:text-zinc-400 leading-relaxed">
                Run out of dishes or need to change a price? Fix it on your phone
                and every table sees it immediately.
              </p>
            </div>

            {/* Cell 3: Bottom-Left (Food Photos) */}
            <div className="p-8 sm:p-10 border-b sm:border-b-0 sm:border-r border-zinc-200 dark:border-zinc-800 flex flex-col justify-start hover:bg-zinc-50/60 dark:hover:bg-zinc-900/40 transition-colors">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-md bg-zinc-100 dark:bg-zinc-800/80 flex items-center justify-center mb-6">
                <Camera className="h-5 w-5 text-zinc-900 dark:text-zinc-100 stroke-[1.8]" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#F05423]">
                Food Photos
              </h3>
              <p className="mt-3 text-base text-zinc-700 dark:text-zinc-400 leading-relaxed">
                Add real pictures of your dishes so guests know what they are
                ordering before the waiter arrives.
              </p>
            </div>

            {/* Cell 4: Bottom-Right (Sold Out Dishes) */}
            <div className="p-8 sm:p-10 flex flex-col justify-start hover:bg-zinc-50/60 dark:hover:bg-zinc-900/40 transition-colors">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-md bg-zinc-100 dark:bg-zinc-800/80 flex items-center justify-center mb-6">
                <EyeOff className="h-5 w-5 text-zinc-900 dark:text-zinc-100 stroke-[1.8]" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#F05423]">
                Sold Out Dishes
              </h3>
              <p className="mt-3 text-base text-zinc-700 dark:text-zinc-400 leading-relaxed">
                Hide items when the kitchen runs out and bring them back tomorrow
                with a single tap.
              </p>
            </div>
          </div>

          {/* Right: Fast Signup "Set up your menu" Card */}
          <div className="lg:col-span-5 xl:col-span-4 bg-[#E5E5E5] dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-8 sm:p-10 flex flex-col justify-center shadow-sm">
            <div>
              {/* Card Brand Header */}
              <div className="flex items-center">
                <Image
                  src="/main-logo.png"
                  alt="Axsora"
                  width={110}
                  height={34}
                  className="h-8 w-auto object-contain dark:hidden"
                />
                <Image
                  src="/darkmode-logo.png"
                  alt="Axsora"
                  width={110}
                  height={34}
                  className="h-8 w-auto object-contain hidden dark:block"
                />
              </div>

              <h3 className="mt-5 text-2xl sm:text-3xl font-bold text-[#F05423] tracking-tight">
                Set up your menu
              </h3>
              <p className="mt-2 text-sm sm:text-base text-zinc-800 dark:text-zinc-300 leading-relaxed">
                Create your restaurant account and build your first menu in minutes.
              </p>
            </div>

            {/* Quick Form */}
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
              <Input
                type="text"
                placeholder="Restaurant Name"
                value={restaurantName}
                onChange={(e) => setRestaurantName(e.target.value)}
                required
                className="bg-black text-white placeholder:text-zinc-400 h-12 rounded-none border-0 text-sm px-4 focus-visible:ring-1 focus-visible:ring-[#F05423]"
              />

              <Input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-black text-white placeholder:text-zinc-400 h-12 rounded-none border-0 text-sm px-4 focus-visible:ring-1 focus-visible:ring-[#F05423]"
              />

              <div className="flex items-start gap-2.5 mt-2">
                <Checkbox
                  checked={accepted}
                  onCheckedChange={setAccepted}
                  required
                  className="mt-0.5 rounded-none"
                />
                <span className="text-xs text-zinc-700 dark:text-zinc-300 leading-tight">
                  I accept the{" "}
                  <Link
                    href="/terms"
                    className="underline underline-offset-2 hover:text-zinc-900 dark:hover:text-white transition-colors"
                  >
                    terms of service
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    className="underline underline-offset-2 hover:text-zinc-900 dark:hover:text-white transition-colors"
                  >
                    privacy policy
                  </Link>
                  .
                </span>
              </div>

              <Button
                type="submit"
                variant="orange"
                className="w-full bg-[#F05423] hover:bg-[#DE4414] text-white font-bold h-12 rounded-none mt-3 text-base shadow-sm transition-colors cursor-pointer"
              >
                Create My Menu
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
