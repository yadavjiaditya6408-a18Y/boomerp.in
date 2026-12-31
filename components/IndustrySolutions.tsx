"use client";

import { useRef } from "react";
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
  Globe2,
} from "lucide-react";

const industries = [
  {
    title: "Manufacturing",
    description:
      "Manage production, raw materials, inventory and manufacturing operations.",
    icon: Factory,
    href: "/industries/manufacturing",
    gradient: "from-blue-700 to-indigo-950",
    accent: "text-blue-700",
    background: "bg-blue-50",
  },
  {
    title: "Trading & Distribution",
    description:
      "Streamline purchasing, sales, distribution and supply chain operations.",
    icon: Truck,
    href: "/industries/wholesale-distribution",
    gradient: "from-orange-500 to-orange-800",
    accent: "text-orange-700",
    background: "bg-orange-50",
  },
  {
    title: "Retail",
    description:
      "Manage billing, customer orders, payments and stock across retail stores.",
    icon: Store,
    href: "/industries/retail-ecommerce",
    gradient: "from-violet-600 to-violet-900",
    accent: "text-violet-700",
    background: "bg-violet-50",
  },
  {
    title: "Construction",
    description:
      "Track project costs, materials, budgets and construction activities.",
    icon: HardHat,
    href: "/industries/construction",
    gradient: "from-amber-600 to-amber-900",
    accent: "text-amber-700",
    background: "bg-amber-50",
  },
  {
    title: "Agriculture",
    description:
      "Improve planning, inventory and agricultural supply chain management.",
    icon: Sprout,
    href: "/industries/agriculture",
    gradient: "from-emerald-600 to-green-900",
    accent: "text-emerald-700",
    background: "bg-emerald-50",
  },
  {
    title: "Public Sector & NGOs",
    description:
      "Manage budgets, procurement, financial records and organizational resources.",
    icon: Landmark,
    href: "/industries/public-sector-ngos",
    gradient: "from-cyan-700 to-blue-950",
    accent: "text-cyan-700",
    background: "bg-cyan-50",
  },
  {
    title: "Engineering & Infrastructure",
    description:
      "Coordinate projects, resources, equipment and operational activities.",
    icon: Building2,
    href: "/industries/engineering-infrastructure",
    gradient: "from-slate-600 to-slate-950",
    accent: "text-slate-700",
    background: "bg-slate-50",
  },
];

export default function IndustrySolutions() {

  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollSlider = (direction: number) => {

    const slider = sliderRef.current;

    if (!slider) return;

    const cardWidth =
      slider.firstElementChild?.getBoundingClientRect().width ?? 320;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    slider.scrollBy({
      left: direction * (cardWidth + 24),
      behavior: reducedMotion ? "auto" : "smooth",
    });

  };

  return (
    <section
      id="industries"
      className="relative isolate scroll-mt-28 overflow-hidden bg-slate-50 px-6 py-20 lg:py-28"
    >

      {/* Background Glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 -z-10 h-96 w-96 rounded-full bg-blue-100 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-orange-100/60 blur-[120px]"
      />

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">

          <div className="max-w-3xl">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">

              <Globe2 size={18} aria-hidden="true" />

              Industries We Serve

            </div>

            <h2 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">

              Different Industries.

              <span className="mt-2 block bg-linear-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">

                One Powerful Platform.

              </span>

            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">

              Discover flexible ERP solutions designed around
              the unique requirements of different industries.

            </p>

          </div>

          {/* Slider Navigation */}

          <div className="flex items-center gap-3">

            <button
              type="button"
              aria-label="Previous industry"
              onClick={() => scrollSlider(-1)}
              className="flex h-14 w-14 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition hover:border-blue-600 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >

              <ChevronLeft size={26} aria-hidden="true" />

            </button>

            <button
              type="button"
              aria-label="Next industry"
              onClick={() => scrollSlider(1)}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >

              <ChevronRight size={26} aria-hidden="true" />

            </button>

          </div>

        </div>

        {/* Industry Carousel */}

        <div
          ref={sliderRef}
          tabIndex={0}
          role="region"
          aria-label="Industry solutions carousel"
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto rounded-2xl pb-6 focus-visible:outline-2 focus-visible:outline-blue-600"
        >

          {industries.map((industry) => {

            const Icon = industry.icon;

            return (

              <Link
                key={industry.title}
                href={industry.href}
                className="group flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:border-blue-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
              >

                {/* Industry Visual Panel */}

                <div
                  className={`relative isolate flex h-52 items-center justify-center overflow-hidden bg-linear-to-br ${industry.gradient}`}
                >

                  {/* Decorative Glow */}

                  <div
                    aria-hidden="true"
                    className="absolute -right-10 -top-10 -z-10 h-48 w-48 rounded-full bg-white/15 blur-3xl"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute -bottom-16 -left-10 -z-10 h-48 w-48 rounded-full bg-black/20 blur-2xl"
                  />

                  {/* Background Pattern */}

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 opacity-10 [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:30px_30px]"
                  />

                  {/* Main Industry Icon */}

                  <div className="flex h-28 w-28 items-center justify-center rounded-3xl border border-white/25 bg-white/15 text-white shadow-2xl backdrop-blur-sm transition-transform duration-500 motion-safe:group-hover:scale-110">

                    <Icon size={58} strokeWidth={1.5} aria-hidden="true" />

                  </div>

                  {/* Arrow Icon */}

                  <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white transition-colors group-hover:bg-white group-hover:text-slate-900">

                    <ArrowUpRight size={20} aria-hidden="true" />

                  </div>

                </div>

                {/* Industry Information */}

                <div className="flex flex-1 flex-col p-7">

                  <h3 className="text-2xl font-bold leading-tight tracking-tight text-slate-900">

                    {industry.title}

                  </h3>

                  <p className="mb-6 mt-4 leading-7 text-slate-600">

                    {industry.description}

                  </p>

                  {/* Explore Industry */}

                  <div
                    className={`mt-auto flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-semibold ${industry.background} ${industry.accent}`}
                  >

                    Explore Industry

                    <ArrowRight
                      size={18}
                      aria-hidden="true"
                      className="transition-transform motion-safe:group-hover:translate-x-1"
                    />

                  </div>

                </div>

              </Link>

            );
          })}

        </div>

        {/* Bottom Industry Summary */}

        <div className="mt-10 flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm md:flex-row md:items-center md:justify-between">

          <div className="flex items-center gap-5">

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">

              <Globe2 size={30} aria-hidden="true" />

            </div>

            <div>

              <h3 className="text-xl font-bold text-slate-900">

                Solutions for {industries.length} Industries

              </h3>

              <p className="mt-2 leading-6 text-slate-600">

                Find ERP solutions aligned with your industry requirements.

              </p>

            </div>

          </div>

          <Link
            href="/#demo"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-slate-900 px-6 py-4 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >

            Discuss Your Requirements

            <ArrowRight size={19} aria-hidden="true" />

          </Link>

        </div>

      </div>

    </section>
  );
}