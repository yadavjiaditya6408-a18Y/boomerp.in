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
} from "lucide-react";

const industries = [
  {
    title: "Manufacturing",
    description:
      "Manage production, raw materials, inventory and manufacturing operations.",
    icon: Factory,
    href: "/industries/manufacturing",
  },
  {
    title: "Trading & Distribution",
    description:
      "Streamline purchasing, sales, distribution and supply chain operations.",
    icon: Truck,
    href: "/industries/wholesale-distribution",
  },
  {
    title: "Retail",
    description:
      "Manage billing, customer orders, payments and stock across retail stores.",
    icon: Store,
    href: "/industries/retail-ecommerce",
  },
  {
    title: "Construction",
    description:
      "Track project costs, materials, budgets and construction activities.",
    icon: HardHat,
    href: "/industries/construction",
  },
  {
    title: "Agriculture",
    description:
      "Improve planning, inventory and agricultural supply chain management.",
    icon: Sprout,
    href: "/industries/agriculture",
  },
  {
    title: "Public Sector & NGOs",
    description:
      "Manage budgets, procurement, financial records and organizational resources.",
    icon: Landmark,
    href: "/industries/public-sector-ngos",
  },
  {
    title: "Engineering & Infrastructure",
    description:
      "Coordinate projects, resources, equipment and operational activities.",
    icon: Building2,
    href: "/industries/engineering-infrastructure",
  },
];

export default function IndustrySolutions() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollSlider = (direction: number) => {
    const slider = sliderRef.current;

    if (!slider) return;

    const cardWidth =
      slider.firstElementChild?.getBoundingClientRect().width ?? 320;

    slider.scrollBy({
      left: direction * (cardWidth + 24),
      behavior: "smooth",
    });
  };

  return (
    <section
      id="industries"
      className="scroll-mt-28 bg-teal-50 px-6 py-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-900 md:text-5xl">
            ERP Solutions for Every Industry
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Discover flexible business management solutions
            designed for the unique needs of different industries.
          </p>
        </div>

        {/* Slider Buttons */}

        <div className="mb-6 mt-10 flex justify-end gap-3">

          <button
            type="button"
            aria-label="Previous industry"
            onClick={() => scrollSlider(-1)}
            className="rounded-full border border-teal-700 bg-white p-3 text-teal-800 transition hover:bg-teal-800 hover:text-white"
          >
            <ChevronLeft size={26} />
          </button>

          <button
            type="button"
            aria-label="Next industry"
            onClick={() => scrollSlider(1)}
            className="rounded-full border border-teal-700 bg-teal-800 p-3 text-white transition hover:bg-teal-900"
          >
            <ChevronRight size={26} />
          </button>

        </div>

        {/* Industry Cards */}

        <div
          ref={sliderRef}
          tabIndex={0}
          aria-label="Industry solutions slider"
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6"
        >

          {industries.map((industry) => {
            const Icon = industry.icon;

            return (
              <Link
                key={industry.title}
                href={industry.href}
                className="block w-[85%] shrink-0 snap-start cursor-pointer rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:border-teal-500 hover:shadow-md focus-visible:outline-2 focus-visible:outline-teal-700 sm:w-[48%] lg:w-[calc((100%-3rem)/3)]"
              >

                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-100 text-teal-700">
                  <Icon size={32} aria-hidden="true" />
                </div>

                <h3 className="mb-4 text-2xl font-bold text-slate-900">
                  {industry.title}
                </h3>

                <p className="leading-7 text-slate-600">
                  {industry.description}
                </p>

              </Link>
            );
          })}

        </div>
      </div>
    </section>
  );
}