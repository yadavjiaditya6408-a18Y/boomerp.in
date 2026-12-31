import Link from "next/link";
import { ArrowRight } from "lucide-react";

import Navbar from "@/components/Navbar";
import Resources from "@/components/Resources";
import Footer from "@/components/Footer";

export default function ResourcesPage() {
  return (
    <>
      <Navbar />

      <main>

        {/* Hero Section */}

        <section className="bg-teal-50 px-6 pb-24 pt-32">

          <div className="mx-auto max-w-7xl">

            {/* Breadcrumb */}

            <div className="mb-12 flex items-center gap-3 text-sm text-slate-600">

              <Link href="/" className="hover:text-teal-700">
                Home
              </Link>

              <span>/</span>

              <span className="font-semibold text-teal-700">
                Resources
              </span>

            </div>

            <div className="text-center">

              <h1 className="text-4xl font-bold leading-tight text-slate-900 md:text-6xl">

                Knowledge That Helps

                <span className="mt-3 block text-teal-700">
                  Your Business Grow.
                </span>

              </h1>

              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">

                Explore ERP guides, business articles and
                practical insights to better understand
                connected business operations.

              </p>

              <Link
                href="#resources"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-teal-800 px-8 py-4 font-semibold text-white transition hover:bg-teal-900"
              >

                Explore Resources

                <ArrowRight size={20} />

              </Link>

            </div>

          </div>

        </section>

        {/* Updated Resources Component */}

        <Resources />

        {/* Contact Section */}

        <section className="bg-teal-800 px-6 py-20 text-center text-white">

          <h2 className="text-3xl font-bold md:text-4xl">

            Want to Learn More About Boom ERP?

          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-teal-50">

            Connect with our team to explore ERP solutions
            for your business requirements.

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