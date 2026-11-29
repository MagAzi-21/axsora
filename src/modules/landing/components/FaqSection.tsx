"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/shared/ui/cn";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Do my customers need to download an app to see the menu?",
    answer:
      "No. Guests simply point their phone camera at the QR code on the table and your menu opens instantly in their mobile browser—no app download or sign-in required.",
  },
  {
    question: "How fast can I change a price or hide a sold-out dish?",
    answer:
      "Changes happen in seconds. Edit any price, description, or availability toggle from your phone or laptop and every table sees the update immediately.",
  },
  {
    question: "Do I need to print new QR codes every time I update my menu?",
    answer:
      "Never. Your table QR codes stay the same permanently, even when you add seasonal dishes, adjust prices, or reorganize categories.",
  },
  {
    question: "Can I upload my existing PDF or Word menu?",
    answer:
      "You can use your existing menu as a reference to quickly build clean, mobile-friendly categories and items with photos, so guests never have to pinch-and-zoom a slow PDF.",
  },
  {
    question: "What if I run out of a dish during a busy shift?",
    answer:
      "With a single tap, you can mark a dish as sold out or hide it from the live menu—then bring it right back tomorrow when your kitchen restocks.",
  },
  {
    question: "Can I add my own logo and restaurant colors?",
    answer:
      "Yes. Upload your logo, choose your brand colors, and customize your menu layout so guests experience your restaurant's identity, not generic software.",
  },
  {
    question: "Do I need technical skills to set this up?",
    answer:
      "Not at all. If you can post a photo or edit a text message on your phone, you can set up and manage your entire Axsora menu in minutes.",
  },
  {
    question: "How do I get the QR codes onto my tables?",
    answer:
      "Once your menu is ready, download your high-resolution branded QR code directly from your dashboard and print it for table tents, stickers, or menu stands.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="w-full bg-white dark:bg-black py-20 sm:py-28 lg:py-32 border-t border-zinc-200 dark:border-zinc-800 transition-colors"
    >
      <div className="w-full px-6 sm:px-12 lg:px-20 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            FAQ
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-zinc-700 dark:text-zinc-300 font-normal">
            Learn More About Axsora
          </p>
        </div>

        {/* Accordion List */}
        <div className="w-full border-t border-zinc-200 dark:border-zinc-800">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;

            return (
              <div
                key={item.question}
                className="border-b border-zinc-200 dark:border-zinc-800"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full py-6 sm:py-7 flex items-center justify-between gap-6 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F05423] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-black rounded-sm"
                >
                  <span className="text-lg sm:text-xl lg:text-2xl font-normal text-zinc-900 dark:text-zinc-100 group-hover:text-[#F05423] dark:group-hover:text-[#F05423] transition-colors leading-snug">
                    {item.question}
                  </span>

                  <span
                    className={cn(
                      "flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-zinc-900 dark:border-zinc-100 flex items-center justify-center transition-colors duration-200",
                      isOpen && "border-[#F05423] dark:border-[#F05423]"
                    )}
                    aria-hidden="true"
                  >
                    <Plus
                      className={cn(
                        "w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5] text-[#F05423] transition-transform duration-300",
                        isOpen && "rotate-45"
                      )}
                    />
                  </span>
                </button>

                <div
                  id={panelId}
                  className={cn(
                    "grid transition-all duration-300 ease-out",
                    isOpen
                      ? "grid-rows-[1fr] opacity-100 pb-6 sm:pb-7"
                      : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl pr-12">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
