import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
const integrations = [
  {
    slug: "payment-gateway",
    title: "Payment Gateway",
    category: "Finance",
    description:
      "Connect payment services with Boom ERP to simplify business payment workflows.",
    features: [
      "Online Payment Processing",
      "Payment Status Tracking",
      "Payment Reconciliation",
      "Transaction Reporting",
      "Invoice Payment Integration",
      "Refund Management",
    ],
  },
  {
    slug: "e-commerce",
    title: "E-Commerce",
    category: "Sales",
    description:
      "Connect online stores with your ERP platform and simplify digital commerce operations.",
    features: [
      "Online Order Management",
      "Product Synchronization",
      "Inventory Synchronization",
      "Customer Management",
      "Order Status Tracking",
      "Sales Reporting",
    ],
  },
  {
    slug: "crm",
    title: "CRM",
    category: "Sales",
    description:
      "Connect customer relationship management tools with Boom ERP.",
    features: [
      "Lead Management",
      "Customer Information Management",
      "Sales Pipeline Tracking",
      "Customer Communication",
      "Follow-up Management",
      "Sales Analytics",
    ],
  },
  {
    slug: "shipping-logistics",
    title: "Shipping & Logistics",
    category: "Operations",
    description:
      "Connect shipping and logistics services to improve supply chain operations.",
    features: [
      "Shipment Management",
      "Delivery Tracking",
      "Dispatch Management",
      "Shipping Status Updates",
      "Logistics Reporting",
      "Delivery Partner Integration",
    ],
  },
  {
    slug: "business-analytics",
    title: "Business Analytics",
    category: "Finance",
    description:
      "Explore business data and performance insights through connected analytics tools.",
    features: [
      "Financial Reports",
      "Sales Analytics",
      "Inventory Analytics",
      "Performance Dashboards",
      "Business Intelligence",
      "Custom Reporting",
    ],
  },
  {
    slug: "barcode-scanner",
    title: "Barcode Scanner",
    category: "Operations",
    description:
      "Simplify inventory operations and product identification using barcode scanning.",
    features: [
      "Product Identification",
      "Inventory Tracking",
      "Stock Verification",
      "Goods Receiving",
      "Warehouse Operations",
      "Point of Sale Integration",
    ],
  },
];

export function generateStaticParams() {
  return integrations.map((integration) => ({
    slug: integration.slug,
  }));
}

export default async function IntegrationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {

  const { slug } = await params;

  const integration = integrations.find(
    (item) => item.slug === slug
  );

  if (!integration) {
    notFound();
  }

  return (

    <div className="min-h-screen bg-white text-slate-900">

      <Navbar />

      <main>

        {/* Hero Section */}

        <section className="bg-teal-50 px-6 py-20">

          <div className="mx-auto max-w-7xl">

            {/* Breadcrumb */}

            <nav
              aria-label="Breadcrumb"
              className="mb-10 flex flex-wrap items-center gap-3 text-sm text-slate-600"
            >

              <Link href="/" className="hover:text-teal-700">
                Home
              </Link>

              <span>/</span>

              <Link
                href="/marketplace"
                className="hover:text-teal-700"
              >
                Marketplace
              </Link>

              <span>/</span>

              <span className="font-semibold text-teal-700">
                {integration.title}
              </span>

            </nav>

            <div className="mx-auto max-w-4xl text-center">

              <p className="mb-5 font-semibold text-teal-700">
                {integration.category} Integration
              </p>

              <h1 className="text-4xl font-bold md:text-6xl">
                {integration.title}
              </h1>

              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
                {integration.description}
              </p>

              <p className="mt-6 font-medium text-teal-800">
                Planned Integration — Not yet available
              </p>

            </div>

          </div>

        </section>

        {/* Features Section */}

        <section className="px-6 py-20">

          <div className="mx-auto max-w-7xl">

            <h2 className="text-center text-3xl font-bold md:text-5xl">
              Planned Integration Features
            </h2>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

              {integration.features.map((feature) => (

                <article
                  key={feature}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-8 transition hover:border-teal-500 hover:shadow-md"
                >

                  <CheckCircle2
                    size={32}
                    className="mb-5 text-teal-700"
                  />

                  <h3 className="text-xl font-bold">
                    {feature}
                  </h3>

                </article>

              ))}

            </div>

            {/* Back Button */}

            <div className="mt-12 text-center">

              <Link
                href="/marketplace#marketplace"
                className="inline-flex items-center gap-3 rounded-xl bg-teal-800 px-7 py-4 font-semibold text-white transition hover:bg-teal-900"
              >

                <ArrowLeft size={20} />

                Back to Marketplace

              </Link>

            </div>

          </div>

        </section>

      </main>
<Footer />
    </div>

  );

}