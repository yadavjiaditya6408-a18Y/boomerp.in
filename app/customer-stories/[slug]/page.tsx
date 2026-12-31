import Link from "next/link";
import { notFound } from "next/navigation";

import {
  Factory,
  Store,
  Truck,
  CircleCheck,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const stories = [
  {
    slug: "manufacturing",
    industry: "Manufacturing",
    title: "Simplifying Production Management",
    icon: Factory,

    challenge:
      "Manufacturing businesses may face difficulties managing production schedules, raw materials, purchasing and finished goods across separate systems.",

    solution:
      "An integrated ERP solution can connect production planning, procurement, inventory and finance to improve coordination between departments.",

    benefits: [
      "Improved Production Planning",
      "Raw Material Tracking",
      "Inventory Visibility",
      "Procurement Coordination",
      "Production Cost Monitoring",
      "Centralized Reporting",
    ],

    relatedPage: "/industries/manufacturing",
  },
  {
    slug: "retail",
    industry: "Retail",
    title: "Connecting Retail Operations",
    icon: Store,

    challenge:
      "Retail businesses may struggle to manage billing, stock availability, customer orders and sales information across disconnected systems.",

    solution:
      "An integrated ERP platform can connect point of sale, inventory, sales and finance to support coordinated retail operations.",

    benefits: [
      "Simplified Billing",
      "Stock Visibility",
      "Sales Monitoring",
      "Customer Order Management",
      "Inventory Coordination",
      "Centralized Business Reports",
    ],

    relatedPage: "/industries/retail-ecommerce",
  },
  {
    slug: "distribution",
    industry: "Distribution",
    title: "Streamlining Order Management",
    icon: Truck,

    challenge:
      "Distribution businesses may face challenges tracking customer orders, warehouse stock, dispatch activities and deliveries.",

    solution:
      "ERP can connect sales, warehouse management, procurement and distribution workflows to support efficient order fulfillment.",

    benefits: [
      "Centralized Order Management",
      "Warehouse Stock Tracking",
      "Dispatch Coordination",
      "Order Status Visibility",
      "Inventory Planning",
      "Distribution Reporting",
    ],

    relatedPage: "/industries/wholesale-distribution",
  },
];

export function generateStaticParams() {
  return stories.map((story) => ({
    slug: story.slug,
  }));
}

export default async function StoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {

  const { slug } = await params;

  const story = stories.find(
    (item) => item.slug === slug
  );

  if (!story) {
    notFound();
  }

  const Icon = story.icon;

  return (
    <>
      <Navbar />

      <main>

        {/* Hero Section */}

        <section className="bg-teal-50 px-6 pb-20 pt-32">

          <div className="mx-auto max-w-7xl">

            {/* Breadcrumb */}

            <div className="mb-12 flex flex-wrap items-center gap-3 text-sm text-slate-600">

              <Link href="/" className="hover:text-teal-700">
                Home
              </Link>

              <span>/</span>

              <Link
                href="/customer-stories"
                className="hover:text-teal-700"
              >
                Customer Stories
              </Link>

              <span>/</span>

              <span className="font-semibold text-teal-700">
                {story.industry}
              </span>

            </div>

            <div className="text-center">

              <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-teal-800 text-white">

                <Icon size={48} aria-hidden="true" />

              </div>

              <p className="mb-4 font-semibold text-teal-700">

                {story.industry}

              </p>

              <h1 className="mx-auto max-w-5xl text-4xl font-bold text-slate-900 md:text-6xl">

                {story.title}

              </h1>

              <p className="mt-6 text-lg text-slate-600">

                Illustrative Business Use Case

              </p>

            </div>

          </div>

        </section>

        {/* Business Challenge and Solution */}

        <section className="bg-white px-6 py-20">

          <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">

            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-8">

              <h2 className="mb-6 text-3xl font-bold text-slate-900">

                Business Challenge

              </h2>

              <p className="text-lg leading-8 text-slate-600">

                {story.challenge}

              </p>

            </article>

            <article className="rounded-2xl border border-teal-200 bg-teal-50 p-8">

              <h2 className="mb-6 text-3xl font-bold text-teal-800">

                ERP Solution

              </h2>

              <p className="text-lg leading-8 text-slate-600">

                {story.solution}

              </p>

            </article>

          </div>

        </section>

        {/* Potential Benefits */}

        <section className="bg-slate-50 px-6 py-20">

          <div className="mx-auto max-w-7xl">

            <h2 className="mb-12 text-center text-3xl font-bold text-slate-900 md:text-5xl">

              Potential Business Benefits

            </h2>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

              {story.benefits.map((benefit) => (

                <article
                  key={benefit}
                  className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
                >

                  <CircleCheck
                    size={32}
                    className="mb-5 text-teal-700"
                    aria-hidden="true"
                  />

                  <h3 className="text-xl font-semibold text-slate-900">

                    {benefit}

                  </h3>

                </article>

              ))}

            </div>

            <div className="mt-12 text-center">

              <Link
                href={story.relatedPage}
                className="inline-flex items-center gap-3 rounded-xl bg-teal-800 px-8 py-4 font-semibold text-white transition hover:bg-teal-900"
              >

                Explore Industry Solutions

                <ArrowRight size={20} />

              </Link>

            </div>

          </div>

        </section>

        {/* Contact Section */}

        <section className="bg-teal-800 px-6 py-20 text-center text-white">

          <h2 className="text-3xl font-bold md:text-4xl">

            Explore ERP for Your Business

          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-teal-50">

            Connect with our team to discuss your
            business requirements.

          </p>

          <Link
            href="/#contact"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-semibold text-teal-800 transition hover:bg-teal-100"
          >

            Contact Our Team

            <ArrowRight size={20} />

          </Link>

        </section>

        {/* Back Navigation */}

        <div className="bg-white px-6 py-10 text-center">

          <Link
            href="/customer-stories#customer-stories"
            className="inline-flex items-center gap-2 rounded-xl border border-teal-700 px-6 py-3 font-semibold text-teal-700 hover:bg-teal-50"
          >

            <ArrowLeft size={20} />

            Back to Customer Stories

          </Link>

        </div>

      </main>

      <Footer />
    </>
  );
}