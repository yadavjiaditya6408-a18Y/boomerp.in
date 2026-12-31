import Link from "next/link";

import {
  Cloud,
  BarChart3,
  Settings,
  ShieldCheck,
  Expand,
  Headset,
  ArrowRight,
  ArrowUpRight,
  CircleCheck,
} from "lucide-react";

const benefits = [
  {
    title: "Cloud-Based ERP",
    description:
      "Access your business information through a connected cloud platform.",
    icon: Cloud,
    href: "/products/cloud-erp",
    iconStyle: "bg-blue-100 text-blue-700",
    background: "bg-blue-50",
    border: "border-blue-100 hover:border-blue-300",
    accent: "text-blue-700",
  },
  {
    title: "Real-Time Insights",
    description:
      "Explore business performance, reports and analytics for informed decisions.",
    icon: BarChart3,
    href: "/marketplace/business-analytics",
    iconStyle: "bg-violet-100 text-violet-700",
    background: "bg-violet-50",
    border: "border-violet-100 hover:border-violet-300",
    accent: "text-violet-700",
  },
  {
    title: "Business Automation",
    description:
      "Reduce repetitive manual tasks and simplify everyday business operations.",
    icon: Settings,
    href: "/about/benefits/business-automation",
    iconStyle: "bg-orange-100 text-orange-700",
    background: "bg-orange-50",
    border: "border-orange-100 hover:border-orange-300",
    accent: "text-orange-700",
  },
  {
    title: "Data Security",
    description:
      "Explore how access management and permission controls help protect business information.",
    icon: ShieldCheck,
    href: "/about/benefits/data-security",
    iconStyle: "bg-emerald-100 text-emerald-700",
    background: "bg-emerald-50",
    border: "border-emerald-100 hover:border-emerald-300",
    accent: "text-emerald-700",
  },
  {
    title: "Scalable Solutions",
    description:
      "Adapt your ERP requirements as your business grows and operations evolve.",
    icon: Expand,
    href: "/about/benefits/scalable-solutions",
    iconStyle: "bg-cyan-100 text-cyan-700",
    background: "bg-cyan-50",
    border: "border-cyan-100 hover:border-cyan-300",
    accent: "text-cyan-700",
  },
  {
    title: "Customer Support",
    description:
      "Discuss your requirements and get guidance for your ERP implementation journey.",
    icon: Headset,
    href: "/#contact",
    iconStyle: "bg-pink-100 text-pink-700",
    background: "bg-pink-50",
    border: "border-pink-100 hover:border-pink-300",
    accent: "text-pink-700",
  },
];

export default function WhyChooseUs() {

  return (
    <section
      id="why-choose-us"
      className="relative isolate scroll-mt-28 overflow-hidden bg-white px-6 py-20 lg:py-28"
    >

      {/* Background Glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-blue-100/70 blur-[120px]"
      />

      <div className="mx-auto max-w-7xl">

        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.6fr] lg:gap-16">

          {/* Left Side - Main Content */}

          <div className="lg:py-5">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">

              <ShieldCheck size={18} aria-hidden="true" />

              Why Choose Boom ERP?

            </div>

            <h2 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">

              Work Smarter.

              <span className="mt-2 block bg-linear-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">

                Grow Stronger.

              </span>

            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">

              Bring your business operations together with integrated
              technology designed to simplify processes, improve
              productivity and support your business growth.

            </p>

            {/* Key Benefits */}

            <div className="mt-8 space-y-5">

              {[
                "Connected Business Operations",
                "Centralized Business Information",
                "Flexible and Scalable Solutions",
                "Simplified Business Management",
              ].map((feature) => (

                <div
                  key={feature}
                  className="flex items-center gap-3"
                >

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">

                    <CircleCheck
                      size={19}
                      aria-hidden="true"
                    />

                  </div>

                  <span className="font-medium text-slate-700">

                    {feature}

                  </span>

                </div>

              ))}

            </div>

            {/* Main CTA */}

            <Link
              href="/#demo"
              className="group mt-9 inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >

              Discover Boom ERP

              <ArrowRight
                size={20}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:translate-x-1"
              />

            </Link>

          </div>

          {/* Right Side - Benefits Grid */}

          <div className="grid gap-5 sm:grid-cols-2">

            {benefits.map((benefit) => {

              const Icon = benefit.icon;

              return (

                <Link
                  key={benefit.title}
                  href={benefit.href}
                  className={`group flex min-h-[265px] flex-col rounded-3xl border p-6 transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${benefit.background} ${benefit.border}`}
                >

                  {/* Icon and Navigation */}

                  <div className="flex items-center justify-between gap-3">

                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 motion-safe:group-hover:scale-110 ${benefit.iconStyle}`}
                    >

                      <Icon
                        size={28}
                        aria-hidden="true"
                      />

                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white bg-white/80">

                      <ArrowUpRight
                        size={20}
                        aria-hidden="true"
                        className={`${benefit.accent} transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5`}
                      />

                    </div>

                  </div>

                  {/* Card Title */}

                  <h3 className="mt-6 text-xl font-bold tracking-tight text-slate-900">

                    {benefit.title}

                  </h3>

                  {/* Description */}

                  <p className="mb-5 mt-3 text-sm leading-7 text-slate-600">

                    {benefit.description}

                  </p>

                  {/* Learn More */}

                  <div
                    className={`mt-auto flex items-center gap-2 text-sm font-semibold ${benefit.accent}`}
                  >

                    Learn More

                    <ArrowRight
                      size={17}
                      aria-hidden="true"
                      className="transition-transform motion-safe:group-hover:translate-x-1"
                    />

                  </div>

                </Link>

              );
            })}

          </div>

        </div>

      </div>

    </section>
  );
}