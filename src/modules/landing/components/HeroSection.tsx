import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/shared/ui/button";

export function HeroSection() {
  return (
    <section className="w-full bg-white dark:bg-black transition-colors">
      <div className="w-full flex flex-col lg:flex-row min-h-[calc(100vh-80px)]">
        {/* Left Column: Headline, Copy, CTAs */}
        <div className="flex-1 flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-16 lg:py-24 border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800">
          <div className="max-w-xl">
            <h1 className="tracking-tight text-zinc-900 dark:text-zinc-50">
              <span className="block text-4xl sm:text-5xl lg:text-6xl font-light text-zinc-900 dark:text-zinc-100 leading-tight">
                Welcome to
              </span>
              <span className="block text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-[#F05423] leading-none mt-1 sm:mt-2 tracking-tight">
                Axsora
              </span>
            </h1>

            <p className="mt-8 text-lg sm:text-xl text-zinc-800 dark:text-zinc-300 font-normal leading-relaxed">
              A digital menu where one scan shows your dishes clearly on any phone
              and you can edit prices anytime.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6 sm:gap-8">
              <Button
                variant="dark"
                size="xl"
                asChild
                className="bg-[#18181B] hover:bg-black text-white px-7 py-3.5 h-13 rounded-lg font-medium text-base shadow-sm"
              >
                <Link href="/signup">Start For Free</Link>
              </Button>

              <Link
                href="#how-it-works"
                className="group text-base font-semibold text-zinc-900 dark:text-zinc-100 hover:text-[#F05423] dark:hover:text-[#F05423] underline underline-offset-4 flex items-center gap-1.5 transition-colors"
              >
                <span>Learn More How It Works</span>
                <ArrowUpRight className="w-5 h-5 stroke-[2.5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Image - centered on mobile, starts at vertical dividing line on desktop */}
        <div className="flex items-center justify-center lg:justify-start py-8 sm:py-12 lg:py-16 px-6 sm:px-10 lg:pl-0 lg:pr-16 lg:w-[48%] xl:w-[46%] 2xl:w-[44%]">
          <div className="w-full overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm bg-white dark:bg-zinc-900">
            <Image
              src="/ui/axsora-hero.jpg"
              alt="Restaurant table with Axsora digital QR menu stand and guest viewing menu on smartphone"
              width={1400}
              height={900}
              priority
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
