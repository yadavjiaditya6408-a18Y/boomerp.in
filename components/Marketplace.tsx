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
  Plug,
  X,
} from "lucide-react";

/* ================= INTEGRATION DATA ================= */

const integrations = [
  {
    title: "E-Commerce",
    slug: "e-commerce",
    category: "Sales",
    description:
      "Connect online stores, manage orders and synchronize product information.",
    icon: ShoppingBag,
    color: "#9333EA",
    background: "#F5F3FF",
  },
  {
    title: "Payment Gateway",
    slug: "payment-gateway",
    category: "Finance",
    description:
      "Connect online payment services and simplify payment processing.",
    icon: CreditCard,
    color: "#2563EB",
    background: "#EFF6FF",
  },
  {
    title: "CRM",
    slug: "crm",
    category: "Sales",
    description:
      "Manage customer relationships, sales opportunities and communication.",
    icon: Users,
    color: "#DB2777",
    background: "#FDF2F8",
  },
  {
    title: "Business Analytics",
    slug: "business-analytics",
    category: "Finance",
    description:
      "Explore business reports, financial insights and performance analytics.",
    icon: BarChart3,
    color: "#D97706",
    background: "#FFFBEB",
  },
  {
    title: "Shipping & Logistics",
    slug: "shipping-logistics",
    category: "Operations",
    description:
      "Manage shipments, delivery updates and logistics operations.",
    icon: Truck,
    color: "#16A34A",
    background: "#F0FDF4",
  },
  {
    title: "Barcode Scanner",
    slug: "barcode-scanner",
    category: "Operations",
    description:
      "Simplify product identification, stock tracking and inventory operations.",
    icon: ScanBarcode,
    color: "#0891B2",
    background: "#ECFEFF",
  },
];

const categories = [
  "All",
  "Sales",
  "Finance",
  "Operations",
];

/* ================= MAIN COMPONENT ================= */

export default function Marketplace() {
  const [activeCategory, setActiveCategory] =
    useState("All");

  const [searchQuery, setSearchQuery] =
    useState("");

  const query = searchQuery.trim().toLowerCase();

  const filteredIntegrations = integrations.filter(
    (integration) => {
      const matchesCategory =
        activeCategory === "All" ||
        integration.category === activeCategory;

      const matchesSearch =
        integration.title.toLowerCase().includes(query) ||
        integration.description.toLowerCase().includes(query) ||
        integration.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    }
  );

  return (
    <section
      id="marketplace"
      className="boom-marketplace relative isolate scroll-mt-24 overflow-hidden bg-white py-16 sm:py-20 lg:py-28"
    >

      {/* ================= BACKGROUND ================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 -z-10 size-[450px] rounded-full bg-blue-100/50 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 size-72 rounded-full bg-amber-100/30 blur-[120px]"
      />

      <div className="mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-16">

        {/* ================= TWO COLUMN LAYOUT ================= */}

        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.1fr] xl:gap-20">

          {/* ================= LEFT CONTENT ================= */}

          <div className="boom-integration-content">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#FFF5D9] px-5 py-2 text-sm font-semibold text-[#17345A]">

              <Plug
                size={17}
                aria-hidden="true"
              />

              Integration

            </div>

            {/* MAIN HEADING */}

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#17345A] sm:text-4xl lg:text-[46px] xl:text-[50px]">

              Connect Your

              <span className="block text-[#2563EB]">
                Business Applications
              </span>

            </h2>

            {/* DESCRIPTION */}

            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">

              Discover planned Boom ERP integrations
              for your business applications, from
              e-commerce and payment gateways to
              customer relationship management,
              shipping services and business analytics.

            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">

              Explore how connected systems can help
              simplify business processes and bring
              information together across your organization.

            </p>

            {/* DEMO BUTTON */}

            <div className="mt-8 flex flex-wrap items-center gap-4">

              <Link
                href="/#demo"
                className="group inline-flex items-center justify-center gap-3 rounded-lg bg-[#FFD447] px-7 py-4 text-sm font-bold text-[#17345A] transition-all duration-300 hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
              >

                Get Free Demo

                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform motion-safe:group-hover:translate-x-1"
                />

              </Link>

              <Link
                href="/#contact"
                className="text-sm font-semibold text-[#17345A] hover:text-blue-700 hover:underline"
              >

                Discuss Integrations

              </Link>

            </div>

            {/* ================= OPTIONAL FILTERS ================= */}

            <details className="mt-7 max-w-md">

              <summary className="cursor-pointer text-sm font-medium text-blue-700">

                Filter integration options

              </summary>

              <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-white p-4">

                {/* SEARCH */}

                <div className="relative">

                  <Search
                    size={17}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    aria-label="Search integrations"
                    placeholder="Search integrations..."
                    value={searchQuery}
                    onChange={(event) =>
                      setSearchQuery(event.target.value)
                    }
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-10 pr-10 text-sm text-[#17345A] outline-none focus:border-blue-500"
                  />

                  {searchQuery && (
                    <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-blue-700"
                    >

                      <X
                        size={17}
                        aria-hidden="true"
                      />

                    </button>
                  )}

                </div>

                {/* CATEGORY FILTERS */}

                <div
                  role="group"
                  aria-label="Filter integrations"
                  className="flex flex-wrap gap-2"
                >

                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={
                        activeCategory === category
                      }
                      onClick={() =>
                        setActiveCategory(category)
                      }
                      className={`rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
                        activeCategory === category
                          ? "bg-[#17345A] text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                      }`}
                    >

                      {category}

                    </button>
                  ))}

                </div>

                <p
                  aria-live="polite"
                  className="text-xs text-slate-500"
                >

                  Showing {filteredIntegrations.length} of{" "}
                  {integrations.length} integrations

                </p>

              </div>

            </details>

          </div>

          {/* ================= RIGHT VISUAL ================= */}

          <div className="boom-integration-visual relative min-w-0">

            {/* SOFT VISUAL BACKGROUND */}

            <div
              aria-hidden="true"
              className="absolute inset-8 -z-10 rounded-full bg-linear-to-br from-blue-100/70 via-white to-amber-100/50 blur-3xl"
            />

            {/* ================= FLOATING TILES ================= */}

            {filteredIntegrations.length > 0 ? (

              <div className="grid grid-cols-2 items-center gap-5 py-8 sm:grid-cols-3 sm:gap-6 lg:gap-7">

                {filteredIntegrations.map((integration, index) => {
                  const Icon = integration.icon;

                  return (
                    <div
                      key={integration.slug}
                      className={`boom-floating-tile ${
                        index % 3 === 1
                          ? "sm:mt-10"
                          : index % 3 === 2
                            ? "sm:-mt-5"
                            : ""
                      }`}
                      style={{
                        animationDelay: `${index * 0.65}s`,
                      }}
                    >

                      <Link
                        href={`/marketplace/${integration.slug}`}
                        title={integration.description}
                        className="group flex min-h-[145px] min-w-0 flex-col items-center justify-center rounded-2xl border border-slate-100 bg-white px-3 py-6 text-center shadow-[0_12px_30px_rgba(23,52,90,0.09)] transition-all duration-300 hover:border-blue-200 hover:shadow-[0_20px_40px_rgba(23,52,90,0.15)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 sm:min-h-[160px]"
                      >

                        {/* ================= INTEGRATION ICON ================= */}

                        <div
                          className="mb-4 flex size-14 items-center justify-center rounded-xl transition-transform duration-300 motion-safe:group-hover:scale-110 sm:size-16"
                          style={{
                            color: integration.color,
                            backgroundColor: integration.background,
                          }}
                        >

                          <Icon
                            size={34}
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />

                        </div>

                        {/* ================= INTEGRATION NAME ================= */}

                        <h3 className="text-sm font-bold leading-snug text-[#17345A] transition-colors group-hover:text-blue-700 sm:text-base">

                          {integration.title}

                        </h3>

                      </Link>

                    </div>
                  );
                })}

              </div>

            ) : (

              /* EMPTY STATE */

              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">

                <Search
                  size={32}
                  aria-hidden="true"
                  className="mx-auto mb-4 text-slate-400"
                />

                <h3 className="font-bold text-[#17345A]">

                  No integrations found

                </h3>

                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("All");
                  }}
                  className="mt-5 rounded-lg bg-[#17345A] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >

                  Clear Filters

                </button>

              </div>

            )}

            {/* ================= INTEGRATION STATUS ================= */}

            <p className="mt-3 text-center text-xs font-medium text-slate-500">

              Planned integration options

            </p>

          </div>

        </div>

      </div>

      {/* ================= CUSTOM ANIMATIONS ================= */}

      <style>{`
        @keyframes boomIntegrationReveal {
          from {
            opacity: 0;
            transform: translateY(24px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes boomIntegrationFloat {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-10px);
          }
        }

        .boom-integration-content {
          animation: boomIntegrationReveal 0.8s ease-out both;
        }

        .boom-integration-visual {
          animation: boomIntegrationReveal 1s ease-out both;
        }

        .boom-floating-tile {
          animation-name: boomIntegrationFloat;
          animation-duration: 5s;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }

        .boom-floating-tile:hover,
        .boom-floating-tile:focus-within {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .boom-integration-content,
          .boom-integration-visual,
          .boom-floating-tile {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

    </section>
  );
}