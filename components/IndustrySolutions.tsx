"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import Link from "next/link";

import {
  Factory,
  Truck,
  Store,
  HardHat,
  Sprout,
  Landmark,
  Building2,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

/* ================= INDUSTRY DATA ================= */

const industries = [
  {
    title: "Manufacturing",
    icon: Factory,
    href: "/industries/manufacturing",
    processes: [
      "Production Planning",
      "Raw Material Management",
      "Inventory Control",
      "Manufacturing Operations",
    ],
  },
  {
    title: "Construction",
    icon: HardHat,
    href: "/industries/construction",
    processes: [
      "Construction Projects",
      "Material Management",
      "Project Costing",
      "Budget Management",
    ],
  },
  {
    title: "Engineering & Infrastructure",
    icon: Building2,
    href: "/industries/engineering-infrastructure",
    processes: [
      "Engineering Projects",
      "Resource Planning",
      "Equipment Management",
      "Industrial Operations",
    ],
  },
  {
    title: "Agriculture",
    icon: Sprout,
    href: "/industries/agriculture",
    processes: [
      "Agricultural Planning",
      "Inventory Management",
      "Supply Chain Operations",
      "Resource Management",
    ],
  },
  {
    title: "Trading & Distribution",
    icon: Truck,
    href: "/industries/wholesale-distribution",
    processes: [
      "Wholesale Operations",
      "Purchasing & Procurement",
      "Sales Management",
      "Distribution Management",
    ],
  },
  {
    title: "Retail & E-commerce",
    icon: Store,
    href: "/industries/retail-ecommerce",
    processes: [
      "Retail Store Operations",
      "Point of Sale",
      "Order Management",
      "Stock Management",
    ],
  },
  {
    title: "Public Sector & NGOs",
    icon: Landmark,
    href: "/industries/public-sector-ngos",
    processes: [
      "Budget Management",
      "Financial Management",
      "Procurement",
      "Organizational Resources",
    ],
  },
];

/* ================= MAIN COMPONENT ================= */

export default function IndustrySolutions() {
  const sectionRef = useRef<HTMLElement>(null);

  const sliderRef = useRef<HTMLDivElement>(null);

  const [visible, setVisible] = useState(false);

  const [canGoPrevious, setCanGoPrevious] =
    useState(false);

  const [canGoNext, setCanGoNext] =
    useState(true);

  /* ================= CAROUSEL STATE ================= */

  const updateNavigation = useCallback(() => {
    const slider = sliderRef.current;

    if (!slider) return;

    setCanGoPrevious(slider.scrollLeft > 5);

    setCanGoNext(
      slider.scrollLeft + slider.clientWidth <
        slider.scrollWidth - 5
    );
  }, []);

  /* ================= RESIZE OBSERVER ================= */

  useEffect(() => {
    const slider = sliderRef.current;

    if (!slider) return;

    const observer = new ResizeObserver(() => {
      updateNavigation();
    });

    observer.observe(slider);

    return () => observer.disconnect();
  }, [updateNavigation]);

  /* ================= SCROLL ANIMATION ================= */

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  /* ================= CAROUSEL CONTROLS ================= */

  const scrollSlider = (direction: number) => {
    const slider = sliderRef.current;

    if (!slider) return;

    const cardWidth =
      slider.firstElementChild
        ?.getBoundingClientRect()
        .width ?? 250;

    const gap =
      parseFloat(
        window.getComputedStyle(slider).columnGap
      ) || 0;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    slider.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: reducedMotion
        ? "instant"
        : "smooth",
    });
  };

  return (
    <section
      id="industries"
      ref={sectionRef}
      className={`boom-industries relative scroll-mt-24 overflow-hidden bg-white py-16 sm:py-20 lg:py-24 ${
        visible ? "boom-industries-visible" : ""
      }`}
    >

      <div className="mx-auto max-w-[1600px] px-5 sm:px-10 xl:px-16">

        {/* ================= SECTION HEADER ================= */}

        <div className="boom-industries-heading grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

          {/* LEFT HEADING */}

          <div>

            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-amber-50 px-5 py-2 text-sm font-semibold text-[#17345A]">

              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-amber-400"
              />

              Industries

            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#17345A] sm:text-4xl lg:text-[48px]">

              Industry-Specific

              <span className="mt-1 block text-[#2563EB]">
                ERP Solutions
              </span>

            </h2>

          </div>

          {/* RIGHT DESCRIPTION */}

          <div className="lg:pt-12">

            <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">

              Boom ERP provides flexible business
              solutions designed around the unique
              requirements of different industries.

              Whether your business operates in{" "}

              <strong className="font-semibold text-[#17345A]">

                manufacturing, construction, retail,
                agriculture or distribution,

              </strong>

              {" "}our integrated ERP platform helps
              connect business operations and simplify
              process management.

            </p>

          </div>

        </div>

        {/* ================= CAROUSEL TOOLBAR ================= */}

        <div className="mb-6 mt-10 flex flex-wrap items-center justify-between gap-4">

          <p className="text-sm font-medium text-slate-500">

            Explore {industries.length} industry solutions

          </p>

          <div className="flex items-center gap-3">

            {/* PREVIOUS BUTTON */}

            <button
              type="button"
              aria-label="Previous industry"
              aria-controls="industry-carousel"
              disabled={!canGoPrevious}
              onClick={() => scrollSlider(-1)}
              className="flex size-11 items-center justify-center rounded-full border border-slate-300 bg-white text-[#17345A] transition-all duration-300 hover:border-blue-500 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >

              <ChevronLeft
                size={22}
                aria-hidden="true"
              />

            </button>

            {/* NEXT BUTTON */}

            <button
              type="button"
              aria-label="Next industry"
              aria-controls="industry-carousel"
              disabled={!canGoNext}
              onClick={() => scrollSlider(1)}
              className="flex size-11 items-center justify-center rounded-full border border-slate-300 bg-white text-[#17345A] transition-all duration-300 hover:border-blue-500 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >

              <ChevronRight
                size={22}
                aria-hidden="true"
              />

            </button>

          </div>

        </div>

        {/* ================= INDUSTRY CAROUSEL ================= */}

        <div
          id="industry-carousel"
          ref={sliderRef}
          onScroll={updateNavigation}
          tabIndex={0}
          role="region"
          aria-label="Industry solutions carousel"
          className="boom-industry-slider grid grid-flow-col auto-cols-[85%] snap-x snap-mandatory gap-4 overflow-x-auto pb-4 sm:auto-cols-[calc((100%_-_1rem)/2)] lg:auto-cols-[calc((100%_-_2rem)/3)] xl:auto-cols-[calc((100%_-_3rem)/4)] 2xl:auto-cols-[calc((100%_-_4rem)/5)] focus-visible:outline-2 focus-visible:outline-blue-600"
        >

          {industries.map((industry, index) => {
            const Icon = industry.icon;

            return (
              <Link
                key={industry.href}
                href={industry.href}
                style={{
                  animationDelay: `${index * 80}ms`,
                }}
                className="boom-industry-item group flex min-h-[290px] min-w-0 snap-start flex-col rounded-xl border-b border-slate-200 bg-white px-5 py-7 transition-all duration-300 hover:border-blue-300 hover:bg-[#F8FAFF] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600"
              >

                {/* ================= SMALL INDUSTRY ICON ================= */}

                <div className="boom-industry-icon mb-5 flex size-14 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#17345A] transition-all duration-300 group-hover:bg-[#FFD447]">

                  <Icon
                    size={32}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />

                </div>

                {/* ================= INDUSTRY NAME ================= */}

                <h3 className="mb-5 text-lg font-bold leading-snug text-[#17345A] transition-colors group-hover:text-blue-700 sm:text-xl">

                  {industry.title}

                </h3>

                {/* ================= BUSINESS PROCESSES ================= */}

                <ul className="mb-6 space-y-3">

                  {industry.processes.map((process) => (
                    <li
                      key={process}
                      className="flex items-start gap-2.5 text-sm leading-6 text-slate-600"
                    >

                      <span
                        aria-hidden="true"
                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-blue-600"
                      />

                      <span>
                        {process}
                      </span>

                    </li>
                  ))}

                </ul>

                {/* ================= EXPLORE INDUSTRY ================= */}

                <div className="mt-auto flex items-center gap-2 pt-3 text-xs font-semibold text-blue-700">

                  Explore Industry

                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
                  />

                </div>

              </Link>
            );
          })}

        </div>

        {/* ================= DEMO CTA ================= */}

        <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-slate-200 pt-7 sm:flex-row sm:items-center">

          <p className="text-sm leading-6 text-slate-600 sm:text-base">

            Find the right ERP solution for your industry.

          </p>

          <Link
            href="/#demo"
            className="group inline-flex shrink-0 items-center gap-3 rounded-lg bg-[#FFD447] px-6 py-3.5 text-sm font-bold text-[#17345A] transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >

            Discuss Your Requirements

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
        @keyframes boomIndustryReveal {
          from {
            opacity: 0;
            transform: translateY(20px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .boom-industries-visible .boom-industries-heading {
          animation: boomIndustryReveal 0.7s ease-out;
        }

        .boom-industries-visible .boom-industry-item {
          animation-name: boomIndustryReveal;
          animation-duration: 0.6s;
          animation-timing-function: ease-out;
          animation-fill-mode: backwards;
        }

        .boom-industry-item:hover .boom-industry-icon {
          transform: translateY(-4px) scale(1.08);
        }

        .boom-industry-slider {
          scrollbar-width: thin;
          scrollbar-color: #CBD5E1 #F8FAFC;
        }

        .boom-industry-slider::-webkit-scrollbar {
          height: 5px;
        }

        .boom-industry-slider::-webkit-scrollbar-track {
          background: #F8FAFC;
        }

        .boom-industry-slider::-webkit-scrollbar-thumb {
          background: #CBD5E1;
          border-radius: 999px;
        }

        @media (prefers-reduced-motion: reduce) {
          .boom-industries-heading,
          .boom-industry-item,
          .boom-industry-icon {
            animation: none !important;
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>

    </section>
  );
}