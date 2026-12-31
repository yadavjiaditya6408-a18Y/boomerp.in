import Link from "next/link";
import Navbar from "../../components/Navbar";
import AboutUs from "../../components/AboutUs";
import WhyChooseUs from "../../components/WhyChooseUs";
import Footer from "../../components/Footer";

export default function AboutPage() {

  return (

    <div className="min-h-screen bg-white text-slate-900">

      <Navbar />

      <main>

        {/* About Us Hero Section */}

        <section className="bg-teal-50 px-6 py-16 md:py-24">

          <div className="mx-auto max-w-7xl">

            {/* Breadcrumb */}

            <nav
              aria-label="Breadcrumb"
              className="mb-10 flex items-center gap-3 text-sm text-slate-600"
            >

              <Link href="/" className="hover:text-teal-700">
                Home
              </Link>

              <span>/</span>

              <span className="font-semibold text-teal-700">
                About Us
              </span>

            </nav>

            {/* Hero Content */}

            <div className="mx-auto max-w-4xl text-center">

              <h1 className="text-4xl font-bold leading-tight md:text-6xl">

                Connecting Businesses.{" "}

                <span className="text-teal-700">
                  Enabling Growth.
                </span>

              </h1>

              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">

                Discover the purpose behind Boom ERP and our
                approach to simplifying business operations
                through integrated technology.

              </p>

              <Link
                href="#about"
                className="mt-8 inline-flex rounded-xl bg-teal-800 px-8 py-4 font-semibold text-white transition hover:bg-teal-900"
              >

                Discover Our Story →

              </Link>

            </div>

          </div>

        </section>

        {/* Company Overview, Mission and Vision */}

        <AboutUs />

        {/* Why Choose Boom ERP */}

        <WhyChooseUs />

        {/* Contact Call to Action */}

        <section className="bg-teal-800 px-6 py-20 text-white">

          <div className="mx-auto max-w-4xl text-center">

            <h2 className="text-3xl font-bold md:text-5xl">

              Ready to Transform Your Business?

            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-teal-50">

              Discover how Boom ERP can help connect your business
              operations and simplify everyday workflows.

            </p>

            <Link
              href="/#contact"
              className="mt-8 inline-flex rounded-xl bg-white px-8 py-4 font-semibold text-teal-800 transition hover:bg-teal-100"
            >

              Contact Our Team →

            </Link>

          </div>

        </section>

      </main>

      <Footer />

    </div>

  );

}