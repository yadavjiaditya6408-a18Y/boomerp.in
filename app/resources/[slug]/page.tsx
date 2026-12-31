import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const articles = [
  {
    slug: "what-is-erp",
    category: "ERP Guide",
    title: "What is ERP and Why Does Your Business Need It?",
    description:
      "Understand how ERP connects different departments and simplifies business operations.",

    sections: [
      {
        heading: "What is ERP?",
        content:
          "Enterprise Resource Planning (ERP) is a software system that connects essential business departments such as finance, inventory, procurement, sales and human resources through a centralized platform.",
      },
      {
        heading: "Why Do Businesses Need ERP?",
        content:
          "ERP can help businesses reduce repetitive manual work, maintain consistent information and improve coordination between departments.",
      },
      {
        heading: "Key Benefits of ERP",
        content:
          "An integrated ERP system can improve operational visibility, simplify reporting, support informed decisions and help businesses manage their resources more effectively.",
      },
      {
        heading: "Choosing the Right ERP Solution",
        content:
          "Businesses should evaluate their requirements, implementation costs, available modules, scalability, security controls and customer support before selecting an ERP solution.",
      },
    ],
  },
  {
    slug: "procurement-process",
    category: "Procurement",
    title: "Understanding the Procurement Process",
    description:
      "Learn how businesses manage suppliers, purchasing and procurement activities.",

    sections: [
      {
        heading: "What is Procurement?",
        content:
          "Procurement is the process of obtaining goods and services required for business operations. It includes identifying requirements, evaluating suppliers and managing purchases.",
      },
      {
        heading: "Purchase Requisition and RFQ",
        content:
          "A purchase requisition records an internal purchasing requirement. A Request for Quotation allows businesses to request pricing and commercial terms from potential suppliers.",
      },
      {
        heading: "Supplier Selection and Purchase Order",
        content:
          "Businesses evaluate supplier quotations based on price, quality, delivery and other requirements. A purchase order is then issued to the selected supplier.",
      },
      {
        heading: "Goods Receipt and Invoice Verification",
        content:
          "Received goods are checked against purchase requirements. Supplier invoices are verified against relevant purchasing and receipt records before payment.",
      },
      {
        heading: "Role of ERP in Procurement",
        content:
          "ERP can help centralize purchase records, track approvals, manage suppliers and improve visibility across procurement activities.",
      },
    ],
  },
  {
    slug: "inventory-management",
    category: "Inventory",
    title: "Benefits of Inventory Management",
    description:
      "Discover how inventory management helps businesses track and control stock.",

    sections: [
      {
        heading: "What is Inventory Management?",
        content:
          "Inventory management involves tracking, organizing and controlling business stock, including raw materials, finished goods and other products.",
      },
      {
        heading: "Improved Stock Visibility",
        content:
          "Accurate inventory records help businesses understand available quantities, incoming stock and outgoing products.",
      },
      {
        heading: "Reducing Stock Shortages and Excess Inventory",
        content:
          "Effective stock planning helps businesses identify low-stock products, avoid unnecessary purchases and manage inventory according to demand.",
      },
      {
        heading: "Inventory Management with ERP",
        content:
          "ERP can connect inventory information with purchasing, sales and warehouse operations to support better planning and coordination.",
      },
    ],
  },
];

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const article = articles.find(
    (item) => item.slug === slug
  );

  if (!article) {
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

              <Link
                href="/resources"
                className="hover:text-teal-700"
              >
                Resources
              </Link>

              <span>/</span>

              <span className="font-semibold text-teal-700">
                {article.category}
              </span>

            </div>

            <div className="text-center">

              <p className="mb-5 font-semibold text-teal-700">
                {article.category}
              </p>

              <h1 className="mx-auto max-w-5xl text-4xl font-bold leading-tight text-slate-900 md:text-6xl">

                {article.title}

              </h1>

              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">

                {article.description}

              </p>

            </div>

          </div>

        </section>

        {/* Article Content */}

        <article className="bg-white px-6 py-20">

          <div className="mx-auto max-w-4xl space-y-12">

            {article.sections.map((section) => (

              <section key={section.heading}>

                <h2 className="mb-5 text-2xl font-bold text-slate-900 md:text-3xl">

                  {section.heading}

                </h2>

                <p className="text-lg leading-8 text-slate-600">

                  {section.content}

                </p>

              </section>

            ))}

            <Link
              href="/resources#resources"
              className="inline-flex items-center gap-2 font-semibold text-teal-700 hover:text-teal-900"
            >

              <ArrowLeft size={20} />

              Back to Resources

            </Link>

          </div>

        </article>

        {/* Contact Section */}

        <section className="bg-teal-800 px-6 py-20 text-center text-white">

          <h2 className="text-3xl font-bold md:text-4xl">

            Explore Boom ERP Solutions

          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-teal-50">

            Discover ERP solutions for your business requirements.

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