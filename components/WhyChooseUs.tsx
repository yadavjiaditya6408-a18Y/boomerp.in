"use client";

import { useEffect, useRef, useState } from "react";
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
} from "lucide-react";

/* ================= BENEFITS DATA ================= */

const benefits = [
  {
    title: "Cloud-Based ERP",
    description:
      "Access your business information through a connected cloud platform and manage essential business operations from one integrated workspace.",
    icon: Cloud,
    href: "/products/cloud-erp",
  },
  {
    title: "Real-Time Insights",
    description:
      "Explore financial reports, business performance and operational analytics to support better informed business decisions.",
    icon: BarChart3,
    href: "/marketplace/business-analytics",
  },
  {
    title: "Business Automation",
    description:
      "Simplify repetitive business activities, improve process coordination and reduce unnecessary manual work.",
    icon: Settings,
    href: "/about/benefits/business-automation",
  },
  {
    title: "Data Security & Access Control",
    description:
      "Manage user permissions and explore role-based access controls to help protect important business information.",
    icon: ShieldCheck,
    href: "/about/benefits/data-security",
  },
  {
    title: "Flexibility & Scalability",
    description:
      "Adapt your ERP requirements as your business grows. Connect additional business functions as your operational needs evolve.",
    icon: Expand,
    href: "/about/benefits/scalable-solutions",
  },
  {
    title: "Customer-Focused Support",
    description:
      "Discuss your business requirements with our team and receive guidance throughout your ERP selection and implementation journey.",
    icon: Headset,
    href: "/#contact",
  },
];

/* ================= MAIN COMPONENT ================= */

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);

  const [visible, setVisible] = useState(false);

  /* ================= SCROLL ANIMATION ================= */

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="why-choose-us"
      ref={sectionRef}
      className={`boom-why-section relative isolate scroll-mt-24 overflow-hidden bg-white py-16 sm:py-20 lg:py-24 ${
        visible ? "boom-why-visible" : ""
      }`}
    >

      {/* ================= BACKGROUND PATTERN ================= */}

      <div
        aria-hidden="true"
        className="boom-why-pattern pointer-events-none absolute inset-0 -z-10"
      />

      {/* SOFT BACKGROUND GLOW */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-24 -z-10 size-96 rounded-full bg-blue-100/30 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 size-96 rounded-full bg-amber-100/30 blur-[120px]"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 xl:px-16">

        {/* ================= CENTER HEADING ================= */}

        <div className="boom-why-heading mx-auto mb-14 max-w-[850px] text-center lg:mb-20">

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#17345A] sm:text-4xl lg:text-5xl">

            Why Choose Boom ERP

            <span className="mt-1 block text-[#2563EB]">
              Cloud Solutions?
            </span>

          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">

            Experience a flexible and connected ERP platform
            designed to simplify business operations,
            improve collaboration and support your
            organization&apos;s growth.

          </p>

          <div
            aria-hidden="true"
            className="mx-auto mt-6 h-1 w-16 rounded-full bg-[#FFD447]"
          />

        </div>

        {/* ================= SIX BENEFITS GRID ================= */}

        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-14 lg:gap-y-14">

          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <Link
                key={benefit.href}
                href={benefit.href}
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
                className="boom-why-item group flex min-w-0 flex-col rounded-xl border-b border-slate-200/80 px-3 pb-7 pt-3 transition-all duration-300 hover:border-blue-300 hover:bg-white/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
              >

                {/* ================= COMPACT ICON ================= */}

                <div className="boom-why-icon relative mb-5 flex size-12 items-center justify-center rounded-xl border border-blue-100 bg-[#EFF6FF] text-[#17345A] transition-all duration-300 group-hover:border-amber-200 group-hover:bg-[#FFD447]">

                  <Icon
                    size={28}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />

                </div>

                {/* ================= BENEFIT TITLE ================= */}

                <h3 className="text-lg font-bold leading-snug text-[#17345A] transition-colors group-hover:text-blue-700 sm:text-xl">

                  {benefit.title}

                </h3>

                {/* ================= DESCRIPTION ================= */}

                <p className="mb-5 mt-4 text-sm leading-7 text-slate-600 sm:text-base">

                  {benefit.description}

                </p>

                {/* ================= LEARN MORE ================= */}

                <div className="mt-auto flex items-center gap-2 text-sm font-semibold text-blue-700">

                  Learn More

                  <ArrowUpRight
                    size={17}
                    aria-hidden="true"
                    className="transition-transform duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
                  />

                </div>

              </Link>
            );
          })}

        </div>

        {/* ================= BOTTOM CTA ================= */}

        <div className="mt-12 flex justify-center lg:mt-16">

          <Link
            href="/#demo"
            className="group inline-flex items-center justify-center gap-3 rounded-lg bg-[#FFD447] px-7 py-4 text-sm font-bold text-[#17345A] transition-all duration-300 hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          >

            Discover Boom ERP

            <ArrowRight
              size={19}
              aria-hidden="true"
              className="transition-transform motion-safe:group-hover:translate-x-1"
            />

          </Link>

        </div>

      </div>

      {/* ================= CUSTOM STYLING ================= */}

      <style>{`
        .boom-why-pattern {
          background-image: radial-gradient(
            circle,
            rgba(37, 99, 235, 0.13) 1.2px,
            transparent 1.2px
          );

          background-size: 13px 13px;

          mask-image: radial-gradient(
            ellipse at center,
            black 0%,
            transparent 76%
          );

          opacity: 0.65;
        }

        @keyframes boomWhyReveal {
          from {
            opacity: 0;
            transform: translateY(25px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .boom-why-visible .boom-why-heading {
          animation: boomWhyReveal 0.75s ease-out;
        }

        .boom-why-visible .boom-why-item {
          animation-name: boomWhyReveal;
          animation-duration: 0.6s;
          animation-timing-function: ease-out;
          animation-fill-mode: backwards;
        }

        .boom-why-item:hover .boom-why-icon {
          transform: translateY(-5px) scale(1.08);
        }

        .boom-why-item:hover {
          transform: translateY(-3px);
        }

        @media (prefers-reduced-motion: reduce) {
          .boom-why-heading,
          .boom-why-item,
          .boom-why-icon {
            animation: none !important;
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>

    </section>
  );
}