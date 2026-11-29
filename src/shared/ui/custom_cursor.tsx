"use client";

import { useEffect, useRef, useState } from "react";

/**
 * CustomCursor
 * Features:
 * 1. Hardware-accelerated Axsora primary orange (#F05423) cursor arrow
 * 2. 2 bold, wide concentric trailing rings (outer ring + inner ring) + center dot
 * 3. Fluid multi-stage physics while moving
 * 4. Jitter-tolerant Heartbeat pulse animation ("jump like heart one ring after another") when cursor pauses
 * 5. Interactive hover scaling on buttons/links and tactile click compression
 * 6. Desktop-only activation (preserves natural mobile touch)
 */
export function CustomCursor() {
  const outerRingRef = useRef<HTMLDivElement>(null);
  const innerRingRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const stationaryTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [isDesktop, setIsDesktop] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isStationary, setIsStationary] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    setIsDesktop(mediaQuery.matches);

    const handleMediaChange = (e: MediaQueryListEvent) => {
      setIsDesktop(e.matches);
    };
    mediaQuery.addEventListener("change", handleMediaChange);

    if (!mediaQuery.matches) return;

    let mouseX = -100;
    let mouseY = -100;
    let lastRegisteredX = -100;
    let lastRegisteredY = -100;

    let outerX = -100;
    let outerY = -100;
    let innerX = -100;
    let innerY = -100;

    let animId: number;

    const lerp = (start: number, end: number, factor: number) => {
      return start + (end - start) * factor;
    };

    const animate = () => {
      // Inner ring follows fast
      innerX = lerp(innerX, mouseX, 0.32);
      innerY = lerp(innerY, mouseY, 0.32);

      // Outer ring follows with smooth fluid drag
      outerX = lerp(outerX, mouseX, 0.18);
      outerY = lerp(outerY, mouseY, 0.18);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      if (innerRingRef.current) {
        innerRingRef.current.style.transform = `translate3d(${innerX}px, ${innerY}px, 0)`;
      }
      if (outerRingRef.current) {
        outerRingRef.current.style.transform = `translate3d(${outerX}px, ${outerY}px, 0)`;
      }

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) setIsVisible(true);

      // Calculate distance to filter out mouse hardware micro-jitter
      const moveDistance = Math.hypot(e.clientX - lastRegisteredX, e.clientY - lastRegisteredY);

      if (moveDistance > 3) {
        lastRegisteredX = e.clientX;
        lastRegisteredY = e.clientY;

        // Reset stationary state during active movement
        setIsStationary(false);
        if (stationaryTimeoutRef.current) {
          clearTimeout(stationaryTimeoutRef.current);
        }

        // When mouse pauses for 180ms, trigger heartbeat ripple
        stationaryTimeoutRef.current = setTimeout(() => {
          setIsStationary(true);
        }, 180);
      }

      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = Boolean(
          target.closest(
            'a, button, [role="button"], input, select, textarea, label, [data-clickable="true"]'
          )
        );
        setIsHovered(interactive);
      }
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);
    const handleMouseLeave = () => {
      setIsVisible(false);
      setIsStationary(false);
      if (stationaryTimeoutRef.current) clearTimeout(stationaryTimeoutRef.current);
    };
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      mediaQuery.removeEventListener("change", handleMediaChange);
      cancelAnimationFrame(animId);
      if (stationaryTimeoutRef.current) clearTimeout(stationaryTimeoutRef.current);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [isVisible]);

  const cursorSvg =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 24 24' fill='none'%3E%3Cpath d='M3 3L10.07 20.97L13.58 13.58L20.97 10.07L3 3Z' fill='%23F05423' stroke='%23FFFFFF' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E";

  return (
    <>
      {/* Native Zero-Lag Hardware-Accelerated Arrow Cursor + Heartbeat Keyframes */}
      <style
        id="axsora-custom-cursor-style"
        dangerouslySetInnerHTML={{
          __html: `
            @media (hover: hover) and (pointer: fine) {
              html, body, div, section, main, header, footer, p, span, h1, h2, h3, h4, h5, h6 {
                cursor: url("${cursorSvg}") 3 3, auto;
              }
              a, button, [role="button"], label, select, summary {
                cursor: url("${cursorSvg}") 3 3, pointer !important;
              }
            }

            /* Heartbeat beat 1: Inner ring pumps first (lub-dub) */
            @keyframes heartbeat-inner {
              0%, 100% {
                transform: scale(1);
                opacity: 0.9;
              }
              12% {
                transform: scale(1.35);
                opacity: 1;
              }
              24% {
                transform: scale(0.95);
                opacity: 0.75;
              }
              36% {
                transform: scale(1.22);
                opacity: 1;
              }
              50% {
                transform: scale(1);
                opacity: 0.9;
              }
            }

            /* Heartbeat beat 2: Outer ring ripples out right after the inner ring */
            @keyframes heartbeat-outer {
              0%, 100% {
                transform: scale(1);
                opacity: 0.65;
              }
              18% {
                transform: scale(1.48);
                opacity: 1;
              }
              30% {
                transform: scale(0.92);
                opacity: 0.5;
              }
              44% {
                transform: scale(1.30);
                opacity: 0.95;
              }
              60% {
                transform: scale(1);
                opacity: 0.65;
              }
            }

            /* Center dot rhythmic heart pulse */
            @keyframes heartbeat-dot {
              0%, 100% {
                transform: scale(1);
              }
              12% {
                transform: scale(1.35);
              }
              24% {
                transform: scale(0.9);
              }
              36% {
                transform: scale(1.2);
              }
              50% {
                transform: scale(1);
              }
            }

            .pulse-heart-inner {
              animation: heartbeat-inner 1.25s ease-in-out infinite;
            }

            .pulse-heart-outer {
              animation: heartbeat-outer 1.25s ease-in-out infinite;
            }

            .pulse-heart-dot {
              animation: heartbeat-dot 1.25s ease-in-out infinite;
            }
          `,
        }}
      />

      {/* 2 Concentric Trailing Rings + Center Dot (Desktop Only) */}
      {isDesktop && (
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-300 ${isVisible ? "opacity-100" : "opacity-0"
            }`}
        >
          {/* Outer Ring (Wide & Bold 2.5px) */}
          <div
            ref={outerRingRef}
            className="absolute top-0 left-0 -ml-[24px] -mt-[24px] will-change-transform"
          >
            <div
              className={`w-[48px] h-[48px] rounded-full border-[2.5px] border-[#F05423] ease-out ${isStationary
                  ? "pulse-heart-outer"
                  : isHovered
                    ? "scale-125 bg-[#F05423]/10 transition-transform duration-200"
                    : isClicked
                      ? "scale-75 transition-transform duration-100"
                      : "scale-100 transition-transform duration-200"
                }`}
            />
          </div>

          {/* Inner Ring (Bold 2.5px) */}
          <div
            ref={innerRingRef}
            className="absolute top-0 left-0 -ml-[14px] -mt-[14px] will-change-transform"
          >
            <div
              className={`w-[28px] h-[28px] rounded-full border-[2.5px] border-[#F05423] ease-out ${isStationary
                  ? "pulse-heart-inner"
                  : isHovered
                    ? "scale-115 transition-transform duration-150"
                    : isClicked
                      ? "scale-70 transition-transform duration-100"
                      : "scale-100 transition-transform duration-150"
                }`}
            />
          </div>

          {/* Center Dot (Bold 8px) */}
          <div
            ref={dotRef}
            className="absolute top-0 left-0 -ml-[4px] -mt-[4px] will-change-transform"
          >
            <div
              className={`w-[8px] h-[8px] rounded-full bg-[#F05423] shadow-xs ${isStationary
                  ? "pulse-heart-dot"
                  : isHovered
                    ? "scale-125 transition-transform duration-100"
                    : isClicked
                      ? "scale-50 transition-transform duration-100"
                      : "scale-100 transition-transform duration-100"
                }`}
            />
          </div>
        </div>
      )}
    </>
  );
}
