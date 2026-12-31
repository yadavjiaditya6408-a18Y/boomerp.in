"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Factory,
  Store,
  Truck,
  CircleCheck,
  ArrowRight,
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
      className="scroll-mt-28 bg-slate-50 px-6 py-20"
    >

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <div className="mb-12 text-center">

          <h2 className="text-3xl font-bold text-slate-900 md:text-5xl">

            ERP Business Use Cases

          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">

            Explore illustrative examples of how integrated ERP
            solutions can simplify everyday business challenges.

          </p>

        </div>

        {/* Industry Filters */}

        <div className="mb-12 flex flex-wrap justify-center gap-4">

          {categories.map((category) => (

            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-6 py-3 font-semibold transition ${
                activeCategory === category
                  ? "border-teal-800 bg-teal-800 text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:border-teal-700 hover:text-teal-700"
              }`}
            >

              {category}

            </button>

          ))}

        </div>

        {/* Clickable Story Cards */}

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {filteredStories.map((story) => {

            const Icon = story.icon;

            return (

              <Link
                key={story.slug}
                href={`/customer-stories/${story.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal-500 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-teal-700"
              >

                {/* Icon Area */}

                <div className="flex h-44 items-center justify-center bg-teal-800 text-white transition group-hover:bg-teal-900">

                  <Icon
                    size={72}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                </div>

                {/* Card Content */}

                <div className="flex flex-1 flex-col p-8">

                  <p className="mb-3 text-sm text-slate-600">

                    Illustrative example

                  </p>

                  <p className="mb-3 font-semibold text-teal-700">

                    {story.industry}

                  </p>

                  <h3 className="mb-6 text-2xl font-bold text-slate-900">

                    {story.title}

                  </h3>

                  <div className="mb-6 border-t border-slate-200" />

                  {/* Business Challenge */}

                  <h4 className="mb-2 text-lg font-semibold text-slate-900">

                    Business Challenge

                  </h4>

                  <p className="mb-6 leading-7 text-slate-600">

                    {story.challenge}

                  </p>

                  {/* ERP Solution */}

                  <div className="mb-2 flex items-center gap-2 text-teal-700">

                    <CircleCheck size={22} aria-hidden="true" />

                    <h4 className="text-lg font-semibold">

                      ERP Solution

                    </h4>

                  </div>

                  <p className="leading-7 text-slate-600">

                    {story.solution}

                  </p>

                  {/* Read Story */}

                  <div className="mt-auto flex items-center gap-2 pt-8 font-semibold text-teal-700">

                    Read Story

                    <ArrowRight
                      size={20}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    />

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