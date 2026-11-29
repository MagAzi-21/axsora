import Image from "next/image";
import Link from "next/link";

interface FooterLink {
  label: string;
  href: string;
}

interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "Live Demo", href: "#customizer" },
      { label: "Pricing", href: "/signup" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "#about" },
      { label: "Contact Us", href: "mailto:hello@axsora.com" },
      { label: "FAQ", href: "#faq" },
      { label: "Sign Up", href: "/signup" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
    ],
  },
];

export function FooterSection() {
  return (
    <footer className="w-full bg-[#F05423] text-zinc-950">
      <div className="w-full px-6 sm:px-12 lg:px-20 max-w-7xl mx-auto pt-16 sm:pt-20 lg:pt-24 pb-10 sm:pb-14">
        {/* Top CTA Headline */}
        <div className="max-w-3xl">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-950 leading-tight">
            Put your menu on every table.
          </h2>
          <p className="mt-4 sm:mt-5 text-base sm:text-lg lg:text-xl text-zinc-950/90 font-normal leading-relaxed max-w-2xl">
            Set up your digital menu in minutes. Update prices and dishes anytime
            from your phone.
          </p>
        </div>

        {/* Horizontal Rule */}
        <div className="my-12 sm:my-16 border-t border-zinc-950/80" />

        {/* Middle Brand & Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Brand Blurb */}
          <div className="md:col-span-5 lg:col-span-5">
            <Link
              href="/"
              className="inline-block text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950"
            >
              Axsora
            </Link>
            <p className="mt-3 text-base sm:text-lg text-zinc-950/90 max-w-xs leading-relaxed">
              Digital menus made simple for restaurants.
            </p>
          </div>

          {/* Right Link Columns */}
          <div className="md:col-span-7 lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading}>
                <h3 className="text-base font-bold text-zinc-950 mb-4">
                  {column.heading}
                </h3>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm sm:text-base text-zinc-950/90 hover:text-zinc-950 hover:underline underline-offset-4 transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Copyright & Social Icons Row */}
        <div className="mt-14 sm:mt-20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-zinc-950/90">
            © 2026 Axsora. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <Link
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Axsora on Instagram"
              className="text-zinc-950 hover:opacity-75 transition-opacity"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </Link>

            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Axsora on LinkedIn"
              className="text-zinc-950 hover:opacity-75 transition-opacity"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </Link>

            <Link
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Axsora on Facebook"
              className="text-zinc-950 hover:opacity-75 transition-opacity"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Giant Brand Wordmark + Attribution */}
        <div className="mt-4 sm:mt-6 relative">
          <div className="w-full">
            <Image
              src="/main-logo.png"
              alt="Axsora"
              width={1400}
              height={420}
              className="w-full h-auto object-contain select-none"
            />
          </div>
          <p className="mt-2 sm:mt-0 sm:text-right text-xs sm:text-sm text-zinc-950">
            by <span className="font-bold">Qehas</span>, Powered by{" "}
            <span className="font-bold">
              AXX<span className="inline-block -translate-y-[0.1em]">፩</span>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
