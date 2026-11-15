import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function AboutSection() {
  return (
    <section
      id="about"
      className="w-full border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black transition-colors"
    >
      <div className="w-full px-6 sm:px-12 lg:px-20 py-20 lg:py-28">
        {/* Heading & Intro */}
        <div className="max-w-2xl mb-16 sm:mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            About Axsora
          </h2>
          <p className="mt-4 text-lg sm:text-xl text-zinc-700 dark:text-zinc-300 leading-relaxed font-normal">
            We help restaurants replace clunky paper menus with something fast,
            visual, and easy to update anytime.
          </p>
        </div>

        {/* 3 Feature Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3">
          {/* Feature 1 */}
          <div className="pr-0 md:pr-8 lg:pr-12 pb-10 md:pb-0 border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800">
            <div className="h-20 sm:h-24 w-auto flex items-center">
              <Image
                src="/qrscan.png"
                alt="Scan instantly QR code"
                width={120}
                height={160}
                className="h-full w-auto object-contain"
              />
            </div>
            <h3 className="mt-6 text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              Scan instantly.
            </h3>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-sm">
              Guests point their camera at the QR code and your menu opens right
              away. No apps to download, no heavy PDFs to load, and no broken
              links.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="py-10 md:py-0 px-0 md:px-8 lg:px-12 border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800">
            <div className="h-20 sm:h-24 w-auto flex items-center">
              <Image
                src="/price-tag.png"
                alt="Edit prices anytime"
                width={120}
                height={160}
                className="h-full w-auto object-contain"
              />
            </div>
            <h3 className="mt-6 text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              Edit anytime.
            </h3>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-sm">
              Update your menu from your phone and it goes live across every table
              immediately.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="pt-10 md:pt-0 pl-0 md:pl-8 lg:pl-12">
            <div className="h-20 sm:h-24 w-auto flex items-center">
              <Image
                src="/menu-food.png"
                alt="Boost sales with dish photos"
                width={120}
                height={160}
                className="h-full w-auto object-contain"
              />
            </div>
            <h3 className="mt-6 text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              Boost sales.
            </h3>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-sm">
              Crisp dish photos, clear descriptions, and easy browsing help hungry
              guests decide faster.
            </p>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 sm:mt-24 pt-4">
          <Link
            href="/signup"
            className="group inline-flex items-center gap-2 text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-50 hover:text-[#F05423] dark:hover:text-[#F05423] underline underline-offset-4 transition-colors"
          >
            <span>Take Your First Step Today</span>
            <ArrowUpRight className="w-6 h-6 stroke-[3] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
