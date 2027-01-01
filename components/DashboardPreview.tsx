"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import {
  LayoutDashboard,
  Calculator,
  ShoppingCart,
  Boxes,
  Factory,
  Warehouse,
  Users,
  BarChart3,
  ArrowUpRight,
  Layers3,
} from "lucide-react";

/* ================= FINANCE DATA ================= */

const financeData = [
  {
    month: "Jan",
    actual: 42,
    budget: 45,
    cost: 26,
    expense: 8,
  },
  {
    month: "Feb",
    actual: 55,
    budget: 52,
    cost: 31,
    expense: 10,
  },
  {
    month: "Mar",
    actual: 48,
    budget: 50,
    cost: 29,
    expense: 9,
  },
  {
    month: "Apr",
    actual: 66,
    budget: 61,
    cost: 40,
    expense: 11,
  },
  {
    month: "May",
    actual: 58,
    budget: 62,
    cost: 34,
    expense: 10,
  },
  {
    month: "Jun",
    actual: 72,
    budget: 70,
    cost: 43,
    expense: 12,
  },
];

const periods = ["6M", "Q1", "Q2"] as const;

type Period = (typeof periods)[number];

type AgingItem = {
  label: string;
  value: number;
  color: string;
};

/* ================= DEBTORS ================= */

const debtors: AgingItem[] = [
  {
    label: "Not Due",
    value: 45,
    color: "#16A34A",
  },
  {
    label: "1–30 Days",
    value: 28,
    color: "#2563EB",
  },
  {
    label: "31–60 Days",
    value: 17,
    color: "#FBBF24",
  },
  {
    label: "61–90 Days",
    value: 13,
    color: "#F97316",
  },
  {
    label: "91+ Days",
    value: 9,
    color: "#E11D48",
  },
];

/* ================= CREDITORS ================= */

const creditors: AgingItem[] = [
  {
    label: "Not Due",
    value: 36,
    color: "#16A34A",
  },
  {
    label: "1–30 Days",
    value: 24,
    color: "#2563EB",
  },
  {
    label: "31–60 Days",
    value: 14,
    color: "#FBBF24",
  },
  {
    label: "61–90 Days",
    value: 8,
    color: "#F97316",
  },
  {
    label: "91+ Days",
    value: 5,
    color: "#E11D48",
  },
];

/* ================= ERP MODULES ================= */

const modules = [
  {
    name: "Finance",
    icon: Calculator,
    href: "/solution/finance-accounting",
  },
  {
    name: "Procurement",
    icon: ShoppingCart,
    href: "/solution/procurement",
  },
  {
    name: "Inventory",
    icon: Boxes,
    href: "/solution/inventory-management",
  },
  {
    name: "Manufacturing",
    icon: Factory,
    href: "/solution/manufacturing",
  },
  {
    name: "Warehouse",
    icon: Warehouse,
    href: "/products/warehouse-management",
  },
  {
    name: "Human Resources",
    icon: Users,
    href: "/products/hrm",
  },
];

/* ================= CURRENCY FORMAT ================= */

function formatAmount(value: number) {
  return value >= 100
    ? `₹${(value / 100).toFixed(2)} Cr`
    : `₹${value} L`;
}

/* ================= AGING CHART COMPONENT ================= */

function AgingChart({
  title,
  items,
  donut = true,
}: {
  title: string;
  items: AgingItem[];
  donut?: boolean;
}) {
  const [selected, setSelected] =
    useState<string | null>(null);

  const total = items.reduce(
    (sum, item) => sum + item.value,
    0
  );

  const safeTotal = total || 1;

  const selectedItem = items.find(
    (item) => item.label === selected
  );

  /* ================= CORRECTED GRADIENT ================= */

  const gradient = items
    .map((item, index) => {
      const start =
        (items
          .slice(0, index)
          .reduce(
            (sum, entry) => sum + entry.value,
            0
          ) /
          safeTotal) *
        100;

      const end =
        start + (item.value / safeTotal) * 100;

      return `${item.color} ${start}% ${end}%`;
    })
    .join(", ");

  return (
    <article className="boom-finance-card flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow duration-300 hover:shadow-lg">

      {/* CHART HEADER */}

      <div className="mb-5 flex items-center justify-between gap-2">

        <h3 className="text-sm font-bold leading-5 text-[#17345A]">
          {title}
        </h3>

        <BarChart3
          size={17}
          className="shrink-0 text-slate-400"
          aria-hidden="true"
        />

      </div>

      {/* DONUT OR PIE CHART */}

      <div className="mb-5 flex justify-center">

        <div
          role="img"
          aria-label={`${title}: ${items
            .map(
              (item) =>
                `${item.label}, ${item.value} lakh rupees`
            )
            .join("; ")}`}
          className="boom-pie-chart relative flex aspect-square w-36 items-center justify-center rounded-full sm:w-44"
          style={{
            background:
              total > 0
                ? `conic-gradient(${gradient})`
                : "#E2E8F0",
          }}
        >

          {donut && (
            <div className="flex size-[65%] flex-col items-center justify-center rounded-full bg-white">

              <span className="text-xl font-extrabold tracking-tight text-[#17345A]">
                {formatAmount(
                  selectedItem?.value ?? total
                )}
              </span>

              <span className="mt-1 text-center text-[10px] text-slate-500">
                {selectedItem?.label ?? "Total"}
              </span>

            </div>
          )}

        </div>

      </div>

      {/* CHART LEGEND */}

      <div className="mt-auto space-y-1">

        {items.map((item) => (
          <button
            key={item.label}
            type="button"
            aria-pressed={selected === item.label}
            onClick={() => {
              setSelected((current) =>
                current === item.label
                  ? null
                  : item.label
              );
            }}
            className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${
              selected === item.label
                ? "bg-blue-50"
                : "hover:bg-slate-50"
            }`}
          >

            <span
              aria-hidden="true"
              className="size-2.5 shrink-0 rounded-full"
              style={{
                backgroundColor: item.color,
              }}
            />

            <span className="flex-1 text-slate-600">
              {item.label}
            </span>

            <span className="font-semibold text-[#17345A]">

              {(
                (item.value / safeTotal) *
                100
              ).toFixed(1)}%

            </span>

          </button>
        ))}

      </div>

      {/* SELECTED CHART DETAILS */}

      <div
        aria-live="polite"
        className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500"
      >

        {selectedItem
          ? `${selectedItem.label}: ${formatAmount(
              selectedItem.value
            )}`
          : `Outstanding: ${formatAmount(total)}`}

      </div>

    </article>
  );
}

/* ================= MAIN DASHBOARD ================= */

export default function DashboardPreview() {
  const [period, setPeriod] =
    useState<Period>("6M");

  const [selectedMonth, setSelectedMonth] =
    useState<string | null>(null);

  const [visible, setVisible] =
    useState(false);

  const sectionRef =
    useRef<HTMLElement>(null);

  /* ================= SCROLL ANIMATION ================= */

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  /* ================= DATE FILTER ================= */

  const data =
    period === "Q1"
      ? financeData.slice(0, 3)
      : period === "Q2"
        ? financeData.slice(3)
        : financeData;

  const revenue = data.reduce(
    (sum, item) => sum + item.actual,
    0
  );

  const cost = data.reduce(
    (sum, item) => sum + item.cost,
    0
  );

  const expense = data.reduce(
    (sum, item) => sum + item.expense,
    0
  );

  const grossProfit = revenue - cost;

  const netProfit = grossProfit - expense;

  const safeRevenue = revenue || 1;

  const profitData = [
    {
      label: "Revenue",
      value: revenue,
      color: "#2563EB",
    },
    {
      label: "Cost of Sales",
      value: cost,
      color: "#F59E0B",
    },
    {
      label: "Gross Profit",
      value: grossProfit,
      color: "#16A34A",
    },
    {
      label: "Operating Expenses",
      value: expense,
      color: "#F97316",
    },
    {
      label: "Net Profit",
      value: netProfit,
      color: "#7C3AED",
    },
  ];

  const selectedData = data.find(
    (item) => item.month === selectedMonth
  );

  return (
    <section
      id="dashboard"
      ref={sectionRef}
      className={`boom-finance-dashboard relative overflow-hidden bg-white py-10 sm:py-16 ${
        visible ? "boom-finance-visible" : ""
      }`}
    >

      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">

        {/* ================= APPLICATION FRAME ================= */}

        <div className="boom-finance-window rounded-[28px] border border-blue-100 bg-[#EAF2F8] p-2 shadow-[0_25px_70px_rgba(23,52,90,0.12)] sm:p-3">

          <div className="overflow-hidden rounded-[20px] border border-slate-200 bg-white">

            {/* ================= APPLICATION HEADER ================= */}

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-4 sm:px-6">

              <div className="flex items-center gap-3">

                <div className="flex size-10 items-center justify-center rounded-xl bg-[#17345A] text-white">

                  <Layers3
                    size={23}
                    aria-hidden="true"
                  />

                </div>

                <div>

                  <div className="text-lg font-extrabold tracking-tight">

                    <span className="text-[#17345A]">
                      Boom
                    </span>

                    <span className="ml-1 text-[#D97706]">
                      ERP
                    </span>

                  </div>

                  <p className="text-xs text-slate-500">
                    Finance Dashboard
                  </p>

                </div>

              </div>

              <div className="flex flex-wrap items-center gap-3">

                <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                  Demo Workspace
                </span>

                <Link
                  href="/#demo"
                  className="flex items-center gap-2 rounded-lg bg-[#17345A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >

                  Request Demo

                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                  />

                </Link>

              </div>

            </div>

            {/* ================= APPLICATION BODY ================= */}

            <div className="grid lg:grid-cols-[65px_minmax(0,1fr)]">

              {/* ================= SIDEBAR ================= */}

              <aside className="hidden border-r border-slate-200 bg-[#F8FAFC] py-4 lg:block">

                <nav
                  aria-label="ERP module navigation"
                  className="flex flex-col items-center gap-3"
                >

                  <div
                    title="Dashboard"
                    className="flex size-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700"
                  >

                    <LayoutDashboard
                      size={20}
                      aria-hidden="true"
                    />

                  </div>

                  {modules.map((item) => {
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        title={item.name}
                        aria-label={item.name}
                        className="flex size-10 items-center justify-center rounded-xl text-slate-500 transition-all duration-200 hover:bg-blue-100 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-blue-600"
                      >

                        <Icon
                          size={20}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />

                      </Link>
                    );
                  })}

                </nav>

              </aside>

              {/* ================= MAIN DASHBOARD ================= */}

              <div className="min-w-0 bg-[#F4F7FB] p-3 sm:p-5">

                {/* ================= TOOLBAR ================= */}

                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

                  <div>

                    <h2 className="text-lg font-bold text-[#17345A] sm:text-xl">
                      Financial Performance
                    </h2>

                    <p className="mt-1 text-xs text-slate-500">
                      Sample financial data · INR
                    </p>

                  </div>

                  <div
                    role="group"
                    aria-label="Financial reporting period"
                    className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1"
                  >

                    {periods.map((item) => (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={period === item}
                        onClick={() => {
                          setPeriod(item);
                          setSelectedMonth(null);
                        }}
                        className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${
                          period === item
                            ? "bg-[#17345A] text-white"
                            : "text-slate-600 hover:bg-blue-50"
                        }`}
                      >
                        {item}
                      </button>
                    ))}

                  </div>

                </div>

                {/* ================= TOP CHARTS ================= */}

                <div className="grid gap-4 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">

                  {/* ================= ACTUAL VS BUDGET ================= */}

                  <article className="boom-finance-card min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">

                    <h3 className="text-sm font-bold text-[#17345A] sm:text-base">
                      Actual Income vs Budgeted Income
                    </h3>

                    <p className="mb-5 mt-1 text-xs text-slate-500">
                      Monthly performance in ₹ lakh
                    </p>

                    <div className="flex gap-2">

                      {/* Y AXIS */}

                      <div
                        aria-hidden="true"
                        className="flex h-52 w-7 shrink-0 flex-col justify-between text-right text-[10px] text-slate-400"
                      >

                        <span>80</span>
                        <span>60</span>
                        <span>40</span>
                        <span>20</span>
                        <span>0</span>

                      </div>

                      <div className="min-w-0 flex-1">

                        <div className="relative h-52">

                          {/* CHART GRID */}

                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 flex flex-col justify-between"
                          >

                            {[0, 1, 2, 3, 4].map(
                              (line) => (
                                <div
                                  key={line}
                                  className="border-t border-slate-100"
                                />
                              )
                            )}

                          </div>

                          {/* CHART BARS */}

                          <div
                            className="relative grid h-full items-end gap-2 sm:gap-4"
                            style={{
                              gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))`,
                            }}
                          >

                            {data.map((item) => (
                              <button
                                key={item.month}
                                type="button"
                                aria-label={`${item.month}: actual ${item.actual} lakh, budget ${item.budget} lakh`}
                                aria-pressed={
                                  selectedMonth ===
                                  item.month
                                }
                                onClick={() => {
                                  setSelectedMonth(
                                    (current) =>
                                      current === item.month
                                        ? null
                                        : item.month
                                  );
                                }}
                                className={`flex h-full items-end justify-center gap-1 rounded-md px-0.5 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                                  selectedMonth ===
                                  item.month
                                    ? "bg-blue-50"
                                    : ""
                                }`}
                              >

                                <span
                                  aria-hidden="true"
                                  className="boom-finance-bar block w-[40%] max-w-7 rounded-t-sm bg-[#2563EB]"
                                  style={{
                                    height: `${(item.actual / 80) * 100}%`,
                                  }}
                                />

                                <span
                                  aria-hidden="true"
                                  className="boom-finance-bar block w-[40%] max-w-7 rounded-t-sm bg-[#38BDF8]"
                                  style={{
                                    height: `${(item.budget / 80) * 100}%`,
                                  }}
                                />

                              </button>
                            ))}

                          </div>

                        </div>

                        {/* X AXIS */}

                        <div
                          aria-hidden="true"
                          className="mt-3 grid text-center text-xs text-slate-500"
                          style={{
                            gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))`,
                          }}
                        >

                          {data.map((item) => (
                            <span key={item.month}>
                              {item.month}
                            </span>
                          ))}

                        </div>

                      </div>

                    </div>

                    {/* LEGEND */}

                    <div className="mt-6 flex flex-wrap justify-center gap-5 text-xs text-slate-600">

                      <span className="flex items-center gap-2">

                        <span className="size-3 rounded-sm bg-[#2563EB]" />

                        Actual Income

                      </span>

                      <span className="flex items-center gap-2">

                        <span className="size-3 rounded-sm bg-[#38BDF8]" />

                        Budgeted Income

                      </span>

                    </div>

                    {/* CHART DETAILS */}

                    <p
                      aria-live="polite"
                      className="mt-4 rounded-lg bg-slate-50 p-3 text-center text-xs text-slate-600"
                    >

                      {selectedData
                        ? `${selectedData.month} — Actual: ${formatAmount(
                            selectedData.actual
                          )} | Budget: ${formatAmount(
                            selectedData.budget
                          )}`
                        : "Select a month to view its actual and budgeted income."}

                    </p>

                  </article>

                  {/* ================= PROFIT ANALYSIS ================= */}

                  <article className="boom-finance-card rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">

                    <h3 className="text-sm font-bold text-[#17345A] sm:text-base">
                      Gross Profit & Net Profit Analysis
                    </h3>

                    <p className="mb-5 mt-1 text-xs text-slate-500">
                      Financial results for selected period
                    </p>

                    <div className="space-y-5">

                      {profitData.map((item) => (
                        <div key={item.label}>

                          <div className="mb-2 flex items-center justify-between gap-2 text-xs">

                            <span className="font-medium text-slate-600">
                              {item.label}
                            </span>

                            <span className="font-bold text-[#17345A]">
                              {formatAmount(item.value)}
                            </span>

                          </div>

                          <div className="h-4 overflow-hidden rounded-md bg-slate-100">

                            <div
                              className="boom-horizontal-bar h-full rounded-md transition-all duration-500"
                              style={{
                                width: `${(item.value / safeRevenue) * 100}%`,
                                backgroundColor:
                                  item.color,
                              }}
                            />

                          </div>

                        </div>
                      ))}

                    </div>

                    {/* PROFIT MARGIN */}

                    <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">

                      <div className="rounded-lg bg-emerald-50 p-3">

                        <p className="text-xs text-emerald-700">
                          Gross Profit Margin
                        </p>

                        <p className="mt-1 text-lg font-bold text-emerald-700">

                          {(
                            (grossProfit / safeRevenue) *
                            100
                          ).toFixed(1)}%

                        </p>

                      </div>

                      <div className="rounded-lg bg-violet-50 p-3">

                        <p className="text-xs text-violet-700">
                          Net Profit Margin
                        </p>

                        <p className="mt-1 text-lg font-bold text-violet-700">

                          {(
                            (netProfit / safeRevenue) *
                            100
                          ).toFixed(1)}%

                        </p>

                      </div>

                    </div>

                  </article>

                </div>

                {/* ================= AGING ANALYSIS ================= */}

                <div className="mb-3 mt-6 flex flex-wrap items-center justify-between gap-2">

                  <h3 className="text-sm font-bold text-[#17345A]">
                    Receivables & Payables
                  </h3>

                  <span className="text-xs text-slate-500">
                    Sample aging snapshot
                  </span>

                </div>

                {/* ================= FOUR AGING CHARTS ================= */}

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                  <AgingChart
                    title="Debtors Age Analysis"
                    items={debtors}
                  />

                  <AgingChart
                    title="Creditors Age Analysis"
                    items={creditors}
                  />

                  <AgingChart
                    title="Debtors Overdue Analysis"
                    items={debtors.filter(
                      (item) =>
                        item.label !== "Not Due"
                    )}
                    donut={false}
                  />

                  <AgingChart
                    title="Creditors Overdue Analysis"
                    items={creditors.filter(
                      (item) =>
                        item.label !== "Not Due"
                    )}
                    donut={false}
                  />

                </div>

                {/* ================= DASHBOARD FOOTER ================= */}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-500">

                  <span>
                    Interactive dashboard preview — illustrative data only.
                  </span>

                  <span>
                    Powered by Boom ERP
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* ================= DASHBOARD ANIMATIONS ================= */}

      <style>{`
        @keyframes boomFinanceReveal {
          from {
            opacity: 0;
            transform: translateY(25px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes boomFinanceBar {
          from {
            transform: scaleY(0);
          }

          to {
            transform: scaleY(1);
          }
        }

        @keyframes boomHorizontalBar {
          from {
            transform: scaleX(0);
          }

          to {
            transform: scaleX(1);
          }
        }

        @keyframes boomPieReveal {
          from {
            opacity: 0;
            transform: scale(0.75) rotate(-20deg);
          }

          to {
            opacity: 1;
            transform: scale(1) rotate(0deg);
          }
        }

        .boom-finance-visible .boom-finance-window {
          animation: boomFinanceReveal 0.85s ease-out both;
        }

        .boom-finance-visible .boom-finance-bar {
          transform-origin: bottom;
          animation: boomFinanceBar 0.95s ease-out both;
        }

        .boom-finance-visible .boom-horizontal-bar {
          transform-origin: left;
          animation: boomHorizontalBar 1s ease-out both;
        }

        .boom-finance-visible .boom-pie-chart {
          animation: boomPieReveal 0.9s ease-out both;
        }

        .boom-finance-card {
          transition: box-shadow 0.3s ease;
        }

        .boom-finance-card:hover {
          box-shadow: 0 8px 25px rgba(23, 52, 90, 0.08);
        }

        @media (prefers-reduced-motion: reduce) {
          .boom-finance-window,
          .boom-finance-bar,
          .boom-horizontal-bar,
          .boom-pie-chart,
          .boom-finance-card {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

    </section>
  );
}