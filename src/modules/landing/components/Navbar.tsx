"use client";

import Image from "next/image";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { Button } from "@/shared/ui/button";

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getSnapshot(): boolean {
  if (typeof document === "undefined") return false;
  return (
    document.documentElement.classList.contains("dark") ||
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
}

function getServerSnapshot(): boolean {
  return false;
}

export function Navbar() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleDarkMode = () => {
    const isCurrentlyDark = document.documentElement.classList.contains("dark");
    if (isCurrentlyDark) {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  };

  return (
    <header className="w-full border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black transition-colors sticky top-0 z-50">
      <div className="w-full px-6 sm:px-10 lg:px-16 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={isDark ? "/darkmode-logo.png" : "/main-logo.png"}
            alt="Axsora"
            width={140}
            height={44}
            className="h-9 w-auto object-contain"
            priority
          />
        </Link>

        {/* Right Navigation */}
        <div className="flex items-center gap-6 sm:gap-8">
          <Link
            href="/login"
            className="text-base font-medium text-zinc-900 dark:text-zinc-100 hover:text-black dark:hover:text-white transition-colors"
          >
            Sign In
          </Link>

          <Button
            variant="orange"
            asChild
            className="bg-[#F05423] hover:bg-[#DE4414] text-white text-base font-medium px-5 py-2 h-10 rounded-lg shadow-sm"
          >
            <Link href="/signup">Sign Up</Link>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
            className="text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full w-9 h-9"
          >
            {isDark ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5 stroke-[2]" />
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
