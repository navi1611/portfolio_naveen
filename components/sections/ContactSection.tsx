"use client";

import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { ASSETS } from "@/lib/constants";

export function ContactSection() {
  return (
    <Section
      variant="black"
      className="relative overflow-hidden pl-20 pr-20 pb-0 pt-6 sm:pt-8 md:pt-10"
      id="contact"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(ellipse 170px 128px at 50% 0%, rgba(0,200,83,0.05) 0%, transparent 100%)`,
        }}
      />
      <div className="relative z-10 mx-auto flex w-full max-w-[896px] flex-col items-center gap-4 text-center sm:gap-5 md:gap-6">
        <div className="flex flex-col items-center gap-3">
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-white uppercase sm:text-5xl md:text-6xl lg:text-[72px] lg:leading-[72px] lg:tracking-[-3.6px]">
            Let&apos;s <span className="text-primary">Connect.</span>
          </h2>
          <p className="max-w-md text-base font-light leading-7 text-gray-400 sm:text-lg">
            Available for innovative projects and collaborations.
          </p>
        </div>

        <form
          id="contact-form"
          className="flex w-full max-w-md flex-col gap-8 rounded-[48px] border border-border bg-surface p-6 sm:max-w-lg sm:p-8 md:max-w-xl md:p-[49px]"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
            <div className="flex flex-col gap-2 text-left">
              <label htmlFor="contact-name" className="text-xs font-semibold uppercase tracking-wider text-gray-300">
                Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                placeholder="e.g. John Doe"
                aria-required
                className="rounded-2xl border border-border-light bg-white/5 px-4 py-4 text-base text-white placeholder:text-gray-500 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 sm:px-5 sm:py-5"
              />
            </div>
            <div className="flex flex-col gap-2 text-left">
              <label htmlFor="contact-email" className="text-xs font-semibold uppercase tracking-wider text-gray-300">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                placeholder="e.g. john@example.com"
                aria-required
                className="rounded-2xl border border-border-light bg-white/5 px-4 py-4 text-base text-white placeholder:text-gray-500 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 sm:px-5 sm:py-5"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 text-left">
            <label htmlFor="contact-message" className="text-xs font-semibold uppercase tracking-wider text-gray-300">
              Your message
            </label>
            <textarea
              id="contact-message"
              placeholder="Describe your project or how you'd like to work together..."
              rows={5}
              aria-required
              className="resize-none rounded-2xl border border-border-light bg-white/5 px-4 py-4 pt-4 text-base leading-6 text-white placeholder:text-gray-500 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 sm:px-5 sm:pt-5"
            />
          </div>

          <div className="flex flex-col items-center gap-6 pt-2 sm:flex-row sm:justify-between sm:pt-6">
            <button
              type="submit"
              className="order-2 w-full min-h-[48px] rounded-full bg-primary px-16 py-5 text-sm font-extrabold uppercase tracking-wider text-black transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:order-1 sm:w-auto"
            >
              Send Message
            </button>
            <div className="order-1 flex gap-8 sm:order-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:opacity-80"
                aria-label="LinkedIn"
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
                className="text-white hover:opacity-80"
                aria-label="GitHub"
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
        </form>
      </div>
    </Section>
  );
}
