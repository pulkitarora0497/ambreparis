"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { useHorizontalCarousel } from "@/hooks/useHorizontalCarousel";

export interface HeroSlide {
  src: string;
  alt: string;
}

interface HeroCarouselProps {
  slides: HeroSlide[];
  eyebrow: string;
  heading: string;
  headingAs?: "h1" | "h2";
  description?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function HeroCarousel({
  slides,
  eyebrow,
  heading,
  headingAs = "h1",
  description,
  primaryCta,
  secondaryCta,
}: HeroCarouselProps) {
  const {
    activeIndex,
    trackRef,
    trackProps,
    trackSnapClass,
    scrollToIndex,
  } = useHorizontalCarousel({
    itemCount: slides.length,
    autoPlayMs: 4500,
  });

  const HeadingTag = headingAs;

  return (
    <section className="bg-light-surface border-b border-light-outline">
      <div className="relative w-full aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/9] max-h-[760px] overflow-hidden bg-light-surface-secondary">
        <div
          ref={trackRef}
          role="region"
          aria-roledescription="carousel"
          aria-label={heading}
          {...trackProps}
          className={`flex w-full h-full overflow-x-auto no-scrollbar focus:outline-none ${trackSnapClass}`}
        >
          {slides.map((slide, idx) => (
            <div
              key={`${slide.src}-${idx}`}
              className="relative w-full h-full shrink-0 snap-center snap-always bg-light-surface-secondary"
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={idx === 0}
                draggable={false}
                sizes="100vw"
                className="object-cover select-none"
              />
            </div>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-dark-surface/80 via-dark-surface/40 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark-surface/70 via-transparent to-transparent z-10" />

        <div className="pointer-events-none absolute inset-0 z-20 flex items-end pb-11 sm:pb-14 lg:pb-16">
          <div className="max-w-[1360px] w-full mx-auto px-page-margin lg:px-page-margin-lg">
            <div className="max-w-lg">
              <span className="font-label text-label-sm uppercase tracking-widest text-champagne-light block mb-gutter-xs sm:mb-gutter-sm">
                {eyebrow}
              </span>
              <HeadingTag className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface tracking-tight mb-gutter-sm sm:mb-gutter-md">
                {heading}
              </HeadingTag>
              {description && (
                <p className="font-body text-body-md lg:text-body-lg text-dark-on-surface/90 mb-gutter-md sm:mb-gutter-lg max-w-md">
                  {description}
                </p>
              )}
              {(primaryCta || secondaryCta) && (
                <div className="pointer-events-auto flex flex-wrap items-center gap-gutter-md">
                  {primaryCta && (
                    <Link
                      href={primaryCta.href}
                      className="inline-flex items-center justify-center bg-light-surface text-light-on-surface px-gutter-xl py-gutter-md font-label text-label-md uppercase tracking-widest hover:bg-champagne-light transition-colors duration-state-change"
                    >
                      {primaryCta.label}
                    </Link>
                  )}
                  {secondaryCta && (
                    <Link
                      href={secondaryCta.href}
                      className="inline-flex items-center justify-center border border-dark-on-surface/70 text-dark-on-surface px-gutter-xl py-gutter-md font-label text-label-md uppercase tracking-widest hover:bg-dark-on-surface/10 transition-colors duration-state-change"
                    >
                      {secondaryCta.label}
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {slides.length > 1 && (
          <div
            className="absolute bottom-gutter-lg left-1/2 -translate-x-1/2 flex items-center gap-gutter-sm z-20"
            aria-label="Banner slides"
          >
            {slides.map((slide, idx) => (
              <button
                key={`${slide.src}-${idx}`}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                aria-pressed={idx === activeIndex}
                onClick={() => scrollToIndex(idx)}
                className={`w-6 h-0.5 bg-dark-on-surface transition-opacity duration-state-change ${
                  idx === activeIndex ? "opacity-100" : "opacity-35"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
