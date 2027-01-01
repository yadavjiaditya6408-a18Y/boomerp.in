"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  Factory,
  Store,
  Truck,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  CircleCheck,
  CircleAlert,
} from "lucide-react";

/* ================= CUSTOMER USE CASES ================= */

const stories = [
  {
    slug: "manufacturing",
    industry: "Manufacturing",
    title: "Simplifying Production Management",
    challenge:
      "Managing production schedules, raw materials and inventory manually.",
    solution:
      "Integrating production planning, procurement and inventory management into one ERP platform.",
    icon: Factory,
  },
  {
    slug: "retail",
    industry: "Retail",
    title: "Connecting Retail Operations",
    challenge:
      "Managing billing, stock and customer orders across different systems.",
    solution:
      "Connecting point of sale, inventory and sales management through a centralized ERP system.",
    icon: Store,
  },
  {
    slug: "distribution",
    industry: "Distribution",
    title: "Streamlining Order Management",
    challenge:
      "Tracking customer orders, stock availability and deliveries efficiently.",
    solution:
      "Connecting sales, warehouse and distribution operations through an integrated ERP solution.",
    icon: Truck,
  },
];

/* ================= MAIN COMPONENT ================= */

export default function CustomerStories() {
  const [activeIndex, setActiveIndex] = useState(0);

  const [playing, setPlaying] = useState(false);

  const [hovered, setHovered] = useState(false);

  const story = stories[activeIndex];

  const Icon = story.icon;

  /* ================= AUTO SLIDESHOW ================= */

  useEffect(() => {
    if (!playing || hovered) return;

    const timer = window.setInterval(() => {
      setActiveIndex(
        (current) => (current + 1) % stories.length
      );
    }, 7000);

    return () => window.clearInterval(timer);
  }, [playing, hovered]);

  /* ================= CAROUSEL NAVIGATION ================= */

  const previousStory = () => {
    setPlaying(false);

    setActiveIndex(
      (current) =>
        (current - 1 + stories.length) % stories.length
    );
  };

  const nextStory = () => {
    setPlaying(false);

    setActiveIndex(
      (current) => (current + 1) % stories.length
    );
  };

  const selectStory = (index: number) => {
    setPlaying(false);
    setActiveIndex(index);
  };

  return (
    <section
      id="customer-stories"
      className="relative scroll-mt-24 overflow-hidden bg-white px-4 py-8 sm:px-8 lg:py-12"
    >

      {/* ================= GRADIENT CONTAINER ================= */}

      <div className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-linear-to-br from-[#D0E4F4] via-[#EDF6FC] to-[#C1DCEF] px-5 py-14 sm:px-10 lg:px-16 lg:py-20">

        {/* ================= BACKGROUND EFFECTS ================= */}

        <div
          aria-hidden="true"
          className="boom-story-glow pointer-events-none absolute left-0 top-0 -z-10 size-[450px] rounded-full bg-white/70 blur-[130px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -right-32 -z-10 size-[450px] rounded-full bg-blue-200/60 blur-[120px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[85%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-[80px] border border-white/50 bg-white/20"
        />

        {/* ================= SECTION HEADING ================= */}

        <div className="mx-auto mb-10 max-w-3xl text-center">

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#17345A] sm:text-4xl lg:text-5xl">

            Boom ERP in Action

          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#45627E] sm:text-lg">

            Discover how connected ERP solutions can simplify
            business challenges across different industries.

          </p>

        </div>

        {/* ================= CAROUSEL ================= */}

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Business use cases"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="relative mx-auto max-w-[1050px]"
        >

          {/* ================= PREVIOUS BUTTON ================= */}

          <button
            type="button"
            aria-label="Previous use case"
            onClick={previousStory}
            className="absolute -left-2 top-1/2 z-10 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-blue-200 bg-white/80 text-[#17345A] shadow-sm transition-all hover:bg-[#17345A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 sm:flex lg:-left-14"
          >

            <ChevronLeft
              size={23}
              aria-hidden="true"
            />

          </button>

          {/* ================= ACTIVE SLIDE ================= */}

          <div
            aria-live={playing ? "off" : "polite"}
            className="mx-auto max-w-[900px]"
          >

            <article
              key={story.slug}
              className="boom-story-slide rounded-[24px] border border-white/80 bg-white/65 px-5 py-7 shadow-[0_15px_45px_rgba(23,52,90,0.07)] backdrop-blur-sm sm:px-10 sm:py-9"
            >

              {/* ================= INDUSTRY ICON ================= */}

              <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl bg-[#17345A] text-[#FFD447]">

                <Icon
                  size={32}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />

              </div>

              {/* ================= STORY TITLE ================= */}

              <div className="text-center">

                <p className="mb-2 text-sm font-semibold text-blue-700">

                  {story.industry}

                </p>

                <h3 className="text-xl font-bold leading-tight text-[#17345A] sm:text-2xl lg:text-3xl">

                  {story.title}

                </h3>

                <p className="mt-3 text-xs font-medium text-slate-500">

                  Illustrative Business Use Case

                </p>

              </div>

              {/* ================= CHALLENGE & SOLUTION ================= */}

              <div className="mt-8 grid gap-4 md:grid-cols-2">

                {/* BUSINESS CHALLENGE */}

                <div className="rounded-xl border border-amber-100 bg-[#FFF9ED] p-5">

                  <div className="mb-3 flex items-center gap-2 text-[#A16207]">

                    <CircleAlert
                      size={19}
                      className="shrink-0"
                      aria-hidden="true"
                    />

                    <h4 className="text-sm font-bold">

                      Business Challenge

                    </h4>

                  </div>

                  <p className="text-sm leading-7 text-slate-600 sm:text-base">

                    {story.challenge}

                  </p>

                </div>

                {/* ERP SOLUTION */}

                <div className="rounded-xl border border-blue-100 bg-[#EFF6FF] p-5">

                  <div className="mb-3 flex items-center gap-2 text-blue-700">

                    <CircleCheck
                      size={19}
                      className="shrink-0"
                      aria-hidden="true"
                    />

                    <h4 className="text-sm font-bold">

                      ERP Solution

                    </h4>

                  </div>

                  <p className="text-sm leading-7 text-slate-600 sm:text-base">

                    {story.solution}

                  </p>

                </div>

              </div>

              {/* ================= EXPLORE LINK ================= */}

              <div className="mt-7 flex justify-center">

                <Link
                  href={`/customer-stories/${story.slug}`}
                  className="group inline-flex items-center gap-2 rounded-lg bg-[#17345A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                >

                  Explore Use Case

                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                    className="transition-transform motion-safe:group-hover:translate-x-1"
                  />

                </Link>

              </div>

            </article>

          </div>

          {/* ================= NEXT BUTTON ================= */}

          <button
            type="button"
            aria-label="Next use case"
            onClick={nextStory}
            className="absolute -right-2 top-1/2 z-10 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-blue-200 bg-white/80 text-[#17345A] shadow-sm transition-all hover:bg-[#17345A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 sm:flex lg:-right-14"
          >

            <ChevronRight
              size={23}
              aria-hidden="true"
            />

          </button>

          {/* ================= PAGINATION ================= */}

          <div className="mt-8 flex items-center justify-center gap-3">

            <button
              type="button"
              aria-label="Previous use case"
              onClick={previousStory}
              className="flex size-9 items-center justify-center rounded-full border border-blue-200 bg-white text-[#17345A] hover:bg-blue-50 sm:hidden"
            >

              <ChevronLeft
                size={18}
                aria-hidden="true"
              />

            </button>

            {/* PAGINATION DOTS */}

            {stories.map((item, index) => (
              <button
                key={item.slug}
                type="button"
                aria-label={`Show ${item.industry} use case`}
                aria-pressed={activeIndex === index}
                onClick={() => selectStory(index)}
                className="flex h-8 items-center justify-center rounded-full px-1 focus-visible:outline-2 focus-visible:outline-blue-600"
              >

                <span
                  aria-hidden="true"
                  className={`block h-2.5 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? "w-9 bg-[#17345A]"
                      : "w-2.5 bg-[#95B1C9] hover:bg-blue-600"
                  }`}
                />

              </button>
            ))}

            <button
              type="button"
              aria-label="Next use case"
              onClick={nextStory}
              className="flex size-9 items-center justify-center rounded-full border border-blue-200 bg-white text-[#17345A] hover:bg-blue-50 sm:hidden"
            >

              <ChevronRight
                size={18}
                aria-hidden="true"
              />

            </button>

            {/* PLAY / PAUSE CONTROLS */}

            <button
              type="button"
              aria-label={
                playing
                  ? "Pause automatic slideshow"
                  : "Play automatic slideshow"
              }
              onClick={() => setPlaying((current) => !current)}
              className="ml-2 flex size-9 items-center justify-center rounded-full border border-blue-200 bg-white/80 text-[#17345A] transition-colors hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-blue-600"
            >

              {playing ? (
                <Pause
                  size={15}
                  aria-hidden="true"
                />
              ) : (
                <Play
                  size={15}
                  aria-hidden="true"
                />
              )}

            </button>

          </div>

        </div>

        {/* ================= VIEW ALL STORIES ================= */}

        <div className="mt-7 text-center">

          <Link
            href="/customer-stories"
            className="group inline-flex items-center gap-2 font-semibold text-[#17345A] transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >

            View All Business Use Cases

            <ArrowRight
              size={18}
              aria-hidden="true"
              className="transition-transform motion-safe:group-hover:translate-x-1"
            />

          </Link>

        </div>

      </div>

      {/* ================= CUSTOM ANIMATIONS ================= */}

      <style>{`
        @keyframes boomStoryReveal {
          from {
            opacity: 0;
            transform: translateY(16px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes boomStoryGlow {
          0%, 100% {
            transform: translate(0, 0);
            opacity: 0.7;
          }

          50% {
            transform: translate(30px, 20px);
            opacity: 1;
          }
        }

        .boom-story-slide {
          animation: boomStoryReveal 0.65s ease-out;
        }

        .boom-story-glow {
          animation: boomStoryGlow 9s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .boom-story-slide,
          .boom-story-glow {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

    </section>
  );
}