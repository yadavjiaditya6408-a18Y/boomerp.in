"use client";

import { useState } from "react";
import Link from "next/link";

import {
  BookOpen,
  ClipboardList,
  Boxes,
  Search,
  ArrowRight,
  ArrowUpRight,
  X,
  BookOpenText,
} from "lucide-react";

const articles = [
  {
    slug: "what-is-erp",
    category: "ERP Guide",
    title: "What is ERP and Why Does Your Business Need It?",
    description:
      "Understand how ERP connects different departments and simplifies business operations.",
    icon: BookOpen,
    gradient: "from-blue-700 via-blue-900 to-indigo-950",
    iconStyle: "bg-blue-100 text-blue-700",
    accent: "text-blue-700",
    border: "hover:border-blue-300",
  },
  {
    slug: "procurement-process",
    category: "Procurement",
    title: "Understanding the Procurement Process",
    description:
      "Learn how businesses manage suppliers, purchasing and procurement activities.",
    icon: ClipboardList,
    gradient: "from-orange-500 to-orange-800",
    iconStyle: "bg-orange-100 text-orange-700",
    accent: "text-orange-700",
    border: "hover:border-orange-300",
  },
  {
    slug: "inventory-management",
    category: "Inventory",
    title: "Benefits of Inventory Management",
    description:
      "Discover how inventory management helps businesses track and control stock.",
    icon: Boxes,
    gradient: "from-emerald-600 to-teal-900",
    iconStyle: "bg-emerald-100 text-emerald-700",
    accent: "text-emerald-700",
    border: "hover:border-emerald-300",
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

  const resetFilters = () => {

    setSearch("");
    setActiveCategory("All");

  };

  const showFeaturedLayout =
    activeCategory === "All" && search.trim() === "";

  return (
    <section
      id="resources"
      className="relative isolate scroll-mt-28 overflow-hidden bg-slate-50 px-6 py-20 lg:py-28"
    >

      {/* Background Effects */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 -z-10 h-96 w-96 rounded-full bg-blue-100/70 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-violet-100/60 blur-[120px]"
      />

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

          <div className="max-w-3xl">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">

              <BookOpenText size={18} aria-hidden="true" />

              Resources & Insights

            </div>

            <h2 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">

              Knowledge That

              <span className="mt-2 block bg-linear-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">

                Moves Business Forward.

              </span>

            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">

              Explore helpful ERP articles, business guides and
              practical insights to improve your understanding
              of connected business operations.

            </p>

          </div>

          {/* View All Resources */}

          <Link
            href="/resources"
            className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-xl border border-blue-200 bg-white px-6 py-3 font-semibold text-blue-700 transition hover:border-blue-600 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >

            View All Resources

            <ArrowRight
              size={19}
              aria-hidden="true"
              className="transition-transform motion-safe:group-hover:translate-x-1"
            />

          </Link>

        </div>

        {/* Search & Category Toolbar */}

        <div className="mb-8 flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm xl:flex-row xl:items-center xl:justify-between">

          {/* Category Filters */}

          <div
            role="group"
            aria-label="Filter resource articles"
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

          {/* Search Input */}

          <div className="relative w-full xl:max-w-sm">

            <Search
              size={20}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              aria-label="Search articles"
              placeholder="Search articles..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-12 text-sm text-slate-800 transition focus:border-blue-500 focus:outline-2 focus:outline-blue-500 [&::-webkit-search-cancel-button]:hidden"
            />

            {search && (

              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-500 transition hover:bg-slate-200 hover:text-slate-800"
              >

                <X size={18} aria-hidden="true" />

              </button>

            )}

          </div>

        </div>

        {/* Result Count */}

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

          <p
            role="status"
            className="text-sm font-medium text-slate-500"
          >

            Showing {filteredArticles.length} of {articles.length} articles

          </p>

          {(activeCategory !== "All" || search !== "") && (

            <button
              type="button"
              onClick={resetFilters}
              className="text-sm font-semibold text-blue-700 hover:text-blue-900"
            >

              Reset Filters

            </button>

          )}

        </div>

        {/* Article Grid */}

        <div
          className={`grid gap-6 ${
            showFeaturedLayout
              ? "lg:grid-cols-2"
              : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >

          {filteredArticles.map((article) => {

            const Icon = article.icon;

            const isFeatured =
              showFeaturedLayout &&
              article.slug === "what-is-erp";

            return (

              <Link
                key={article.slug}
                href={`/resources/${article.slug}`}
                className={`group flex overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${article.border} ${
                  isFeatured
                    ? "flex-col lg:row-span-2"
                    : showFeaturedLayout
                      ? "flex-col sm:flex-row"
                      : "flex-col"
                }`}
              >

                {/* Article Visual */}

                <div
                  className={`relative isolate flex shrink-0 items-center justify-center overflow-hidden bg-linear-to-br ${article.gradient} ${
                    isFeatured
                      ? "h-64 md:h-72"
                      : showFeaturedLayout
                        ? "h-44 sm:h-auto sm:min-h-48 sm:w-40"
                        : "h-48"
                  }`}
                >

                  {/* Background Pattern */}

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 opacity-10 [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:30px_30px]"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full bg-white/15 blur-3xl"
                  />

                  {/* Article Icon */}

                  <div
                    className={`flex items-center justify-center rounded-3xl border border-white/25 bg-white/15 text-white shadow-xl backdrop-blur-sm transition-transform duration-300 motion-safe:group-hover:scale-110 ${
                      isFeatured ? "h-32 w-32" : "h-20 w-20"
                    }`}
                  >

                    <Icon
                      size={isFeatured ? 64 : 38}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />

                  </div>

                  {isFeatured && (

                    <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm">

                      Featured Guide

                    </span>

                  )}

                  <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white">

                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                    />

                  </div>

                </div>

                {/* Article Content */}

                <div className="flex flex-1 flex-col p-6 md:p-7">

                  {/* Article Category */}

                  <span
                    className={`mb-4 w-fit rounded-full px-3 py-1 text-xs font-semibold ${article.iconStyle}`}
                  >

                    {article.category}

                  </span>

                  {/* Article Title */}

                  <h3
                    className={`font-bold leading-tight tracking-tight text-slate-900 ${
                      isFeatured
                        ? "text-2xl md:text-3xl"
                        : "text-xl"
                    }`}
                  >

                    {article.title}

                  </h3>

                  {/* Description */}

                  <p className="mb-6 mt-4 leading-7 text-slate-600">

                    {article.description}

                  </p>

                  {/* Read Article */}

                  <div
                    className={`mt-auto flex items-center gap-3 border-t border-slate-200 pt-5 font-semibold ${article.accent}`}
                  >

                    Read Article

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

        {/* No Results */}

        {filteredArticles.length === 0 && (

          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">

              <Search
                size={32}
                aria-hidden="true"
              />

            </div>

            <h3 className="mt-5 text-2xl font-bold text-slate-900">

              No articles found

            </h3>

            <p className="mt-3 text-slate-600">

              Try another keyword or select a different category.

            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >

              Clear Filters

            </button>

          </div>

        )}

      </div>

    </section>
  );
}