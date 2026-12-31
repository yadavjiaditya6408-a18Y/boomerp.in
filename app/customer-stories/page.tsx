import Link from "next/link";
import { ArrowRight } from "lucide-react";

import Navbar from "@/components/Navbar";
import CustomerStories from "@/components/CustomerStories";
import Footer from "@/components/Footer";

export default function CustomerStoriesPage() {
  return (
    <>
      <Navbar />

      <main>

        {/* Hero Section */}

        <section className="bg-teal-50 px-6 pb-24 pt-32">

          <div className="mx-auto max-w-7xl">

            {/* Breadcrumb */}

            <div className="mb-12 flex flex-wrap items-center gap-3 text-sm text-slate-600">

              <Link
                href="/"
                className="hover:text-teal-700"
              >
                Home
              </Link>

              <span>/</span>

              <span className="font-semibold text-teal-700">
                Customer Stories
              </span>

            </div>

            {/* Hero Content */}

            <div className="text-center">

              <h1 className="text-4xl font-bold leading-tight text-slate-900 md:text-6xl">

                Business Challenges.

                <span className="mt-3 block text-teal-700">

                  Connected ERP Solutions.

                </span>

              </h1>

              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">

                Explore illustrative business use cases
                and discover how connected ERP solutions
                can support different industries.

              </p>

              <Link
                href="#customer-stories"
                className="mt-8 inline-flex items-center gap-3 rounded-xl bg-teal-800 px-8 py-4 font-semibold text-white transition hover:bg-teal-900"
              >

                Explore Business Stories

                <ArrowRight size={20} />

              </Link>

            </div>

          </div>

        </section>

        {/* Customer Stories Section */}

        <CustomerStories />

        {/* Contact Section */}

        <section className="bg-teal-800 px-6 py-20 text-center text-white">

          <h2 className="text-3xl font-bold md:text-4xl">

            Ready to Transform Your Business?

          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-teal-50">

            Discover how integrated ERP solutions can
            support your business operations and growth.

          </p>

          <Link
            href="/#contact"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-semibold text-teal-800 transition hover:bg-teal-100"
          >

            Contact Our Team

            <ArrowRight size={20} />

          </Link>

        </section>

      </main>

      <Footer />
    </>
  );
}