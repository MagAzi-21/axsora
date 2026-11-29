"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { Button, buttonVariants } from "@/shared/ui/button";
import { cn } from "@/shared/ui/cn";

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("axsora-theme-change", callback);
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", callback);
  return () => {
    window.removeEventListener("axsora-theme-change", callback);
    media.removeEventListener("change", callback);
  };
}

function getSnapshot(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot(): boolean {
  return false;
}

export function Navbar() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleDarkMode = () => {
    const isCurrentlyDark = document.documentElement.classList.contains("dark");
    if (isCurrentlyDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("axsora-theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("axsora-theme", "dark");
    }
    window.dispatchEvent(new Event("axsora-theme-change"));
  };

  return (
    <header className="w-full border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black transition-colors sticky top-0 z-50">
      <div className="w-full px-6 sm:px-10 lg:px-16 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={() => setIsMenuOpen(false)}
          className="flex items-center gap-2"
        >
          <Image
            src={isDark ? "/darkmode-logo.png" : "/main-logo.png"}
            alt="Axsora"
            width={140}
            height={44}
            className="h-9 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop Right Navigation */}
        <div className="hidden sm:flex items-center gap-6 sm:gap-8">
          <Link
            href="/login"
            className="text-base font-medium text-zinc-900 dark:text-zinc-100 hover:text-black dark:hover:text-white transition-colors"
          >
            Sign In
          </Link>

          <Link
            href="/signup"
            className={cn(
              buttonVariants({ variant: "orange" }),
              "text-base px-5 py-2 h-10 rounded-lg"
            )}
          >
            Sign Up
          </Link>

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleDarkMode}
            aria-label="Toggle theme"
            className="text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full w-9 h-9"
          >
            {isDark ? (
              <Sun className="w-5 h-5 text-zinc-100" />
            ) : (
              <Moon className="w-5 h-5 text-zinc-900 stroke-[2]" />
            )}
          </Button>
        </div>

        {/* Mobile Menu Trigger */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          className="sm:hidden text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg w-10 h-10"
        >
          {isMenuOpen ? (
            <X className="w-6 h-6 stroke-[2]" />
          ) : (
            <Menu className="w-6 h-6 stroke-[2]" />
          )}
        </Button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="sm:hidden absolute inset-x-0 top-full bg-white dark:bg-black border-b border-zinc-200 dark:border-zinc-800 shadow-lg px-6 pt-5 pb-6 flex flex-col gap-4">
          <div className="flex items-center justify-between py-2">
            <span className="text-base font-normal text-zinc-500 dark:text-zinc-400">
              Theme
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleDarkMode}
              aria-label="Toggle theme"
              className="text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full w-9 h-9"
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-zinc-100" />
              ) : (
                <Moon className="w-5 h-5 text-zinc-900 stroke-[2]" />
              )}
            </Button>
          </div>

          <Link
            href="/login"
            onClick={() => setIsMenuOpen(false)}
            className="w-full py-2.5 text-center text-base font-medium text-zinc-900 dark:text-zinc-100 hover:text-black dark:hover:text-white transition-colors"
          >
            Sign In
          </Link>

          <Link
            href="/signup"
            onClick={() => setIsMenuOpen(false)}
            className={cn(
              buttonVariants({ variant: "orange" }),
              "w-full h-12 rounded-lg text-base font-medium"
            )}
          >
            Sign Up
          </Link>
        </div>
      )}
    </header>
  );
}
