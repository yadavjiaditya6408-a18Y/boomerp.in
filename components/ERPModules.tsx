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
} from "lucide-react";

export default function ERPModules() {
  const modules = [
    {
      title: "Finance & Accounting",
      icon: Calculator,
      href: "/solution/finance-accounting",
    },
    {
      title: "Procurement",
      icon: ShoppingBag,
      href: "/solution/procurement",
    },
    {
      title: "Inventory",
      icon: Boxes,
      href: "/solution/inventory-management",
    },
    {
      title: "Warehouse Management",
      icon: Warehouse,
      href: "/products/warehouse-management",
    },
    {
      title: "Manufacturing",
      icon: Factory,
      href: "/solution/manufacturing",
    },
   {
  title: "Fixed Assets",
  icon: Landmark,
  href: "/solution/fixed-assets",
},
    {
      title: "Human Resources",
      icon: Users,
      href: "/products/hrm",
    },
    {
      title: "Sales",
      icon: ShoppingCart,
      href: "/solution/sales-management",
    },
    {
      title: "Point of Sale",
      icon: Store,
      href: "/products/pos",
    },
    {
      title: "Online Order Management",
      icon: PackageCheck,
      href: "/solution/online-order-management",
    },
    {
      title: "Pipeline Management",
      icon: Filter,
      href:"/solution/pipeline-management",
    },
    {
      title: "Sales Force Automation",
      icon: TrendingUp,
      href: "/products/sfa",
    },
    {
      title: "Workshop Management",
      icon: Wrench,
      href: "/solution/workshop-management",
    },
    {
      title: "Project Management",
      icon: ClipboardList,
      href: "/solution/project-management",
    },
    {
      title: "Quantity Surveying",
      icon: Ruler,
      href: "/solution/quantity-surveying",
    },
    {
      title: "Task Management",
      icon: ListChecks,
      href: "/solution/task-management",
    },
  ];

  return (
    <section
      id="erp-modules"
      className="scroll-mt-28 bg-white px-6 py-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <div className="mb-12 text-center">
          <p className="mb-3 font-semibold text-teal-700">
            ERP Modules
          </p>

          <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Comprehensive ERP Modules
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
            Connect every department of your business
            with one integrated ERP platform.
          </p>
        </div>

        {/* Modules Grid */}

        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

          {modules.map((item) => {
            const Icon = item.icon;

            const cardContent = (
              <>
                {/* Module Icon */}

                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-100 text-teal-700">
                  <Icon size={32} aria-hidden="true" />
                </div>

                {/* Module Name */}

                <h3 className="text-base font-semibold text-slate-800">
                  {item.title}
                </h3>
              </>
            );

            const cardClass =
              "flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm transition-all duration-300";

            return item.href ? (
              <Link
                key={item.title}
                href={item.href}
                className={`${cardClass} cursor-pointer hover:-translate-y-1 hover:border-teal-400 hover:bg-teal-50 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-teal-600`}
              >
                {cardContent}
              </Link>
            ) : (
              <article
                key={item.title}
                className={cardClass}
              >
                {cardContent}

                <span className="mt-3 rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                  Coming Soon
                </span>
              </article>
            );
          })}

        </div>

      </div>
    </section>
  );
}