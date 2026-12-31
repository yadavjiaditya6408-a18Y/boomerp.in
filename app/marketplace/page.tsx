import Link from "next/link";
import Navbar from "../../components/Navbar";
import Marketplace from "../../components/Marketplace";
import Footer from "../../components/Footer";
export default function MarketplacePage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">

      <Navbar />

      <main>

        {/* Marketplace Hero Section */}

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
                Marketplace
              </span>
            </nav>

            {/* Hero Content */}

            <div className="mx-auto max-w-4xl text-center">

              <h1 className="text-4xl font-bold leading-tight md:text-6xl">
                Extend Your Business with{" "}
                <span className="text-teal-700">
                  Boom ERP Marketplace.
                </span>
              </h1>

              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
                Discover planned integrations that help connect
                your business applications, simplify workflows
                and improve productivity.
              </p>

              <Link
                href="#marketplace"
                className="mt-8 inline-flex rounded-xl bg-teal-800 px-8 py-4 font-semibold text-white transition hover:bg-teal-900"
              >
                Explore Integrations →
              </Link>

            </div>

          </div>

        </section>

        {/* Marketplace Integration Cards */}

        <Marketplace />

            </main>

      <Footer />

    </div>
  );
}