"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Calculator,
  ShoppingBag,
  Boxes,
  Warehouse,
  Factory,
  Landmark,
  Users,
  ShoppingCart,
  Store,
  PackageCheck,
  Filter,
  TrendingUp,
  Wrench,
  ClipboardList,
  Ruler,
  ListChecks,
  Layers3,
  ArrowUpRight,
  ArrowRight,
  Search,
  X,
} from "lucide-react";

const categories = [
  "All Modules",
  "Finance",
  "Operations",
  "Sales",
  "Workforce",
  "Projects",
] as const;

type Category = (typeof categories)[number];

const categoryStyles = {
  Finance: {
    icon: "bg-blue-500/15 text-blue-300",
    text: "text-blue-300",
    border: "hover:border-blue-400/60",
    glow: "hover:shadow-blue-500/10",
  },

  Operations: {
    icon: "bg-teal-500/15 text-teal-300",
    text: "text-teal-300",
    border: "hover:border-teal-400/60",
    glow: "hover:shadow-teal-500/10",
  },

  Sales: {
    icon: "bg-orange-500/15 text-orange-300",
    text: "text-orange-300",
    border: "hover:border-orange-400/60",
    glow: "hover:shadow-orange-500/10",
  },

  Workforce: {
    icon: "bg-pink-500/15 text-pink-300",
    text: "text-pink-300",
    border: "hover:border-pink-400/60",
    glow: "hover:shadow-pink-500/10",
  },

  Projects: {
    icon: "bg-violet-500/15 text-violet-300",
    text: "text-violet-300",
    border: "hover:border-violet-400/60",
    glow: "hover:shadow-violet-500/10",
  },
};

const modules = [
  {
    title: "Finance & Accounting",
    description: "Manage financial records and accounting operations.",
    icon: Calculator,
    category: "Finance",
    href: "/solution/finance-accounting",
  },
  {
    title: "Procurement",
    description: "Simplify purchasing and supplier management.",
    icon: ShoppingBag,
    category: "Operations",
    href: "/solution/procurement",
  },
  {
    title: "Inventory",
    description: "Track products, stock levels and inventory movements.",
    icon: Boxes,
    category: "Operations",
    href: "/solution/inventory-management",
  },
  {
    title: "Warehouse Management",
    description: "Organize warehouse and stock operations.",
    icon: Warehouse,
    category: "Operations",
    href: "/products/warehouse-management",
  },
  {
    title: "Manufacturing",
    description: "Manage production planning and manufacturing workflows.",
    icon: Factory,
    category: "Operations",
    href: "/solution/manufacturing",
  },
  {
    title: "Fixed Assets",
    description: "Manage business assets and asset records.",
    icon: Landmark,
    category: "Finance",
    href: "/solution/fixed-assets",
  },
  {
    title: "Human Resources",
    description: "Manage employees, attendance and payroll.",
    icon: Users,
    category: "Workforce",
    href: "/products/hrm",
  },
  {
    title: "Sales",
    description: "Manage sales activities and customer orders.",
    icon: ShoppingCart,
    category: "Sales",
    href: "/solution/sales-management",
  },
  {
    title: "Point of Sale",
    description: "Simplify retail billing and transactions.",
    icon: Store,
    category: "Sales",
    href: "/products/pos",
  },
  {
    title: "Online Order Management",
    description: "Organize online orders and fulfillment activities.",
    icon: PackageCheck,
    category: "Sales",
    href: "/solution/online-order-management",
  },
  {
    title: "Pipeline Management",
    description: "Track sales opportunities and pipelines.",
    icon: Filter,
    category: "Sales",
    href: "/solution/pipeline-management",
  },
  {
    title: "Sales Force Automation",
    description: "Connect sales teams and customer relationships.",
    icon: TrendingUp,
    category: "Sales",
    href: "/products/sfa",
  },
  {
    title: "Workshop Management",
    description: "Organize workshop activities and resources.",
    icon: Wrench,
    category: "Operations",
    href: "/solution/workshop-management",
  },
  {
    title: "Project Management",
    description: "Plan projects, resources and project activities.",
    icon: ClipboardList,
    category: "Projects",
    href: "/solution/project-management",
  },
  {
    title: "Quantity Surveying",
    description: "Manage quantities and project cost estimates.",
    icon: Ruler,
    category: "Projects",
    href: "/solution/quantity-surveying",
  },
  {
    title: "Task Management",
    description: "Organize daily tasks and team responsibilities.",
    icon: ListChecks,
    category: "Projects",
    href: "/solution/task-management",
  },
] as const;

export default function ERPModules() {

  const [activeCategory, setActiveCategory] =
    useState<Category>("All Modules");

  const [searchQuery, setSearchQuery] = useState("");

  const filteredModules = modules.filter((item) => {

    const matchesCategory =
      activeCategory === "All Modules" ||
      item.category === activeCategory;

    const query = searchQuery.trim().toLowerCase();

    const matchesSearch =
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;

  });

  const resetFilters = () => {
    setActiveCategory("All Modules");
    setSearchQuery("");
  };

  return (
    <section
      id="erp-modules"
      className="relative isolate scroll-mt-28 overflow-hidden bg-slate-950 px-6 py-20 lg:py-28"
    >

      {/* Premium Background */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-[#0B1224] via-slate-900 to-indigo-950"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 -z-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[140px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-violet-600/20 blur-[140px]"
      />

      {/* Main Container */}

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

          <div className="max-w-3xl">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">

              <Layers3 size={18} aria-hidden="true" />

              ERP Modules

            </div>

            <h2 className="text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl">

              Every Module.

              <span className="mt-2 block bg-linear-to-r from-blue-400 via-sky-300 to-violet-400 bg-clip-text text-transparent">

                One Connected Ecosystem.

              </span>

            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">

              Connect finance, sales, operations and every
              department of your business through one
              integrated ERP platform.

            </p>

          </div>

          {/* Module Count */}

          <div className="flex w-fit shrink-0 items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-sm">

            <span className="text-4xl font-bold text-blue-300">

              {modules.length}

            </span>

            <div>

              <p className="font-semibold text-white">

                ERP Modules

              </p>

              <p className="mt-1 text-sm text-slate-400">

                Across your business

              </p>

            </div>

          </div>

        </div>

        {/* Module Explorer Toolbar */}

        <div className="mb-8 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm md:p-5">

          <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">

            {/* Category Filters */}

            <div
              role="group"
              aria-label="Filter ERP modules"
              className="flex flex-wrap gap-2"
            >

              {categories.map((category) => (

                <button
                  key={category}
                  type="button"
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 ${
                    activeCategory === category
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                      : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >

                  {category}

                </button>

              ))}

            </div>

            {/* Search Box */}

            <div className="relative w-full xl:max-w-xs">

              <Search
                size={19}
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="search"
                aria-label="Search ERP modules"
                value={searchQuery}
                onChange={(event) =>
                  setSearchQuery(event.target.value)
                }
                placeholder="Search modules..."
                className="w-full rounded-xl border border-white/15 bg-slate-950/60 py-3 pl-12 pr-12 text-sm text-white placeholder:text-slate-400 focus:border-blue-400 focus:outline-2 focus:outline-blue-400 [&::-webkit-search-cancel-button]:hidden"
              />

              {searchQuery && (

                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
                >

                  <X size={18} aria-hidden="true" />

                </button>

              )}

            </div>

          </div>

        </div>

        {/* Filter Results */}

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

          <p
            role="status"
            className="text-sm text-slate-400"
          >

            Showing{" "}

            <span className="font-semibold text-white">

              {filteredModules.length}

            </span>

            {" "}of {modules.length} modules

          </p>

          {(activeCategory !== "All Modules" ||
            searchQuery !== "") && (

            <button
              type="button"
              onClick={resetFilters}
              className="text-sm font-semibold text-blue-300 hover:text-blue-200"
            >

              Reset Filters

            </button>

          )}

        </div>

        {/* ERP Module Cards */}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {filteredModules.map((item) => {

            const Icon = item.icon;

            const styles = categoryStyles[item.category];

            return (

              <Link
                key={item.title}
                href={item.href}
                className={`group relative flex min-h-[275px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-800/50 p-6 backdrop-blur-sm transition-all duration-300 motion-safe:hover:-translate-y-1 hover:bg-slate-800/90 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 ${styles.border} ${styles.glow}`}
              >

                {/* Module Icon & Arrow */}

                <div className="flex items-center justify-between gap-4">

                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${styles.icon}`}
                  >

                    <Icon
                      size={28}
                      aria-hidden="true"
                    />

                  </div>

                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition-colors group-hover:bg-white/15 group-hover:text-white">

                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                    />

                  </div>

                </div>

                {/* Module Category */}

                <p
                  className={`mt-5 text-xs font-semibold uppercase tracking-wider ${styles.text}`}
                >

                  {item.category}

                </p>

                {/* Module Name */}

                <h3 className="mt-2 text-lg font-bold leading-6 text-white">

                  {item.title}

                </h3>

                {/* Module Description */}

                <p className="mb-5 mt-3 text-sm leading-6 text-slate-400">

                  {item.description}

                </p>

                {/* Explore Module */}

                <div
                  className={`mt-auto flex items-center gap-2 border-t border-white/10 pt-4 text-sm font-semibold ${styles.text}`}
                >

                  Explore Module

                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform motion-safe:group-hover:translate-x-1"
                  />

                </div>

              </Link>

            );

          })}

        </div>

        {/* Empty Search Result */}

        {filteredModules.length === 0 && (

          <div className="rounded-3xl border border-dashed border-white/20 bg-white/5 px-6 py-16 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-slate-400">

              <Search size={30} aria-hidden="true" />

            </div>

            <h3 className="mt-5 text-2xl font-bold text-white">

              No modules found

            </h3>

            <p className="mt-3 text-slate-400">

              Try a different search or select another category.

            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
            >

              View All Modules

            </button>

          </div>

        )}

        {/* Bottom CTA */}

        <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-3xl border border-blue-400/20 bg-linear-to-r from-blue-600/15 to-violet-600/15 p-7 md:flex-row lg:p-9">

          <div>

            <h3 className="text-2xl font-bold text-white">

              Explore ERP for your business.

            </h3>

            <p className="mt-3 leading-7 text-slate-300">

              Find the right combination of modules for
              your business requirements.

            </p>

          </div>

          <Link
            href="/#demo"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
          >

            Request Free Demo

            <ArrowRight size={20} aria-hidden="true" />

          </Link>

        </div>

      </div>

      {/* Bottom Gradient Line */}

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1 bg-linear-to-r from-blue-600 via-violet-500 to-orange-400"
      />

    </section>
  );
}