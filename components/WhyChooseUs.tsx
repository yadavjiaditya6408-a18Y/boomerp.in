import Link from "next/link";

import {
  Cloud,
  BarChart3,
  Settings,
  ShieldCheck,
  Expand,
  Headset,
  ArrowRight,
} from "lucide-react";

const benefits = [
  {
    title: "Cloud-Based ERP",
    description:
      "Access your business information anytime, anywhere through a connected cloud platform.",
    icon: Cloud,
    href: "/products/cloud-erp",
  },
  {
    title: "Real-Time Insights",
    description:
      "Monitor business performance and make informed decisions with real-time reports and analytics.",
    icon: BarChart3,
    href: "/marketplace/business-analytics",
  },
  {
    title: "Business Automation",
    description:
      "Reduce repetitive manual tasks and simplify everyday business operations.",
    icon: Settings,
    href: "/about/benefits/business-automation",
  },
  {
    title: "Data Security",
    description:
      "Protect your business information with secure access and permission controls.",
    icon: ShieldCheck,
    href: "/about/benefits/data-security",
  },
  {
    title: "Scalable Solutions",
    description:
      "Adapt your ERP system as your business grows and operational requirements change.",
    icon: Expand,
    href: "/about/benefits/scalable-solutions",
  },
  {
    title: "Customer Support",
    description:
      "Get guidance and assistance throughout your ERP implementation journey.",
    icon: Headset,
    href: "/#contact",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="scroll-mt-28 bg-white px-6 py-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <div className="mb-14 text-center">

          <h2 className="text-3xl font-bold text-slate-900 md:text-5xl">
            Why Choose Boom ERP?
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Simplify your operations, improve productivity
            and manage your business with confidence.
          </p>

        </div>

        {/* Benefits Cards */}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {benefits.map((benefit) => {

            const Icon = benefit.icon;

            return (
              <Link
                key={benefit.title}
                href={benefit.href}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50 p-8 transition duration-300 hover:-translate-y-1 hover:border-teal-500 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-teal-700"
              >

                {/* Icon */}

                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-100 text-teal-700 transition group-hover:bg-teal-800 group-hover:text-white">

                  <Icon size={32} aria-hidden="true" />

                </div>

                {/* Card Title */}

                <h3 className="mb-4 text-2xl font-bold text-slate-900">

                  {benefit.title}

                </h3>

                {/* Card Description */}

                <p className="leading-7 text-slate-600">

                  {benefit.description}

                </p>

                {/* Learn More Link */}

                <div className="mt-auto flex items-center gap-2 pt-6 font-semibold text-teal-700">

                  Learn More

                  <ArrowRight
                    size={20}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  />

                </div>

              </Link>
            );
          })}

        </div>

      </div>

    </section>
  );
}