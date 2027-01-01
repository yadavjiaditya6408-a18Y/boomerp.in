"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import {
  Calculator,
  ShoppingBag,
  Boxes,
  Warehouse,
  Factory,
  Building2,
  Users,
  TrendingUp,
  Store,
  ShoppingCart,
  Workflow,
  Wrench,
  BriefcaseBusiness,
  Ruler,
  ClipboardList,
  ListChecks,
  ArrowRight,
  Search,
  X,
} from "lucide-react";

/* ================= ERP MODULE DATA ================= */

const modules = [
  {
    name: "Finance & Accounting",
    category: "Finance",
    icon: Calculator,
    href: "/solution/finance-accounting",
  },
  {
    name: "Procurement",
    category: "Operations",
    icon: ShoppingBag,
    href: "/solution/procurement",
  },
  {
    name: "Inventory",
    category: "Operations",
    icon: Boxes,
    href: "/solution/inventory-management",
  },
  {
    name: "Warehouse Management",
    category: "Operations",
    icon: Warehouse,
    href: "/products/warehouse-management",
  },
  {
    name: "Manufacturing",
    category: "Operations",
    icon: Factory,
    href: "/solution/manufacturing",
  },
  {
    name: "Fixed Assets",
    category: "Finance",
    icon: Building2,
    href: "/solution/fixed-assets",
  },
  {
    name: "Human Resource Management",
    category: "Workforce",
    icon: Users,
    href: "/products/hrm",
  },
  {
    name: "Sales Management",
    category: "Sales",
    icon: TrendingUp,
    href: "/solution/sales-management",
  },
  {
    name: "Point of Sale",
    category: "Sales",
    icon: Store,
    href: "/products/pos",
  },
  {
    name: "Online Order Management",
    category: "Sales",
    icon: ShoppingCart,
    href: "/solution/online-order-management",
  },
  {
    name: "Pipeline Management",
    category: "Sales",
    icon: Workflow,
    href: "/solution/pipeline-management",
  },
  {
    name: "Sales Force Automation",
    category: "Sales",
    icon: ListChecks,
    href: "/products/sfa",
  },
  {
    name: "Workshop Management",
    category: "Operations",
    icon: Wrench,
    href: "/solution/workshop-management",
  },
  {
    name: "Project Management",
    category: "Projects",
    icon: BriefcaseBusiness,
    href: "/solution/project-management",
  },
  {
    name: "Quantity Surveying",
    category: "Projects",
    icon: Ruler,
    href: "/solution/quantity-surveying",
  },
  {
    name: "Task Management",
    category: "Projects",
    icon: ClipboardList,
    href: "/solution/task-management",
  },
];

/* ================= FILTERS ================= */

const categories = [
  "All",
  "Finance",
  "Operations",
  "Sales",
  "Workforce",
  "Projects",
] as const;

type Category = (typeof categories)[number];

/* ================= MAIN COMPONENT ================= */

export default function ERPModules() {
  const sectionRef = useRef<HTMLElement>(null);

  const [visible, setVisible] = useState(false);

  const [search, setSearch] = useState("");

  const [category, setCategory] =
    useState<Category>("All");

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

  /* ================= SEARCH & FILTER ================= */

  const searchTerm = search.trim().toLowerCase();

  const filteredModules = modules.filter((module) => {
    const matchesCategory =
      category === "All" ||
      module.category === category;

    const matchesSearch =
      module.name.toLowerCase().includes(searchTerm) ||
      module.category.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="erp-modules"
      ref={sectionRef}
      className={`boom-erp-modules relative scroll-mt-24 overflow-hidden bg-white py-16 sm:py-20 lg:py-24 ${
        visible ? "boom-erp-modules-visible" : ""
      }`}
    >

      <div className="mx-auto max-w-[1500px] px-5 sm:px-10 xl:px-16">

        {/* ================= TWO COLUMN LAYOUT ================= */}

        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.3fr] xl:gap-20">

          {/* ================= LEFT CONTENT ================= */}

          <div className="boom-modules-content">

            <div className="mb-6 inline-flex items-center rounded-full bg-blue-50 px-5 py-2 text-sm font-semibold text-blue-700">

              ERP Modules

            </div>

            {/* MAIN HEADING */}

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#17345A] sm:text-4xl lg:text-[46px]">

              Comprehensive

              <span className="mt-1 block text-[#2563EB]">
                ERP Modules
              </span>

            </h2>

            {/* DESCRIPTION */}

            <p className="mt-7 text-base leading-8 text-slate-600">

              Boom ERP connects essential business
              operations such as{" "}

              <strong className="font-semibold text-[#17345A]">
                Finance, HR, Inventory, Manufacturing,
                Procurement and Sales
              </strong>

              {" "}through a single integrated business
              platform.

            </p>

            <p className="mt-5 text-base leading-8 text-slate-600">

              Our modular ERP solutions help businesses
              organize operations, improve collaboration
              and simplify complex business processes.
              Choose the modules that align with your
              organization&apos;s requirements.

            </p>

            {/* DEMO BUTTON */}

            <Link
              href="/#demo"
              className="group mt-8 inline-flex items-center justify-center gap-3 rounded-lg bg-[#FFD447] px-6 py-4 text-sm font-bold text-[#17345A] transition-colors duration-300 hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
            >

              Get Free Demo

              <ArrowRight
                size={18}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:translate-x-1"
              />

            </Link>

          </div>

          {/* ================= RIGHT CONTENT ================= */}

          <div className="min-w-0">

            {/* ================= COMPACT SEARCH ================= */}

            <div className="relative mb-4">

              <Search
                size={17}
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                aria-label="Search ERP modules"
                placeholder="Find an ERP module..."
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] py-3 pl-10 pr-10 text-sm text-[#17345A] outline-none transition-colors focus:border-blue-500 focus:bg-white"
              />

              {search && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-slate-500 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-blue-600"
                >

                  <X size={16} aria-hidden="true" />

                </button>
              )}

            </div>

            {/* ================= CATEGORY FILTERS ================= */}

            <div
              role="group"
              aria-label="Filter ERP modules"
              className="mb-5 flex flex-wrap gap-1.5"
            >

              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${
                    category === item
                      ? "bg-[#17345A] text-white"
                      : "bg-slate-50 text-slate-500 hover:bg-blue-50 hover:text-blue-700"
                  }`}
                >

                  {item}

                </button>
              ))}

            </div>

            {/* ================= MODULE GRID ================= */}

            {filteredModules.length > 0 ? (

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">

                {filteredModules.map((module, index) => {
                  const Icon = module.icon;

                  return (
                    <Link
                      key={module.href}
                      href={module.href}
                      style={{
                        animationDelay: `${index * 45}ms`,
                      }}
                      className="boom-module-item group flex min-h-[115px] flex-col items-center justify-center rounded-xl px-2 py-3 text-center transition-all duration-300 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >

                      {/* ================= SMALL ICON ================= */}

                      <div className="boom-module-symbol mb-3 flex size-12 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0879B6] transition-all duration-300 group-hover:bg-[#FFD447] group-hover:text-[#17345A]">

                        <Icon
                          size={28}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />

                      </div>

                      {/* ================= MODULE TITLE ================= */}

                      <h3 className="max-w-[160px] text-[13px] font-semibold leading-5 text-[#45627E] transition-colors duration-300 group-hover:text-[#17345A] sm:text-sm">

                        {module.name}

                      </h3>

                    </Link>
                  );
                })}

              </div>

            ) : (

              /* ================= NO RESULTS ================= */

              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center">

                <Search
                  size={28}
                  className="mx-auto mb-3 text-slate-400"
                  aria-hidden="true"
                />

                <p className="font-semibold text-[#17345A]">
                  No modules found
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                  }}
                  className="mt-4 rounded-md bg-[#17345A] px-4 py-2 text-sm text-white hover:bg-blue-700"
                >

                  Clear Filters

                </button>

              </div>

            )}

            <p
              aria-live="polite"
              className="mt-5 text-center text-xs text-slate-500"
            >
              Showing {filteredModules.length} of{" "}
              {modules.length} ERP modules
            </p>

          </div>

        </div>

      </div>

      {/* ================= ANIMATIONS ================= */}

      <style>{`
        @keyframes boomCompactModuleReveal {
          from {
            opacity: 0;
            transform: translateY(18px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .boom-erp-modules-visible .boom-modules-content {
          animation: boomCompactModuleReveal 0.7s ease-out;
        }

        .boom-erp-modules-visible .boom-module-item {
          animation-name: boomCompactModuleReveal;
          animation-duration: 0.5s;
          animation-timing-function: ease-out;
          animation-fill-mode: backwards;
        }

        .boom-module-item:hover .boom-module-symbol {
          transform: translateY(-4px) scale(1.08);
        }

        @media (prefers-reduced-motion: reduce) {
          .boom-modules-content,
          .boom-module-item,
          .boom-module-symbol {
            animation: none !important;
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>

    </section>
  );
}