import Link from "next/link";
import { ArrowRight } from "lucide-react";

import Navbar from "@/components/Navbar";
import ContactUs from "@/components/ContactUs";
import Footer from "@/components/Footer";

export default function ContactPage() {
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
                Contact Us
              </span>

            </div>

            {/* Hero Content */}

            <div className="text-center">

              <h1 className="text-4xl font-bold leading-tight text-slate-900 md:text-6xl">

                Let&apos;s Connect.

                <span className="mt-3 block text-teal-700">

                  Let&apos;s Grow Together.

                </span>

              </h1>

              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">

                Have questions about ERP solutions?
                Explore how Boom ERP can support your
                business requirements.

              </p>

              <Link
                href="#contact"
                className="mt-8 inline-flex items-center gap-3 rounded-xl bg-teal-800 px-8 py-4 font-semibold text-white transition hover:bg-teal-900"
              >

                Contact Our Team

                <ArrowRight size={20} />

              </Link>

            </div>

          </div>

        </section>

        {/* Contact Form and Options */}

        <ContactUs />

      </main>

      <Footer />
    </>
  );
}