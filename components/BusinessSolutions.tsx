import Link from "next/link";
import {
  Cloud,
  Building2,
  Users,
  ShoppingCart,
  Warehouse,
  TrendingUp,
} from "lucide-react";

export default function BusinessSolutions() {
  const solutions = [
    {
      title: "Cloud ERP",
      description:
        "Manage your complete business through one integrated cloud platform.",
      icon: Cloud,
      href: "/products/cloud-erp",
    },
    {
      title: "Small Business ERP",
      description:
        "Simplify daily operations and grow your business efficiently.",
      icon: Building2,
      href: "/products/small-business-erp",
    },
    {
      title: "Human Resources",
      description:
        "Manage employees, attendance, payroll and workforce operations.",
      icon: Users,
      href: "/products/hrm",
    },
    {
      title: "Point of Sale",
      description:
        "Manage retail sales, billing and customer transactions.",
      icon: ShoppingCart,
      href: "/products/pos",
    },
    {
      title: "Warehouse Management",
      description:
        "Track inventory, stock movements and warehouse operations.",
      icon: Warehouse,
      href: "/products/warehouse-management",
    },
    {
      title: "Sales Force Automation",
      description:
        "Manage sales teams and customer relationships efficiently.",
      icon: TrendingUp,
      href: "/products/sfa",
    },
  ];

  return (
    <section
      id="solutions"
      className="scroll-mt-28 bg-teal-50 px-6 py-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Smart Solutions for Every Business
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Discover powerful ERP solutions designed
            for your business needs.
          </p>
        </div>

        {/* Product Cards */}

        <div
          id="products"
          className="grid scroll-mt-28 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {solutions.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className="block cursor-pointer rounded-2xl border border-teal-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-400 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-teal-600"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                  <Icon size={28} aria-hidden="true" />
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-4 leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}