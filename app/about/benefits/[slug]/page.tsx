import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CircleCheck,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const benefits = [
  {
    slug: "business-automation",
    title: "Business Automation",
    description:
      "Simplify everyday business processes and reduce repetitive manual work through integrated ERP workflows.",

    features: [
      "Automated Business Workflows",
      "Simplified Approval Processes",
      "Connected Department Operations",
      "Reduced Manual Data Entry",
      "Improved Operational Efficiency",
      "Centralized Business Information",
    ],

    overview:
      "Business automation helps organizations simplify repetitive activities, improve coordination and focus on important business decisions.",
  },
  {
    slug: "data-security",
    title: "Data Security",
    description:
      "Explore important security practices for managing business information responsibly.",

    features: [
      "Role-Based Access Control",
      "User Permission Management",
      "Secure Authentication",
      "Activity and Audit Tracking",
      "Data Backup and Recovery",
      "Controlled Information Access",
    ],

    overview:
      "A reliable ERP security strategy should include appropriate access controls, authentication, monitoring and data protection practices. Contact our team to learn about available security capabilities.",
  },
  {
    slug: "scalable-solutions",
    title: "Scalable Solutions",
    description:
      "Explore flexible ERP solutions designed around evolving business requirements.",

    features: [
      "Flexible Business Modules",
      "Growing Business Requirements",
      "Multi-Department Operations",
      "Centralized Data Management",
      "Expandable Business Workflows",
      "Long-Term Business Growth",
    ],

    overview:
      "Scalable ERP solutions help businesses plan for changing operational needs as departments, users and business activities expand.",
  },
];

export function generateStaticParams() {
  return benefits.map((benefit) => ({
    slug: benefit.slug,
  }));
}

export default async function BenefitPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {

  const { slug } = await params;

  const benefit = benefits.find(
    (item) => item.slug === slug
  );

  if (!benefit) {
    notFound();
  }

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

              <Link href="/about" className="hover:text-teal-700">
                About Us
              </Link>

              <span>/</span>

              <span className="font-semibold text-teal-700">
                {benefit.title}
              </span>

            </div>

            <div className="text-center">

              <h1 className="text-4xl font-bold text-slate-900 md:text-6xl">
                {benefit.title}
              </h1>

              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
                {benefit.description}
              </p>

            </div>

          </div>

        </section>

        {/* Overview */}

        <section className="bg-white px-6 py-16">

          <div className="mx-auto max-w-4xl text-center">

            <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
              Overview
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              {benefit.overview}
            </p>

          </div>

        </section>

        {/* Key Considerations */}

        <section className="bg-slate-50 px-6 py-20">

          <div className="mx-auto max-w-7xl">

            <h2 className="mb-12 text-center text-3xl font-bold text-slate-900 md:text-4xl">
              Key Considerations
            </h2>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

              {benefit.features.map((feature) => (

                <article
                  key={feature}
                  className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
                >

                  <CircleCheck
                    size={32}
                    className="mb-5 text-teal-700"
                    aria-hidden="true"
                  />

                  <h3 className="text-xl font-semibold text-slate-900">
                    {feature}
                  </h3>

                </article>

              ))}

            </div>

          </div>

        </section>

        {/* Contact Section */}

        <section className="bg-teal-800 px-6 py-20 text-center text-white">

          <h2 className="text-3xl font-bold md:text-4xl">
            Discover How Boom ERP Can Help
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-teal-50">
            Connect with our team to discuss your business
            requirements and available ERP solutions.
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
            href="/about#why-choose-us"
            className="inline-flex items-center gap-2 rounded-xl border border-teal-700 px-6 py-3 font-semibold text-teal-700 transition hover:bg-teal-50"
          >
            <ArrowLeft size={20} />
            Back to About Us
          </Link>

        </div>

      </main>

      <Footer />
    </>
  );
}