import Link from "next/link";
import Image from "next/image";

import { ArrowRight, ChevronRight } from "lucide-react";

import Navbar from "@/components/Navbar";
import CustomerStories from "@/components/CustomerStories";
import Footer from "@/components/Footer";

export default function CustomerStoriesPage() {
  return (
    <>
      <Navbar />

      <main>

        {/* ================= HERO BANNER ================= */}

        <section className="boom-customer-hero relative isolate flex min-h-[500px] items-center justify-center overflow-hidden bg-[#17345A] px-6 py-24 sm:min-h-[580px] lg:min-h-[680px]">

          {/* ================= BACKGROUND IMAGE ================= */}

          <div
            aria-hidden="true"
            className="absolute inset-0 -z-20"
          >

            <Image
              src="/images/hero.png"
              alt=""
              fill
              sizes="100vw"
              loading="eager"
              fetchPriority="high"
              className="boom-customer-image object-cover object-center"
            />

          </div>

          {/* ================= DARK BLUE OVERLAY ================= */}

          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-r from-[#102F45]/95 via-[#17345A]/85 to-[#243A69]/75"
          />

          {/* ================= GRADIENT GLOW ================= */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-[#102B45]/80 via-transparent to-transparent"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-0 -z-10 size-[500px] rounded-full bg-blue-500/10 blur-[130px]"
          />

          {/* ================= BREADCRUMB ================= */}

          <nav
            aria-label="Breadcrumb"
            className="absolute left-6 top-8 flex flex-wrap items-center gap-2 text-sm text-slate-200 sm:left-10 lg:left-16"
          >

            <Link
              href="/"
              className="transition-colors hover:text-[#FFD447] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >

              Home

            </Link>

            <ChevronRight
              size={15}
              aria-hidden="true"
            />

            <span
              aria-current="page"
              className="font-semibold text-white"
            >

              Customer Stories

            </span>

          </nav>

          {/* ================= HERO CONTENT ================= */}

          <div className="boom-customer-content mx-auto w-full max-w-[1200px] text-center">

            {/* GOLD ACCENT */}

            <div
              aria-hidden="true"
              className="mx-auto mb-7 h-1 w-16 rounded-full bg-[#FFD447]"
            />

            {/* MAIN HEADING */}

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-[76px] xl:text-[84px]">

              Customer Stories

            </h1>

            {/* DESCRIPTION */}

            <p className="mx-auto mt-6 max-w-[720px] text-base leading-8 text-slate-200 sm:text-lg lg:text-xl">

              Explore business challenges and discover how
              connected Boom ERP solutions can support
              different industries, simplify operations
              and unlock new business opportunities.

            </p>

            {/* EXPLORE BUTTON */}

            <Link
              href="#customer-stories"
              className="group mt-9 inline-flex items-center justify-center gap-3 rounded-lg bg-[#FFD447] px-7 py-4 text-sm font-bold text-[#17345A] transition-all duration-300 hover:bg-amber-300 motion-safe:hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-base"
            >

              Explore Business Stories

              <ArrowRight
                size={20}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:translate-x-1"
              />

            </Link>

          </div>

        </section>

        {/* ================= CUSTOMER STORIES SECTION ================= */}

        <CustomerStories />

        {/* ================= CONTACT SECTION ================= */}

        <section className="relative isolate overflow-hidden bg-[#17345A] px-6 py-16 text-center text-white sm:py-20">

          {/* BACKGROUND EFFECT */}

          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-br from-[#17345A] to-[#224E78]"
          />

          <div className="mx-auto max-w-4xl">

            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">

              Ready to Transform Your Business?

            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">

              Discover how integrated ERP solutions can support
              your business operations and growth.

            </p>

            <Link
              href="/#contact"
              className="group mt-8 inline-flex items-center justify-center gap-3 rounded-lg bg-[#FFD447] px-7 py-4 text-sm font-bold text-[#17345A] transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-base"
            >

              Contact Our Team

              <ArrowRight
                size={20}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:translate-x-1"
              />

            </Link>

          </div>

        </section>

      </main>

      <Footer />

      {/* ================= HERO ANIMATIONS ================= */}

      <style>{`
        @keyframes boomCustomerReveal {
          from {
            opacity: 0;
            transform: translateY(30px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes boomCustomerImageZoom {
          from {
            transform: scale(1.08);
          }

          to {
            transform: scale(1);
          }
        }

        .boom-customer-content {
          animation: boomCustomerReveal 1s ease-out both;
        }

        .boom-customer-image {
          animation: boomCustomerImageZoom 1.8s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .boom-customer-content,
          .boom-customer-image {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

    </>
  );
}