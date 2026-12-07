"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { HeroSlide } from "@/types/home";

const STACK_TRANSFORMS = [
  { x: 0, y: 0, rotate: 0, overlayOpacity: 0, width: 370, height: 420, zIndex: 4 },
  {
    x: 116,
    y: 32,
    rotate: 6,
    overlayOpacity: 0.3,
    width: 314,
    height: 356,
    zIndex: 3,
  },
  {
    x: 230,
    y: 60,
    rotate: 12,
    overlayOpacity: 0.5,
    width: 264,
    height: 300,
    zIndex: 2,
  },
  {
    x: 340,
    y: 110,
    rotate: 18,
    overlayOpacity: 0.7,
    width: 202,
    height: 230,
    zIndex: 1,
  },
];

export function HeroCardDeck({ slides }: { slides: HeroSlide[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!slides.length) return null;

  const total = slides.length;
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  // Order visible stack from back to front
  const visibleLayers = [3, 2, 1, 0].map((offset) => {
    const slideIdx = (activeIndex + offset) % total;
    return {
      offset,
      slide: slides[slideIdx],
      slideIdx,
      style: STACK_TRANSFORMS[offset],
    };
  });

  return (
    <div className="relative z-[1] hidden h-[460px] w-1/2 pl-6 lg:block">
      <div className="relative h-[420px] w-full">
        {visibleLayers.map(({ offset, slide, slideIdx, style }) => {
          const isFront = offset === 0;
          const cardContent = (
            <div className="relative h-full w-full overflow-hidden rounded-2xl bg-bg-light shadow-xl shadow-black/10 dark:shadow-black/40">
              <Image
                src={slide.src}
                alt={slide.title}
                fill
                sizes="370px"
                className="object-cover"
                priority={isFront}
              />
              {!isFront && (
                <div
                  className="absolute inset-0 bg-bg transition-opacity duration-300 hover:opacity-10"
                  style={{ opacity: style.overlayOpacity }}
                />
              )}
            </div>
          );

          return (
            <div
              key={`${slide.id}-${offset}`}
              onClick={!isFront ? () => setActiveIndex(slideIdx) : undefined}
              style={{
                width: `${style.width}px`,
                height: `${style.height}px`,
                zIndex: style.zIndex,
                transform: `translateX(${style.x}px) translateY(${style.y}px) rotate(${style.rotate}deg)`,
              }}
              className={`absolute top-0 left-0 transition-all duration-300 ${
                isFront ? "" : "cursor-pointer"
              }`}
            >
              {isFront && slide.link ? (
                slide.external ? (
                  <a
                    href={slide.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={slide.title}
                    className="block h-full w-full"
                  >
                    {cardContent}
                  </a>
                ) : (
                  <Link
                    href={slide.link}
                    aria-label={slide.title}
                    className="block h-full w-full"
                  >
                    {cardContent}
                  </Link>
                )
              ) : (
                cardContent
              )}
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="mt-4 flex w-[370px] items-center justify-center space-x-3">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Slide trước"
          className="cursor-pointer rounded-full bg-bg-light p-2 text-text shadow-sm transition-colors hover:text-primary"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5L8.25 12l7.5-7.5"
            />
          </svg>
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Slide tiếp theo"
          className="cursor-pointer rounded-full bg-bg-light p-2 text-text shadow-sm transition-colors hover:text-primary"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.25 4.5l7.5 7.5-7.5 7.5"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
