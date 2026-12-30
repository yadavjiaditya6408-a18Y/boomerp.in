"use client";

import { useState } from "react";

import {
  CreditCard,
  ShoppingBag,
  Users,
  Truck,
  BarChart3,
  ScanBarcode,
} from "lucide-react";

const integrations = [
  {
    title: "Payment Gateway",
    category: "Finance",
    description:
      "Connect online payment services and simplify payment processing.",
    icon: CreditCard,
  },
  {
    title: "E-Commerce",
    category: "Sales",
    description:
      "Connect online stores, manage orders and synchronize product information.",
    icon: ShoppingBag,
  },
  {
    title: "CRM",
    category: "Sales",
    description:
      "Manage customer relationships, sales opportunities and communication.",
    icon: Users,
  },
  {
    title: "Shipping & Logistics",
    category: "Operations",
    description:
      "Manage shipments, delivery updates and logistics operations.",
    icon: Truck,
  },
  {
    title: "Business Analytics",
    category: "Finance",
    description:
      "Explore business reports, financial insights and performance analytics.",
    icon: BarChart3,
  },
  {
    title: "Barcode Scanner",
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

  const filteredIntegrations = integrations.filter(
    (integration) =>
      activeCategory === "All" ||
      integration.category === activeCategory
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

        {/* Integration Cards */}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {filteredIntegrations.map((integration) => {

            const Icon = integration.icon;

            return (

              <article
                key={integration.title}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal-500 hover:shadow-lg"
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

                <p className="leading-7 text-slate-600">

                  {integration.description}

                </p>

              </article>

            );
          })}

        </div>

      </div>

    </section>
  );
}