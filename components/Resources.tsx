"use client";

import { useState } from "react";
import Link from "next/link";

import {
  BookOpen,
  ClipboardList,
  Boxes,
  Search,
  ArrowRight,
} from "lucide-react";

const articles = [
  {
    slug: "what-is-erp",
    category: "ERP Guide",
    title: "What is ERP and Why Does Your Business Need It?",
    description:
      "Understand how ERP connects different departments and simplifies business operations.",
    icon: BookOpen,
  },
  {
    slug: "procurement-process",
    category: "Procurement",
    title: "Understanding the Procurement Process",
    description:
      "Learn how businesses manage suppliers, purchasing and procurement activities.",
    icon: ClipboardList,
  },
  {
    slug: "inventory-management",
    category: "Inventory",
    title: "Benefits of Inventory Management",
    description:
      "Discover how inventory management helps businesses track and control stock.",
    icon: Boxes,
  },
];

const categories = [
  "All",
  "ERP Guide",
  "Procurement",
  "Inventory",
];

export default function Resources() {

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredArticles = articles.filter((article) => {

    const matchesCategory =
      activeCategory === "All" ||
      article.category === activeCategory;

    const searchText = search.trim().toLowerCase();

    const matchesSearch =
      article.title.toLowerCase().includes(searchText) ||
      article.description.toLowerCase().includes(searchText) ||
      article.category.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="resources"
      className="scroll-mt-28 bg-teal-50 px-6 py-20"
    >

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <div className="mb-12 text-center">

          <h2 className="text-3xl font-bold text-slate-900 md:text-5xl">
            Resources & Insights
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Explore helpful articles, business guides and insights
            to understand ERP and improve your business knowledge.
          </p>

        </div>

        {/* Search Bar */}

        <div className="relative mx-auto mb-8 max-w-2xl">

          <Search
            size={22}
            aria-hidden="true"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="search"
            aria-label="Search articles"
            placeholder="Search articles..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white py-4 pl-12 pr-5 text-slate-700 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-200"
          />

        </div>

        {/* Category Filters */}

        <div className="mb-10 flex flex-wrap justify-center gap-4">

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

        {/* Clickable Article Cards */}

        <div className="space-y-6">

          {filteredArticles.map((article) => {

            const Icon = article.icon;

            return (

              <Link
                key={article.slug}
                href={`/resources/${article.slug}`}
                className="group block rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-teal-500 hover:shadow-md focus-visible:outline-2 focus-visible:outline-teal-700 md:p-8"
              >

                <div className="flex flex-col items-start gap-6 sm:flex-row">

                  {/* Article Icon */}

                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-teal-100 text-teal-700 transition group-hover:bg-teal-800 group-hover:text-white">

                    <Icon size={36} aria-hidden="true" />

                  </div>

                  {/* Article Information */}

                  <div className="flex-1">

                    <p className="mb-3 font-semibold text-teal-700">
                      {article.category}
                    </p>

                    <h3 className="mb-3 text-2xl font-bold text-slate-900">
                      {article.title}
                    </h3>

                    <p className="mb-5 text-lg leading-7 text-slate-600">
                      {article.description}
                    </p>

                    {/* Read Article */}

                    <div className="flex items-center gap-2 font-semibold text-teal-800">

                      Read Article

                      <ArrowRight
                        size={20}
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-1"
                      />

                    </div>

                  </div>

                </div>

              </Link>

            );
          })}

          {/* No Results */}

          {filteredArticles.length === 0 && (

            <div className="rounded-2xl bg-white p-12 text-center">

              <h3 className="text-2xl font-bold text-slate-900">
                No articles found
              </h3>

              <p className="mt-3 text-slate-600">
                Try another keyword or category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
                className="mt-6 rounded-xl bg-teal-800 px-6 py-3 font-semibold text-white hover:bg-teal-900"
              >
                Clear Filters
              </button>

            </div>

          )}

        </div>

      </div>

    </section>
  );
}