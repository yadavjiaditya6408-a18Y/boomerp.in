import Link from "next/link";
import Image from "next/image";

import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  Layers3,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      aria-label="Boom ERP Cloud Solutions"
      className="boom-hero relative isolate overflow-hidden bg-white"
    >
      {/* ================= BACKGROUND ================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -left-40 top-32 h-96 w-96 rounded-full bg-blue-100/70 blur-[110px]" />

        <div className="absolute -right-32 top-12 h-[450px] w-[450px] rounded-full bg-sky-100/70 blur-[120px]" />

        <div className="absolute bottom-0 left-1/2 h-52 w-80 rounded-full bg-orange-100/60 blur-[100px]" />
      </div>

      {/* ================= HERO CONTENT ================= */}

      <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:py-24 xl:px-16">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1fr] xl:gap-20">

          {/* ================= LEFT CONTENT ================= */}

          <div className="boom-hero-content relative z-10">

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-[#17345A]">
              <Cloud
                size={18}
                className="text-blue-600"
                aria-hidden="true"
              />

              Integrated Cloud ERP
            </div>

            {/* MAIN HEADING */}

            <h1 className="max-w-[650px] text-[40px] font-bold leading-[1.15] tracking-tight text-[#17345A] sm:text-5xl xl:text-[60px]">
              Transform Your Business With{" "}

              <span className="text-[#2563EB]">
                Connected Cloud ERP.
              </span>
            </h1>

            {/* DESCRIPTION */}

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Simplify business operations and connect
              finance, inventory, procurement, manufacturing,
              sales and workforce management through one
              powerful, integrated ERP platform.
            </p>

            {/* HERO BUTTONS */}

            <div className="mt-8 flex flex-wrap items-center gap-4">

              <Link
                href="/#demo"
                className="group inline-flex items-center justify-center gap-3 rounded-lg bg-[#FBBF24] px-7 py-4 text-sm font-bold text-[#17345A] shadow-lg shadow-amber-200/50 transition-all duration-300 hover:bg-amber-400 motion-safe:hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
              >
                Get Free Demo

                <ArrowRight
                  size={19}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/#solutions"
                className="group inline-flex items-center justify-center gap-3 rounded-lg border border-[#17345A]/20 bg-white px-7 py-4 text-sm font-semibold text-[#17345A] transition-all duration-300 hover:border-blue-500 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
              >
                Explore Solutions

                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* ERP BENEFITS */}

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3">

              {[
                "Scalable",
                "User-Friendly",
                "Customizable",
                "Integrated",
              ].map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2 text-sm font-medium text-slate-600"
                >
                  <CheckCircle2
                    size={18}
                    className="text-blue-600"
                    aria-hidden="true"
                  />

                  {feature}
                </div>
              ))}
            </div>
          </div>

          {/* ================= RIGHT IMAGE AREA ================= */}

          <div className="boom-hero-visual relative mx-auto w-full max-w-[650px] py-8 sm:px-5">

            {/* BACKGROUND SHAPE */}

            <div
              aria-hidden="true"
              className="absolute inset-x-6 bottom-2 top-5 -z-10 rounded-[60px] bg-linear-to-br from-blue-100/80 to-sky-50"
            />

            {/* MAIN IMAGE CONTAINER */}

            <div className="relative overflow-hidden rounded-[32px] border-[6px] border-white bg-slate-100 shadow-[0_25px_60px_rgba(23,52,90,0.15)] sm:rounded-[44px]">

              <Image
                src="/images/hero.png"
                alt="Business professionals managing warehouse and business operations"
                width={900}
                height={720}
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="boom-hero-image h-[350px] w-full object-cover sm:h-[440px] lg:h-[470px] xl:h-[500px]"
              />

              {/* IMAGE GRADIENT */}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-[#17345A]/25 via-transparent to-transparent"
              />
            </div>

            {/* ================= FLOATING CLOUD CARD ================= */}

            <div className="boom-float-one absolute -right-2 top-2 flex items-center gap-3 rounded-2xl border border-blue-100 bg-white/95 p-3 shadow-xl backdrop-blur-md sm:right-0 sm:p-4">

              <div className="flex size-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <Cloud size={24} aria-hidden="true" />
              </div>

              <div>
                <p className="text-sm font-bold text-[#17345A]">
                  Cloud ERP
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Connected Platform
                </p>
              </div>
            </div>

            {/* ================= FLOATING BUSINESS CARD ================= */}

            <div className="boom-float-two absolute -left-2 bottom-16 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white/95 p-3 shadow-xl backdrop-blur-md sm:left-0 sm:p-4">

              <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">

                <TrendingUp
                  size={24}
                  aria-hidden="true"
                />
              </div>

              <div>
                <p className="text-sm font-bold text-[#17345A]">
                  Business Insights
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Integrated Analytics
                </p>
              </div>
            </div>

            {/* ================= FLOATING SECURITY BADGE ================= */}

            <div className="boom-float-three absolute bottom-0 right-2 flex items-center gap-2 rounded-xl bg-[#17345A] px-5 py-4 text-white shadow-lg sm:right-10">

              <ShieldCheck
                size={22}
                aria-hidden="true"
                className="text-amber-300"
              />

              <span className="text-sm font-semibold">
                Access & Permissions
              </span>
            </div>

            {/* DECORATIVE ELEMENT */}

            <div
              aria-hidden="true"
              className="boom-decor absolute -right-4 bottom-24 -z-10 h-24 w-24 rotate-12 rounded-3xl bg-amber-300/80 sm:h-32 sm:w-32"
            />

          </div>
        </div>

        {/* ================= PLATFORM CAPABILITIES ================= */}

        <div className="mt-16 grid grid-cols-2 gap-3 border-t border-slate-200 pt-8 lg:grid-cols-4 lg:gap-5">

          {[
            {
              title: "Integrated Platform",
              description: "Connected departments",
              icon: Layers3,
            },
            {
              title: "Cloud Solutions",
              description: "Flexible business access",
              icon: Cloud,
            },
            {
              title: "Business Analytics",
              description: "Informed decision-making",
              icon: TrendingUp,
            },
            {
              title: "Access Management",
              description: "Role-based permissions",
              icon: ShieldCheck,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group flex flex-col items-start gap-3 rounded-xl p-3 transition-colors duration-300 hover:bg-blue-50 sm:flex-row sm:items-center sm:p-4"
              >
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-100">

                  <Icon
                    size={25}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h2 className="text-sm font-bold text-[#17345A] sm:text-base">
                    {item.title}
                  </h2>

                  <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ================= HERO ANIMATIONS ================= */}

      <style>{`
        @keyframes boomHeroReveal {
          from {
            opacity: 0;
            transform: translateY(28px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes boomHeroVisual {
          from {
            opacity: 0;
            transform: translateX(24px);
          }

          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes boomHeroFloat {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-10px);
          }
        }

        .boom-hero-content {
          animation: boomHeroReveal 0.8s ease-out both;
        }

        .boom-hero-visual {
          animation: boomHeroVisual 1s ease-out both;
        }

        .boom-float-one {
          animation: boomHeroFloat 5s ease-in-out infinite;
        }

        .boom-float-two {
          animation: boomHeroFloat 6s ease-in-out infinite;
          animation-delay: 0.6s;
        }

        .boom-float-three {
          animation: boomHeroFloat 5.5s ease-in-out infinite;
          animation-delay: 1s;
        }

        .boom-hero-image {
          transition: transform 0.7s ease;
        }

        .boom-hero-image:hover {
          transform: scale(1.035);
        }

        @media (prefers-reduced-motion: reduce) {
          .boom-hero-content,
          .boom-hero-visual,
          .boom-float-one,
          .boom-float-two,
          .boom-float-three {
            animation: none;
          }

          .boom-hero-image {
            transition: none;
          }

          .boom-hero-image:hover {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}