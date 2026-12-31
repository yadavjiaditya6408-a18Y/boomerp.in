"use client";

import { useState } from "react";
import Link from "next/link";

import {
  CreditCard,
  ShoppingBag,
  Users,
  Truck,
  BarChart3,
  ScanBarcode,
  Search,
  ArrowRight,
  ArrowUpRight,
  Plug,
  X,
} from "lucide-react";

const integrations = [
  {
    title: "Payment Gateway",
    slug: "payment-gateway",
    category: "Finance",
    description:
      "Connect online payment services and simplify payment processing.",
    icon: CreditCard,
    iconStyle: "bg-blue-500/15 text-blue-300",
    accent: "text-blue-300",
    border: "hover:border-blue-400/60",
  },
  {
    title: "E-Commerce",
    slug: "e-commerce",
    category: "Sales",
    description:
      "Connect online stores, manage orders and synchronize product information.",
    icon: ShoppingBag,
    iconStyle: "bg-violet-500/15 text-violet-300",
    accent: "text-violet-300",
    border: "hover:border-violet-400/60",
  },
  {
    title: "CRM",
    slug: "crm",
    category: "Sales",
    description:
      "Manage customer relationships, sales opportunities and communication.",
    icon: Users,
    iconStyle: "bg-pink-500/15 text-pink-300",
    accent: "text-pink-300",
    border: "hover:border-pink-400/60",
  },
  {
    title: "Shipping & Logistics",
    slug: "shipping-logistics",
    category: "Operations",
    description:
      "Manage shipments, delivery updates and logistics operations.",
    icon: Truck,
    iconStyle: "bg-orange-500/15 text-orange-300",
    accent: "text-orange-300",
    border: "hover:border-orange-400/60",
  },
  {
    title: "Business Analytics",
    slug: "business-analytics",
    category: "Finance",
    description:
      "Explore business reports, financial insights and performance analytics.",
    icon: BarChart3,
    iconStyle: "bg-emerald-500/15 text-emerald-300",
    accent: "text-emerald-300",
    border: "hover:border-emerald-400/60",
  },
  {
    title: "Barcode Scanner",
    slug: "barcode-scanner",
    category: "Operations",
    description:
      "Simplify product identification, stock tracking and inventory operations.",
    icon: ScanBarcode,
    iconStyle: "bg-cyan-500/15 text-cyan-300",
    accent: "text-cyan-300",
    border: "hover:border-cyan-400/60",
  },
];

const categories = [
  "All",
  "Sales",
  "Finance",
  "Operations",
];

export default function Marketplace() {

  const [activeCategory, setActiveCategory] = useState("All");

  const [searchQuery, setSearchQuery] = useState("");

  const filteredIntegrations = integrations.filter(
    (integration) => {

      const matchesCategory =
        activeCategory === "All" ||
        integration.category === activeCategory;

      const query = searchQuery.trim().toLowerCase();

      const matchesSearch =
        integration.title.toLowerCase().includes(query) ||
        integration.description.toLowerCase().includes(query) ||
        integration.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;

    }
  );

  const clearFilters = () => {

    setSearchQuery("");
    setActiveCategory("All");

  };

  return (
    <section
      id="marketplace"
      className="relative isolate scroll-mt-28 overflow-hidden bg-slate-950 px-6 py-20 lg:py-28"
    >

      {/* Premium Background */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-[#0B1224] via-blue-950 to-indigo-950"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 -z-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-violet-600/25 blur-[130px]"
      />

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <div className="mb-12 text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">

            <Plug size={18} aria-hidden="true" />

            Integration Marketplace

          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl">

            Connect More.

            <span className="mt-2 block bg-linear-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">

              Achieve More.

            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-300">

            Explore planned ERP integrations designed to connect
            your business applications and build a more connected
            digital ecosystem.

          </p>

          {/* Search Bar */}

          <div className="relative mx-auto mt-8 max-w-xl">

            <Search
              size={22}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              aria-label="Search integrations"
              placeholder="Search integrations..."
              value={searchQuery}
              onChange={(event) =>
                setSearchQuery(event.target.value)
              }
              className="w-full rounded-2xl border border-white/15 bg-white/10 py-4 pl-12 pr-12 text-white placeholder:text-slate-400 backdrop-blur-sm transition focus:border-blue-400 focus:outline-2 focus:outline-blue-400 [&::-webkit-search-cancel-button]:hidden"
            />

            {searchQuery && (

              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
              >

                <X size={20} aria-hidden="true" />

              </button>

            )}

          </div>

        </div>

        {/* Marketplace Filters */}

        <div className="mb-8 flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm md:flex-row md:items-center md:justify-between">

          <div
            role="group"
            aria-label="Filter integrations"
            className="flex flex-wrap gap-2"
          >

            {categories.map((category) => (

              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 ${
                  activeCategory === category
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                    : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/15 hover:text-white"
                }`}
              >

                {category}

              </button>

            ))}

          </div>

          <p
            role="status"
            className="px-2 text-sm text-slate-400"
          >

            Showing{" "}

            <span className="font-semibold text-white">

              {filteredIntegrations.length}

            </span>

            {" "}of {integrations.length} integrations

          </p>

        </div>

        {/* Integration Cards */}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {filteredIntegrations.map((integration) => {

            const Icon = integration.icon;

            return (

              <Link
                key={integration.slug}
                href={`/marketplace/${integration.slug}`}
                className={`group relative flex min-h-[310px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all duration-300 motion-safe:hover:-translate-y-1 hover:bg-white/10 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 ${integration.border}`}
              >

                {/* Integration Icon & Arrow */}

                <div className="flex items-center justify-between gap-4">

                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl transition-transform duration-300 motion-safe:group-hover:scale-110 ${integration.iconStyle}`}
                  >

                    <Icon
                      size={32}
                      aria-hidden="true"
                    />

                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition group-hover:bg-white/15 group-hover:text-white">

                    <ArrowUpRight
                      size={20}
                      aria-hidden="true"
                    />

                  </div>

                </div>

                {/* Integration Metadata */}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">

                  <p
                    className={`text-sm font-semibold ${integration.accent}`}
                  >

                    {integration.category}

                  </p>

                  {/* Planned Integration Status */}

                  <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-300">

                    Planned Integration

                  </span>

                </div>

                {/* Title */}

                <h3 className="mt-4 text-xl font-bold tracking-tight text-white md:text-2xl">

                  {integration.title}

                </h3>

                {/* Description */}

                <p className="mb-7 mt-4 text-sm leading-7 text-slate-300">

                  {integration.description}

                </p>

                {/* Integration Details */}

                <div
                  className={`mt-auto flex items-center gap-3 border-t border-white/10 pt-5 font-semibold ${integration.accent}`}
                >

                  View Details

                  <ArrowRight
                    size={19}
                    aria-hidden="true"
                    className="transition-transform motion-safe:group-hover:translate-x-1"
                  />

                </div>

              </Link>

            );

          })}

        </div>

        {/* Empty Results */}

        {filteredIntegrations.length === 0 && (

          <div className="rounded-3xl border border-dashed border-white/20 bg-white/5 p-12 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-300">

              <Search size={32} aria-hidden="true" />

            </div>

            <h3 className="mt-5 text-2xl font-bold text-white">

              No integrations found

            </h3>

            <p className="mt-3 text-slate-400">

              Try another keyword or select a different category.

            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
            >

              Clear Filters

            </button>

          </div>

        )}

        {/* Bottom CTA */}

        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/15 bg-linear-to-r from-blue-600/15 to-violet-600/15 p-7 md:flex-row md:items-center lg:p-9">

          <div>

            <h3 className="text-2xl font-bold text-white">

              Have an integration requirement?

            </h3>

            <p className="mt-3 leading-7 text-slate-300">

              Discuss your business applications and integration
              requirements with our team.

            </p>

          </div>

          <Link
            href="/#contact"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
          >

            Contact Our Team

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