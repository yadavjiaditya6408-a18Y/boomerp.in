import Link from "next/link";

import {
  Cloud,
  Calculator,
  Boxes,
  ShoppingBag,
  TrendingUp,
  ShieldCheck,
  Settings,
  BarChart3,
  Expand,
  ArrowRight,
} from "lucide-react";

import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";

const modules = [
  {
    name: "Finance",
    icon: Calculator,
  },
  {
    name: "Inventory",
    icon: Boxes,
  },
  {
    name: "Procurement",
    icon: ShoppingBag,
  },
  {
    name: "Sales",
    icon: TrendingUp,
  },
];

const features = [
  {
    title: "Cloud Access",
    description:
      "Access business information from connected devices.",
    icon: Cloud,
  },
  {
    title: "Business Analytics",
    description:
      "Monitor business performance through reports and analytics.",
    icon: BarChart3,
  },
  {
    title: "Secure Access",
    description:
      "Manage user permissions and business information.",
    icon: ShieldCheck,
  },
  {
    title: "Inventory Management",
    description:
      "Track stock availability and inventory movements.",
    icon: Boxes,
  },
  {
    title: "Business Automation",
    description:
      "Simplify repetitive tasks and operational workflows.",
    icon: Settings,
  },
  {
    title: "Scalable Solutions",
    description:
      "Adapt business processes as your organization grows.",
    icon: Expand,
  },
];

export default function CloudERPPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">

      <Navbar />

      <main>

        {/* Cloud ERP Hero Section */}

        <section className="bg-teal-50 px-6 py-20">

          <div className="mx-auto max-w-7xl">

            {/* Breadcrumb Navigation */}

            <nav
              aria-label="Breadcrumb"
              className="mb-10 flex flex-wrap items-center gap-3 text-sm text-slate-600"
            >

              <Link href="/" className="hover:text-teal-700">
                Home
              </Link>

              <span>/</span>

              <Link
                href="/#products"
                className="hover:text-teal-700"
              >
                Products
              </Link>

              <span>/</span>

              <span className="font-semibold text-teal-700">
                Cloud ERP
              </span>

            </nav>

            <div className="grid items-center gap-12 lg:grid-cols-2">

              {/* Left Side */}

              <div>

                <h1 className="text-4xl font-bold leading-tight text-slate-900 md:text-6xl">

                  Manage Your Business with

                  <span className="text-teal-700">
                    {" "}Cloud ERP.
                  </span>

                </h1>

                <p className="mt-6 text-lg leading-8 text-slate-600">

                  Connect finance, inventory, procurement, sales
                  and essential business operations through one
                  integrated cloud ERP platform.

                </p>

                <div className="mt-8 flex flex-wrap gap-4">

                  <Link
                    href="/#demo"
                    className="rounded-lg bg-teal-800 px-6 py-4 font-semibold text-white hover:bg-teal-900"
                  >

                    Request Free Demo

                  </Link>

                  <a
                    href="#cloud-features"
                    className="flex items-center gap-2 rounded-lg border border-teal-700 px-6 py-4 font-semibold text-teal-800 hover:bg-teal-100"
                  >

                    Explore Features

                    <ArrowRight size={20} />

                  </a>

                </div>

              </div>

              {/* Right Side */}

              <div className="rounded-3xl bg-teal-800 p-8 text-white shadow-xl md:p-12">

                <div className="mb-8 text-center">

                  <Cloud
                    size={80}
                    className="mx-auto mb-5 text-teal-200"
                  />

                  <h2 className="text-3xl font-bold">
                    Cloud ERP
                  </h2>

                </div>

                <div className="grid grid-cols-2 gap-4">

                  {modules.map((module) => {

                    const Icon = module.icon;

                    return (

                      <div
                        key={module.name}
                        className="rounded-xl bg-white p-5 text-center text-teal-800"
                      >

                        <Icon
                          size={32}
                          className="mx-auto mb-3"
                        />

                        <p className="font-semibold">

                          {module.name}

                        </p>

                      </div>

                    );
                  })}

                </div>

              </div>

            </div>

          </div>

        </section>

        {/* Cloud ERP Features */}

        <section
          id="cloud-features"
          className="scroll-mt-28 bg-white px-6 py-20"
        >

          <div className="mx-auto max-w-7xl">

            <div className="mb-14 text-center">

              <h2 className="text-3xl font-bold md:text-5xl">

                Cloud ERP Features

              </h2>

              <p className="mt-5 text-lg text-slate-600">

                Explore the capabilities of an integrated cloud ERP system.

              </p>

            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

              {features.map((feature) => {

                const Icon = feature.icon;

                return (

                  <article
                    key={feature.title}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-8 transition hover:border-teal-500 hover:shadow-lg"
                  >

                    <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-xl bg-teal-100 text-teal-700">

                      <Icon size={32} />

                    </div>

                    <h3 className="mb-3 text-2xl font-bold">

                      {feature.title}

                    </h3>

                    <p className="leading-7 text-slate-600">

                      {feature.description}

                    </p>

                  </article>

                );
              })}

            </div>

          </div>

        </section>

        {/* Call to Action */}

        <section className="bg-teal-800 px-6 py-16 text-center text-white">

          <h2 className="mb-5 text-3xl font-bold">

            Ready to Explore Cloud ERP?

          </h2>

          <p className="mb-8 text-lg text-teal-50">

            Discover how an integrated ERP solution can support your business.

          </p>

          <Link
            href="/#demo"
            className="inline-block rounded-lg bg-white px-6 py-4 font-semibold text-teal-800 hover:bg-teal-100"
          >

            Request Free Demo

          </Link>

        </section>

      </main>

      <Footer />

    </div>
  );
}