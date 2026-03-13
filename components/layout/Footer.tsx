"use client";

import Image from "next/image";
import Link from "next/link";
import { ASSETS } from "@/lib/constants";

const footerLinks = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border bg-black py-5 sm:py-6 md:py-8">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-4 pl-20 pr-20 sm:gap-5 md:flex-row md:justify-between">
        <p className="text-center text-sm text-gray-400 sm:text-base">
          © {year} Naveen. All rights reserved.
        </p>
        <nav className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8" aria-label="Footer navigation">
          {footerLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-sm font-medium text-gray-300 hover:text-white focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-6 sm:gap-8">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white transition-opacity hover:opacity-80 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            aria-label="Visit LinkedIn profile"
          >
            <Image
              src={ASSETS.social.linkedin}
              alt=""
              width={24}
              height={24}
              unoptimized
            />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white transition-opacity hover:opacity-80 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            aria-label="Visit GitHub profile"
          >
            <Image
              src={ASSETS.social.github}
              alt=""
              width={24}
              height={24}
              unoptimized
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
