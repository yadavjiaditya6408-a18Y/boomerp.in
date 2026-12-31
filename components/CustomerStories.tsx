"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Factory,
  Store,
  Truck,
  CircleCheck,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CircleAlert,
} from "lucide-react";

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
    gradient: "from-blue-700 to-indigo-950",
    accent: "text-blue-700",
    background: "bg-blue-50",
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
    gradient: "from-violet-600 to-purple-950",
    accent: "text-violet-700",
    background: "bg-violet-50",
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
    gradient: "from-orange-600 to-orange-950",
    accent: "text-orange-700",
    background: "bg-orange-50",
  },
];

const categories = [
  "All",
  "Manufacturing",
  "Retail",
  "Distribution",
];

export default function CustomerStories() {

  const [activeCategory, setActiveCategory] = useState("All");

  const filteredStories = stories.filter(
    (story) =>
      activeCategory === "All" ||
      story.industry === activeCategory
  );

  return (
    <section
      id="customer-stories"
      className="relative isolate scroll-mt-28 overflow-hidden bg-slate-50 px-6 py-20 lg:py-28"
    >

      {/* Background Glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 -z-10 h-96 w-96 rounded-full bg-blue-100/70 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-violet-100/70 blur-[120px]"
      />

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

          <div className="max-w-3xl">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">

              <BriefcaseBusiness
                size={18}
                aria-hidden="true"
              />

              Business Use Cases

            </div>

            <h2 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">

              Business Challenges.

              <span className="mt-2 block bg-linear-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">

                Connected ERP Solutions.

              </span>

            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">

              Explore illustrative business scenarios and discover
              how integrated ERP solutions can simplify complex
              everyday operations.

            </p>

          </div>

          <Link
            href="/customer-stories"
            className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-xl border border-blue-200 bg-white px-6 py-3 font-semibold text-blue-700 transition hover:border-blue-600 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >

            View All Use Cases

            <ArrowRight
              size={19}
              aria-hidden="true"
              className="transition-transform motion-safe:group-hover:translate-x-1"
            />

          </Link>

        </div>

        {/* Industry Filters */}

        <div className="mb-9 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">

          <div
            role="group"
            aria-label="Filter business use cases"
            className="flex flex-wrap gap-2"
          >

            {categories.map((category) => (

              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  activeCategory === category
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/15"
                    : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >

                {category}

              </button>

            ))}

          </div>

          <p
            role="status"
            className="px-2 text-sm font-medium text-slate-500"
          >

            Showing {filteredStories.length} of {stories.length} use cases

          </p>

        </div>

        {/* Story Cards */}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {filteredStories.map((story) => {

            const Icon = story.icon;

            return (

              <Link
                key={story.slug}
                href={`/customer-stories/${story.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 motion-safe:hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
              >

                {/* Premium Header Panel */}

                <div
                  className={`relative isolate overflow-hidden bg-linear-to-br p-7 text-white ${story.gradient}`}
                >

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 -z-10 h-48 w-48 rounded-full bg-white/20 blur-3xl"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 opacity-10 [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:30px_30px]"
                  />

                  {/* Industry Icon */}

                  <div className="flex items-start justify-between">

                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/15 backdrop-blur-sm">

                      <Icon
                        size={32}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />

                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 transition group-hover:bg-white group-hover:text-slate-900">

                      <ArrowUpRight
                        size={20}
                        aria-hidden="true"
                      />

                    </div>

                  </div>

                  {/* Industry and Title */}

                  <p className="mt-6 text-sm font-semibold text-white/90">

                    {story.industry}

                  </p>

                  <h3 className="mt-3 text-2xl font-bold leading-tight tracking-tight">

                    {story.title}

                  </h3>

                </div>

                {/* Card Content */}

                <div className="flex flex-1 flex-col p-6 md:p-7">

                  {/* Illustrative Label */}

                  <p className="mb-5 text-xs font-medium text-slate-500">

                    Illustrative Business Use Case

                  </p>

                  {/* Business Challenge */}

                  <div className="rounded-2xl border border-orange-100 bg-orange-50 p-5">

                    <div className="mb-3 flex items-center gap-2 text-orange-800">

                      <CircleAlert
                        size={20}
                        aria-hidden="true"
                        className="shrink-0"
                      />

                      <h4 className="font-bold">

                        Business Challenge

                      </h4>

                    </div>

                    <p className="text-sm leading-7 text-slate-600">

                      {story.challenge}

                    </p>

                  </div>

                  {/* ERP Solution */}

                  <div className="mt-4 rounded-2xl border border-emerald-100 bg-emerald-50 p-5">

                    <div className="mb-3 flex items-center gap-2 text-emerald-800">

                      <CircleCheck
                        size={20}
                        aria-hidden="true"
                        className="shrink-0"
                      />

                      <h4 className="font-bold">

                        ERP Solution

                      </h4>

                    </div>

                    <p className="text-sm leading-7 text-slate-600">

                      {story.solution}

                    </p>

                  </div>

                  {/* Explore Use Case */}

                  <div className="mt-auto pt-6">

                    <div
                      className={`flex items-center justify-between rounded-xl px-4 py-3 font-semibold ${story.background} ${story.accent}`}
                    >

                      Explore Use Case

                      <ArrowRight
                        size={19}
                        aria-hidden="true"
                        className="transition-transform motion-safe:group-hover:translate-x-1"
                      />

                    </div>

                  </div>

                </div>

              </Link>

            );

          })}

        </div>

      </div>

    </section>
  );
}