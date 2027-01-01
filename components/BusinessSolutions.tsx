"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import {
  Cloud,
  BriefcaseBusiness,
  Users,
  Store,
  Warehouse,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

/* ================= PRODUCT DATA ================= */

const products = [
  {
    name: "Boom ERP Cloud",
    subtitle: "For Medium & Large Businesses",
    icon: Cloud,
    href: "/products/cloud-erp",
  },
  {
    name: "Boom Small Business ERP",
    subtitle: "For Small & Growing Businesses",
    icon: BriefcaseBusiness,
    href: "/products/small-business-erp",
  },
  {
    name: "Human Resource Management",
    subtitle: "HRM",
    icon: Users,
    href: "/products/hrm",
  },
  {
    name: "Sales Force Automation",
    subtitle: "SFA",
    icon: TrendingUp,
    href: "/products/sfa",
  },
  {
    name: "Warehouse Management System",
    subtitle: "WMS",
    icon: Warehouse,
    href: "/products/warehouse-management",
  },
  {
    name: "Point of Sale",
    subtitle: "POS",
    icon: Store,
    href: "/products/pos",
  },
];

/* ================= BUSINESS SOLUTIONS ================= */

export default function BusinessSolutions() {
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
      id="solutions"
      ref={sectionRef}
      className={`boom-business-solutions bg-white px-4 py-8 sm:px-8 lg:py-12 ${
        visible ? "boom-business-visible" : ""
      }`}
    >

      {/* ================= DARK GRADIENT CONTAINER ================= */}

      <div className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-[24px] bg-[#142D46] px-6 py-14 text-white sm:px-10 lg:px-16 lg:py-20">

        {/* ================= ANIMATED BACKGROUND ================= */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-[#20465B] via-[#17324D] to-[#16244D]"
        />

        <div
          aria-hidden="true"
          className="boom-business-glow pointer-events-none absolute -right-32 -top-32 -z-10 size-[450px] rounded-full bg-blue-600/20 blur-[130px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-32 -z-10 size-96 rounded-full bg-cyan-500/10 blur-[110px]"
        />

        {/* ================= INTRODUCTION ================= */}

        <div className="boom-business-heading grid items-start gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">

          {/* LEFT HEADING */}

          <div>

            <h2 className="text-3xl font-bold leading-[1.2] tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-[52px]">

              Comprehensive Business Solutions

              <span className="mt-2 block text-[#FCD34D]">
                Powered by Boom ERP
              </span>

            </h2>

          </div>

          {/* RIGHT DESCRIPTION */}

          <div>

            <p className="max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">

              Boom ERP delivers connected business solutions
              designed for small businesses, growing
              organizations and large enterprises.

              From finance and workforce management to
              inventory, sales and warehouse operations,
              our integrated platform helps businesses
              streamline operations and improve productivity.

            </p>

            {/* DEMO BUTTON */}

            <Link
              href="/#demo"
              className="group mt-7 inline-flex items-center justify-center gap-3 rounded-lg bg-[#FFD447] px-7 py-4 text-sm font-bold text-[#17345A] transition-all duration-300 hover:bg-[#FFE171] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-base"
            >

              Request Free Demo

              <ArrowRight
                size={19}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:translate-x-1"
              />

            </Link>

          </div>

        </div>

        {/* ================= PRODUCT GRID ================= */}

        <div
          id="products"
          className="mt-14 grid scroll-mt-24 grid-cols-2 gap-x-4 gap-y-8 border-t border-white/15 pt-12 md:grid-cols-3 lg:mt-16 lg:gap-x-8 lg:gap-y-10"
        >

          {products.map((product, index) => {
            const Icon = product.icon;

            return (
              <Link
                key={product.href}
                href={product.href}
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
                className="boom-business-product group flex min-h-[200px] flex-col items-center justify-center rounded-2xl px-3 py-6 text-center transition-colors duration-300 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:px-6"
              >

                {/* ================= PRODUCT ICON ================= */}

                <div className="boom-business-icon relative mb-6 flex size-20 items-center justify-center rounded-[22px] border border-blue-200/20 bg-blue-400/10 transition-all duration-300 sm:size-24">

                  <div
                    aria-hidden="true"
                    className="absolute inset-2 rounded-2xl bg-linear-to-br from-blue-400/20 to-transparent"
                  />

                  <Icon
                    size={44}
                    strokeWidth={1.55}
                    aria-hidden="true"
                    className="relative text-[#C6E2FF] transition-colors duration-300 group-hover:text-[#FFD447]"
                  />

                </div>

                {/* ================= PRODUCT NAME ================= */}

                <h3 className="max-w-[290px] text-lg font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-[#FFD447] sm:text-xl lg:text-2xl">

                  {product.name}

                </h3>

                {/* ================= PRODUCT SUBTITLE ================= */}

                <p className="mt-2 text-sm leading-6 text-slate-300 transition-colors group-hover:text-amber-200 sm:text-base">

                  ({product.subtitle})

                </p>

                {/* ================= HOVER ARROW ================= */}

                <span className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#FFD447] opacity-100 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">

                  Explore Product

                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                  />

                </span>

              </Link>
            );
          })}

        </div>

      </div>

      {/* ================= CUSTOM ANIMATIONS ================= */}

      <style>{`
        @keyframes boomBusinessReveal {
          from {
            opacity: 0;
            transform: translateY(24px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes boomBusinessGlow {
          0%, 100% {
            transform: translate(0, 0);
            opacity: 0.65;
          }

          50% {
            transform: translate(-25px, 25px);
            opacity: 1;
          }
        }

        .boom-business-visible .boom-business-heading {
          animation: boomBusinessReveal 0.7s ease-out both;
        }

        .boom-business-visible .boom-business-product {
          animation-name: boomBusinessReveal;
          animation-duration: 0.7s;
          animation-timing-function: ease-out;
          animation-fill-mode: backwards;
        }

        .boom-business-visible .boom-business-glow {
          animation: boomBusinessGlow 8s ease-in-out infinite;
        }

        .boom-business-product:hover .boom-business-icon {
          transform: translateY(-7px) scale(1.08);
          border-color: rgba(255, 212, 71, 0.6);
          box-shadow: 0 10px 35px rgba(59, 130, 246, 0.22);
        }

        @media (prefers-reduced-motion: reduce) {
          .boom-business-heading,
          .boom-business-product,
          .boom-business-icon,
          .boom-business-glow {
            animation: none !important;
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>

    </section>
  );
}