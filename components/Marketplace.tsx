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
} from "lucide-react";

const integrations = [
  {
    title: "Payment Gateway",
    slug: "payment-gateway",
    category: "Finance",
    description:
      "Connect online payment services and simplify payment processing.",
    icon: CreditCard,
  },
  {
    title: "E-Commerce",
    slug: "e-commerce",
    category: "Sales",
    description:
      "Connect online stores, manage orders and synchronize product information.",
    icon: ShoppingBag,
  },
  {
    title: "CRM",
    slug: "crm",
    category: "Sales",
    description:
      "Manage customer relationships, sales opportunities and communication.",
    icon: Users,
  },
  {
    title: "Shipping & Logistics",
    slug: "shipping-logistics",
    category: "Operations",
    description:
      "Manage shipments, delivery updates and logistics operations.",
    icon: Truck,
  },
  {
    title: "Business Analytics",
    slug: "business-analytics",
    category: "Finance",
    description:
      "Explore business reports, financial insights and performance analytics.",
    icon: BarChart3,
  },
  {
    title: "Barcode Scanner",
    slug: "barcode-scanner",
    category: "Operations",
    description:
      "Simplify product identification, stock tracking and inventory operations.",
    icon: ScanBarcode,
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

  return (

    <section
      id="marketplace"
      className="scroll-mt-28 bg-teal-50 px-6 py-20"
    >

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <div className="text-center">

          <h2 className="text-3xl font-bold text-slate-900 md:text-5xl">
            Connect Your Business Tools
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Explore planned ERP integrations designed to connect
            your business applications and simplify operations.
          </p>

        </div>

        {/* Search Bar */}

        <div className="relative mx-auto mt-10 max-w-2xl">

          <Search
            size={22}
            aria-hidden="true"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="search"
            aria-label="Search integrations"
            placeholder="Search integrations..."
            value={searchQuery}
            onChange={(event) =>
              setSearchQuery(event.target.value)
            }
            className="w-full rounded-xl border border-slate-300 bg-white py-4 pl-12 pr-5 text-slate-700 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          />

        </div>

        {/* Category Filter Buttons */}

        <div className="my-10 flex flex-wrap justify-center gap-4">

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

        {/* No Search Results */}

        {filteredIntegrations.length === 0 && (

          <div
            role="status"
            className="rounded-2xl border border-slate-200 bg-white p-12 text-center"
          >

            <Search
              size={40}
              aria-hidden="true"
              className="mx-auto mb-4 text-teal-600"
            />

            <h3 className="text-xl font-semibold text-slate-900">
              No integrations found
            </h3>

            <p className="mt-3 text-slate-600">
              Try another keyword or select a different category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
              className="mt-6 rounded-lg bg-teal-800 px-6 py-3 font-semibold text-white transition hover:bg-teal-900"
            >
              Clear Filters
            </button>

          </div>

        )}

        {/* Clickable Integration Cards */}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {filteredIntegrations.map((integration) => {

            const Icon = integration.icon;

            return (

              <Link
                key={integration.slug}
                href={`/marketplace/${integration.slug}`}
                className="group flex cursor-pointer flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal-500 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-teal-700"
              >

                {/* Icon */}

                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-100 text-teal-700">

                  <Icon size={32} />

                </div>

                {/* Category */}

                <p className="mb-2 text-sm font-semibold text-teal-700">

                  {integration.category}

                </p>

                {/* Title */}

                <h3 className="mb-4 text-2xl font-bold text-slate-900">

                  {integration.title}

                </h3>

                {/* Description */}

                <p className="mb-6 leading-7 text-slate-600">

                  {integration.description}

                </p>

                {/* View Details */}

                <div className="mt-auto flex items-center gap-2 font-semibold text-teal-700 group-hover:text-teal-900">

                  View Details

                  <ArrowRight
                    size={19}
                    className="transition-transform group-hover:translate-x-1"
                  />

                </div>

              </Link>

            );

          })}

        </div>

      </div>

    </section>

  );

}