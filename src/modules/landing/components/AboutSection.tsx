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
        {/* Header: Title & Subtitle */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            About Axsora
          </h2>
          <p className="mt-4 sm:mt-6 text-lg sm:text-xl text-zinc-800 dark:text-zinc-300 font-normal leading-relaxed">
            We help restaurants replace clunky paper menus with something fast,
            visual, and easy to update anytime.
          </p>
        </div>

        {/* Continuous Border Grid */}
        <div className="w-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black">
          {/* Row 1: The 3 Features in Grid Cells */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-zinc-200 dark:divide-zinc-800 border-b border-zinc-200 dark:border-zinc-800">
            {/* Cell 1: Scan instantly */}
            <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-between hover:bg-zinc-50/60 dark:hover:bg-zinc-900/40 transition-colors">
              <div>
                <div className="h-24 w-auto flex items-center">
                  <Image
                    src="/qrscan.png"
                    alt="Scan instantly QR code"
                    width={120}
                    height={160}
                    className="h-full w-auto object-contain"
                  />
                </div>
                <h3 className="mt-8 text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                  Scan instantly.
                </h3>
                <p className="mt-4 text-base text-zinc-700 dark:text-zinc-400 leading-relaxed">
                  Guests point their camera at the QR code and your menu opens
                  right away. No apps to download, no heavy PDFs to load, and no
                  broken links.
                </p>
              </div>
            </div>

            {/* Cell 2: Edit anytime */}
            <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-between hover:bg-zinc-50/60 dark:hover:bg-zinc-900/40 transition-colors">
              <div>
                <div className="h-24 w-auto flex items-center">
                  <Image
                    src="/price-tag.png"
                    alt="Edit prices anytime"
                    width={120}
                    height={160}
                    className="h-full w-auto object-contain"
                  />
                </div>
                <h3 className="mt-8 text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                  Edit anytime.
                </h3>
                <p className="mt-4 text-base text-zinc-700 dark:text-zinc-400 leading-relaxed">
                  Update your menu from your phone and it goes live across every
                  table immediately.
                </p>
              </div>
            </div>

            {/* Cell 3: Boost sales */}
            <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-between hover:bg-zinc-50/60 dark:hover:bg-zinc-900/40 transition-colors">
              <div>
                <div className="h-24 w-auto flex items-center">
                  <Image
                    src="/menu-food.png"
                    alt="Boost sales with dish photos"
                    width={120}
                    height={160}
                    className="h-full w-auto object-contain"
                  />
                </div>
                <h3 className="mt-8 text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                  Boost sales.
                </h3>
                <p className="mt-4 text-base text-zinc-700 dark:text-zinc-400 leading-relaxed">
                  Crisp dish photos, clear descriptions, and easy browsing help
                  hungry guests decide faster.
                </p>
              </div>
            </div>
          </div>

          {/* Row 2: Full-Line Link Box */}
          <Link
            href="/signup"
            className="group flex items-center justify-between w-full p-8 sm:p-10 lg:p-12 hover:bg-zinc-50/80 dark:hover:bg-zinc-900/50 transition-colors"
          >
            <span className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-50 underline underline-offset-4 group-hover:text-[#F05423] dark:group-hover:text-[#F05423] transition-colors">
              Take Your First Step Today
            </span>
            <ArrowUpRight className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.5] text-zinc-900 dark:text-zinc-50 group-hover:text-[#F05423] dark:group-hover:text-[#F05423] transition-transform group-hover:translate-x-1.5 group-hover:-translate-y-1.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
