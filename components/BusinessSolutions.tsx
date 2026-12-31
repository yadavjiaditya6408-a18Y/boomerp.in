import Link from "next/link";

import {
  Cloud,
  Building2,
  Users,
  ShoppingCart,
  Warehouse,
  TrendingUp,
  ArrowUpRight,
  ArrowRight,
  Layers3,
  Calculator,
  Package,
  BriefcaseBusiness,
  CircleCheck,
} from "lucide-react";

const solutions = [
  {
    title: "Small Business ERP",
    description:
      "Simplify daily operations and grow your business efficiently.",
    icon: Building2,
    href: "/products/small-business-erp",
    background: "bg-violet-50",
    border: "border-violet-100 hover:border-violet-300",
    iconStyle: "bg-violet-100 text-violet-700",
    accent: "text-violet-700",
  },
  {
    title: "Human Resources",
    description:
      "Manage employees, attendance, payroll and workforce operations.",
    icon: Users,
    href: "/products/hrm",
    background: "bg-pink-50",
    border: "border-pink-100 hover:border-pink-300",
    iconStyle: "bg-pink-100 text-pink-700",
    accent: "text-pink-700",
  },
  {
    title: "Point of Sale",
    description:
      "Manage retail sales, billing and customer transactions.",
    icon: ShoppingCart,
    href: "/products/pos",
    background: "bg-orange-50",
    border: "border-orange-100 hover:border-orange-300",
    iconStyle: "bg-orange-100 text-orange-700",
    accent: "text-orange-700",
  },
  {
    title: "Warehouse Management",
    description:
      "Track inventory, stock movements and warehouse operations.",
    icon: Warehouse,
    href: "/products/warehouse-management",
    background: "bg-teal-50",
    border: "border-teal-100 hover:border-teal-300",
    iconStyle: "bg-teal-100 text-teal-700",
    accent: "text-teal-700",
  },
];

const cloudModules = [
  {
    title: "Finance",
    icon: Calculator,
    color: "text-blue-300",
  },
  {
    title: "Inventory",
    icon: Package,
    color: "text-orange-300",
  },
  {
    title: "Procurement",
    icon: BriefcaseBusiness,
    color: "text-violet-300",
  },
  {
    title: "Sales",
    icon: TrendingUp,
    color: "text-emerald-300",
  },
];

export default function BusinessSolutions() {
  return (
    <section
      id="solutions"
      className="relative isolate scroll-mt-28 overflow-hidden bg-slate-50 px-6 py-20 lg:py-28"
    >

      {/* Background Effects */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 -z-10 h-96 w-96 rounded-full bg-blue-100/70 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-violet-100/70 blur-[120px]"
      />

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <div className="mb-14 max-w-3xl">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">

            <Layers3 size={17} aria-hidden="true" />

            Our Products

          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">

            Powerful Solutions.

            <span className="mt-2 block bg-linear-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">

              One Connected Business.

            </span>

          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">

            Explore integrated ERP solutions designed to simplify
            business operations and support your growing organization.

          </p>

        </div>

        {/* Premium Bento Grid */}

        <div
          id="products"
          className="grid scroll-mt-28 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >

          {/* Featured Cloud ERP Card */}

          <Link
            href="/products/cloud-erp"
            className="group relative isolate flex min-h-[420px] flex-col overflow-hidden rounded-3xl border border-blue-900 bg-linear-to-br from-slate-950 via-blue-950 to-indigo-950 p-7 text-white shadow-xl shadow-blue-950/10 transition-shadow duration-300 hover:shadow-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 sm:col-span-2 md:p-9 lg:row-span-2"
          >

            {/* Background Glow */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full bg-blue-600/30 blur-3xl"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-20 -z-10 h-72 w-72 rounded-full bg-violet-600/25 blur-3xl"
            />

            {/* Card Header */}

            <div className="flex items-start justify-between gap-4">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-blue-300 backdrop-blur-sm">

                <Cloud size={32} aria-hidden="true" />

              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors group-hover:bg-blue-600">

                <ArrowUpRight size={22} aria-hidden="true" />

              </div>

            </div>

            {/* Product Description */}

            <div className="mt-7">

              <span className="text-sm font-semibold text-orange-300">

                Integrated Cloud Platform

              </span>

              <h3 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">

                Cloud ERP

              </h3>

              <p className="mt-4 max-w-md leading-7 text-slate-300">

                Manage your complete business through one integrated
                cloud platform that connects essential departments
                and business operations.

              </p>

            </div>

            {/* Connected ERP Modules */}

            <div className="my-7 grid grid-cols-2 gap-3">

              {cloudModules.map((module) => {
                const Icon = module.icon;

                return (
                  <div
                    key={module.title}
                    className="flex min-w-0 items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm"
                  >

                    <Icon
                      size={20}
                      aria-hidden="true"
                      className={`shrink-0 ${module.color}`}
                    />

                    <span className="text-xs font-medium text-slate-200 sm:text-sm">

                      {module.title}

                    </span>

                  </div>
                );
              })}

            </div>

            {/* Product Link */}

            <div className="mt-auto flex items-center gap-3 border-t border-white/15 pt-6 font-semibold text-blue-300">

              Explore Cloud ERP

              <ArrowRight
                size={19}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:translate-x-2"
              />

            </div>

          </Link>

          {/* Multicolour Product Cards */}

          {solutions.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className={`group flex min-h-[260px] flex-col rounded-3xl border p-6 transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${item.background} ${item.border}`}
              >

                {/* Card Icons */}

                <div className="flex items-center justify-between">

                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.iconStyle}`}
                  >

                    <Icon size={27} aria-hidden="true" />

                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white bg-white/80">

                    <ArrowUpRight
                      size={19}
                      aria-hidden="true"
                      className={`${item.accent} transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5`}
                    />

                  </div>

                </div>

                {/* Product Information */}

                <h3 className="mt-6 text-xl font-bold tracking-tight text-slate-900">

                  {item.title}

                </h3>

                <p className="mb-6 mt-3 text-sm leading-7 text-slate-600">

                  {item.description}

                </p>

                {/* Explore Link */}

                <div
                  className={`mt-auto flex items-center gap-2 text-sm font-semibold ${item.accent}`}
                >

                  Explore Solution

                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                    className="transition-transform motion-safe:group-hover:translate-x-1"
                  />

                </div>

              </Link>
            );
          })}

          {/* Sales Force Automation Wide Card */}

          <Link
            href="/products/sfa"
            className="group relative overflow-hidden rounded-3xl border border-emerald-200 bg-linear-to-r from-emerald-50 to-teal-50 p-7 transition-all duration-300 hover:border-emerald-400 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 sm:col-span-2 lg:col-span-4 lg:p-9"
          >

            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

              {/* SFA Content */}

              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">

                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">

                  <TrendingUp size={32} aria-hidden="true" />

                </div>

                <div>

                  <h3 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">

                    Sales Force Automation

                  </h3>

                  <p className="mt-3 max-w-xl leading-7 text-slate-600">

                    Manage sales teams, customer relationships
                    and sales activities efficiently.

                  </p>

                  {/* Sales Capabilities */}

                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3">

                    {[
                      "Sales Management",
                      "Customer Relationships",
                      "Team Management",
                    ].map((feature) => (

                      <span
                        key={feature}
                        className="inline-flex items-center gap-2 text-sm font-medium text-emerald-800"
                      >

                        <CircleCheck
                          size={17}
                          aria-hidden="true"
                        />

                        {feature}

                      </span>

                    ))}

                  </div>

                </div>

              </div>

              {/* SFA Action */}

              <span className="inline-flex shrink-0 items-center justify-center gap-3 self-start rounded-xl bg-emerald-700 px-6 py-4 font-semibold text-white transition-colors group-hover:bg-emerald-800 lg:self-center">

                Explore Solution

                <ArrowRight
                  size={20}
                  aria-hidden="true"
                  className="transition-transform motion-safe:group-hover:translate-x-1"
                />

              </span>

            </div>

          </Link>

        </div>

        {/* Bottom CTA */}

        <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:flex-row md:p-8">

          <div>

            <h3 className="text-xl font-bold text-slate-900">

              Find the right ERP for your business.

            </h3>

            <p className="mt-2 leading-7 text-slate-600">

              Discuss your business requirements with our team.

            </p>

          </div>

          <Link
            href="/#demo"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-600/15 transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >

            Request Free Demo

            <ArrowRight size={20} aria-hidden="true" />

          </Link>

        </div>

      </div>

    </section>
  );
}