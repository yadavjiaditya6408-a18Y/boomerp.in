"use client";

import { useState } from "react";

import {
  LayoutDashboard,
  Wallet,
  ShoppingCart,
  Boxes,
  BarChart3,
  Package,
  ArrowUpRight,
} from "lucide-react";

const stats = [
  {
    title: "Total Revenue",
    value: "₹3.41 Cr",
    icon: Wallet,
    background: "bg-blue-50",
    iconStyle: "bg-blue-600 text-white",
    textStyle: "text-blue-700",
    border: "border-blue-100",
  },
  {
    title: "Total Orders",
    value: "1,248",
    icon: ShoppingCart,
    background: "bg-violet-50",
    iconStyle: "bg-violet-600 text-white",
    textStyle: "text-violet-700",
    border: "border-violet-100",
  },
  {
    title: "Inventory Items",
    value: "860",
    icon: Boxes,
    background: "bg-emerald-50",
    iconStyle: "bg-emerald-600 text-white",
    textStyle: "text-emerald-700",
    border: "border-emerald-100",
  },
];

const sales = [
  { month: "Jan", value: 42 },
  { month: "Feb", value: 55 },
  { month: "Mar", value: 48 },
  { month: "Apr", value: 66 },
  { month: "May", value: 58 },
  { month: "Jun", value: 72 },
];

const inventory = [
  {
    name: "In Stock",
    value: 72,
    color: "bg-emerald-500",
  },
  {
    name: "Low Stock",
    value: 20,
    color: "bg-amber-500",
  },
  {
    name: "Out of Stock",
    value: 8,
    color: "bg-red-500",
  },
];

const periods = ["6M", "Q1", "Q2"] as const;

type Period = (typeof periods)[number];

export default function DashboardPreview() {

  const [period, setPeriod] = useState<Period>("6M");

  const [selectedMonth, setSelectedMonth] =
    useState<string | null>(null);

  const visibleSales =
    period === "Q1"
      ? sales.slice(0, 3)
      : period === "Q2"
        ? sales.slice(3)
        : sales;

  const totalRevenue = visibleSales.reduce(
    (total, item) => total + item.value,
    0
  );

  const selectedSale = visibleSales.find(
    (item) => item.month === selectedMonth
  );

  return (
    <section
      id="dashboard"
      className="scroll-mt-28 bg-linear-to-b from-slate-50 via-white to-blue-50/50 px-6 py-20 lg:py-24"
    >

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <div className="mb-12 text-center">

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">

            Your Entire Business

            <span className="mt-2 block bg-linear-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">

              at a Glance.

            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">

            Explore how an integrated ERP dashboard brings
            revenue, orders and inventory information
            together in one place.

          </p>

        </div>

        {/* Premium Dashboard Frame */}

        <div className="rounded-[2rem] bg-linear-to-br from-blue-500/40 via-violet-400/30 to-orange-400/30 p-px shadow-2xl shadow-blue-950/10">

          <div className="overflow-hidden rounded-[2rem] bg-white">

            {/* Dashboard Header */}

            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-[#0F172A] px-5 py-5 text-white md:px-8">

              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600">

                  <LayoutDashboard
                    size={25}
                    aria-hidden="true"
                  />

                </div>

                <div>

                  <h3 className="text-lg font-bold">
                    Boom ERP Dashboard
                  </h3>

                  <p className="mt-1 text-sm text-slate-300">
                    Business Overview
                  </p>

                </div>

              </div>

              <span className="rounded-full border border-blue-400/30 bg-blue-500/15 px-4 py-2 text-xs font-semibold text-blue-200">

                Demo Data

              </span>

            </div>

            {/* Dashboard Main Content */}

            <div className="bg-slate-50/80 p-4 md:p-8">

              {/* Statistics Cards */}

              <div className="grid gap-5 sm:grid-cols-3">

                {stats.map((stat) => {

                  const Icon = stat.icon;

                  return (

                    <article
                      key={stat.title}
                      className={`rounded-2xl border p-6 shadow-sm transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg ${stat.background} ${stat.border}`}
                    >

                      <div className="mb-5 flex items-center justify-between">

                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.iconStyle}`}>

                          <Icon
                            size={25}
                            aria-hidden="true"
                          />

                        </div>

                        <ArrowUpRight
                          size={20}
                          className={stat.textStyle}
                          aria-hidden="true"
                        />

                      </div>

                      <p className="text-sm font-medium text-slate-600">

                        {stat.title}

                      </p>

                      <h4 className={`mt-2 text-3xl font-bold tabular-nums lg:text-4xl ${stat.textStyle}`}>

                        {stat.value}

                      </h4>

                    </article>

                  );
                })}

              </div>

              {/* Analytics Grid */}

              <div className="mt-6 grid gap-6 lg:grid-cols-5">

                {/* Revenue Analytics */}

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7 lg:col-span-3">

                  <div className="flex flex-wrap items-start justify-between gap-4">

                    <div>

                      <div className="flex items-center gap-2">

                        <BarChart3
                          size={22}
                          className="text-blue-600"
                          aria-hidden="true"
                        />

                        <h4 className="text-xl font-bold text-slate-900">

                          Revenue Analytics

                        </h4>

                      </div>

                      <p className="mt-2 text-sm text-slate-500">

                        Monthly revenue in ₹ lakh

                      </p>

                    </div>

                    {/* Working Period Filters */}

                    <div className="flex gap-1 rounded-lg bg-slate-100 p-1">

                      {periods.map((item) => (

                        <button
                          key={item}
                          type="button"
                          aria-pressed={period === item}
                          onClick={() => {
                            setPeriod(item);
                            setSelectedMonth(null);
                          }}
                          className={`rounded-md px-3 py-2 text-sm font-semibold transition ${
                            period === item
                              ? "bg-blue-600 text-white shadow-sm"
                              : "text-slate-600 hover:bg-white"
                          }`}
                        >

                          {item}

                        </button>

                      ))}

                    </div>

                  </div>

                  {/* Revenue Amount */}

                  <div className="mt-6 rounded-xl bg-blue-50 px-5 py-4">

                    <p className="text-sm text-slate-600">

                      {period === "6M"
                        ? "January – June"
                        : period === "Q1"
                          ? "January – March"
                          : "April – June"}

                    </p>

                    <p className="mt-1 text-3xl font-bold text-blue-700">

                      ₹{(totalRevenue / 100).toFixed(2)} Cr

                    </p>

                  </div>

                  {/* Interactive Bar Chart */}

                  <div
                    className="mt-8 grid gap-3"
                    style={{
                      gridTemplateColumns: `repeat(${visibleSales.length}, minmax(0, 1fr))`,
                    }}
                  >

                    {visibleSales.map((item, index) => (

                      <button
                        key={item.month}
                        type="button"
                        aria-label={`${item.month}: ${item.value} lakh rupees revenue`}
                        aria-pressed={selectedMonth === item.month}
                        onClick={() =>
                          setSelectedMonth(
                            selectedMonth === item.month
                              ? null
                              : item.month
                          )
                        }
                        className="group flex flex-col items-center rounded-lg focus-visible:outline-2 focus-visible:outline-blue-600"
                      >

                        <div className="flex h-44 w-full flex-col items-center justify-end">

                          <span className="mb-2 text-sm font-semibold text-slate-600">

                            {item.value}

                          </span>

                          <div
                            className={`w-full max-w-14 rounded-t-xl transition-all duration-300 group-hover:brightness-110 ${
                              selectedMonth === item.month
                                ? "bg-linear-to-t from-orange-600 to-amber-400"
                                : index % 2 === 0
                                  ? "bg-linear-to-t from-blue-700 to-blue-400"
                                  : "bg-linear-to-t from-violet-700 to-violet-400"
                            }`}
                            style={{
                              height: `${item.value * 1.9}px`,
                            }}
                          />

                        </div>

                        <span className="mt-3 text-xs font-medium text-slate-600 sm:text-sm">

                          {item.month}

                        </span>

                      </button>

                    ))}

                  </div>

                  {/* Selected Chart Value */}

                  <div
                    role="status"
                    className="mt-5 rounded-lg bg-slate-50 p-3 text-center text-sm text-slate-600"
                  >

                    {selectedSale
                      ? `${selectedSale.month} revenue: ₹${selectedSale.value} lakh`
                      : "Select any chart bar to explore monthly revenue."}

                  </div>

                </div>

                {/* Inventory Overview */}

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7 lg:col-span-2">

                  <div className="flex items-center gap-2">

                    <Package
                      size={23}
                      className="text-emerald-600"
                      aria-hidden="true"
                    />

                    <h4 className="text-xl font-bold text-slate-900">

                      Inventory Overview

                    </h4>

                  </div>

                  <p className="mt-2 text-sm text-slate-500">

                    Sample inventory stock distribution

                  </p>

                  {/* Donut Chart */}

                  <div className="my-8 flex justify-center">

                    <div
                      role="img"
                      aria-label="Inventory distribution: 72 percent in stock, 20 percent low stock, 8 percent out of stock"
                      className="relative flex h-44 w-44 items-center justify-center rounded-full sm:h-52 sm:w-52"
                      style={{
                        background:
                          "conic-gradient(#10B981 0% 72%, #F59E0B 72% 92%, #EF4444 92% 100%)",
                      }}
                    >

                      <div className="flex h-[72%] w-[72%] flex-col items-center justify-center rounded-full bg-white shadow-inner">

                        <span className="text-4xl font-bold text-slate-900">

                          860

                        </span>

                        <span className="mt-1 text-sm text-slate-500">

                          Total Items

                        </span>

                      </div>

                    </div>

                  </div>

                  {/* Inventory Status */}

                  <div className="space-y-5">

                    {inventory.map((item) => (

                      <div key={item.name}>

                        <div className="mb-2 flex items-center justify-between gap-3">

                          <div className="flex items-center gap-2 text-sm font-medium text-slate-700">

                            <span
                              className={`h-3 w-3 rounded-full ${item.color}`}
                            />

                            {item.name}

                          </div>

                          <span className="text-sm font-bold text-slate-900">

                            {item.value}%

                          </span>

                        </div>

                        <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">

                          <div
                            className={`h-full rounded-full ${item.color}`}
                            style={{
                              width: `${item.value}%`,
                            }}
                          />

                        </div>

                      </div>

                    ))}

                  </div>

                </div>

              </div>

              {/* Dashboard Information */}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-xs text-slate-500">

                <p>
                  Illustrative business dashboard using sample data.
                </p>

                <p className="font-medium text-blue-700">
                  Powered by Boom ERP — Preview
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}