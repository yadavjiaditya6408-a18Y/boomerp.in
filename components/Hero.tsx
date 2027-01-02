import Image from "next/image";
import Link from "next/link";

import {
 ArrowDownRight,
  CheckCircle2,
  Cloud,
  Layers3,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

const features = [
  "Scalable",
  "User-Friendly",
  "Comprehensive",
  "Customizable",
];

export default function Hero() {
  return (
    <section
      aria-label="Boom ERP Cloud Solutions"
      className="boom-hero relative isolate overflow-hidden text-[#17345A]"
      style={{
        background:
          "linear-gradient(118deg, #EAF3FC 0%, #FFFFFF 46%, #FFF8E7 100%)",
      }}
    >

      <div className="mx-auto max-w-[1440px] px-6 py-14 sm:px-10 lg:py-16 xl:px-12">

        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 xl:grid-cols-[150px_minmax(0,0.85fr)_minmax(0,1.15fr)] xl:gap-8">

          {/* ================= LEFT SIDE FEATURES ================= */}

          <ul className="order-3 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-2 xl:order-none xl:col-span-1 xl:grid-cols-1 xl:gap-3 xl:self-start xl:mt-4 xl:pr-4">

            {features.map((feature) => (

              <li
                key={feature}
                className="flex items-center gap-2 text-sm font-medium leading-5 text-[#39576E]"
              >

                <CheckCircle2
                  size={18}
                  strokeWidth={1.8}
                  className="shrink-0 text-[#245CA5]"
                  aria-hidden="true"
                />

                {feature}

              </li>

            ))}
<li className="mt-7 hidden xl:block">
  <Link
    href="/#solutions"
    aria-label="Explore ERP solutions"
    className="inline-flex text-[#8CA7B9] transition-colors duration-300 hover:text-[#17345A] focus-visible:outline-2 focus-visible:outline-[#17345A]"
  >
    <ArrowDownRight
      size={80}
      strokeWidth={1.5}
      aria-hidden="true"
    />
  </Link>
</li>
          </ul>

          {/* ================= CENTER CONTENT ================= */}

          <div className="boom-hero-content order-1 min-w-0 xl:order-none">

            <h1 className="max-w-[510px] text-[clamp(2.125rem,3.5vw,3.125rem)] font-medium leading-[1.22] tracking-tight text-[#17345A]">
              Transform Your Business With
              Connected Cloud ERP.
            </h1>

            <p className="mt-6 max-w-[480px] text-base leading-[1.85] text-[#486077] sm:text-lg">
              Simplify business operations and
              connect finance, inventory,
              procurement, manufacturing, sales
              and workforce management through
              one powerful, integrated ERP
              platform.
            </p>

            {/* ================= DEMO BUTTON ================= */}

            <Link
              href="/#demo"
              className="mt-8 inline-flex items-center justify-center rounded-lg bg-[#FFD447] px-7 py-4 text-base font-semibold text-[#17345A] transition-colors hover:bg-[#F5BE32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17345A]"
            >
              Get Free Demo
            </Link>

          </div>

          {/* ================= RIGHT SIDE PHOTO ================= */}

          <div className="boom-hero-visual order-2 min-w-0 xl:order-none">

            <div className="relative mx-auto w-full px-[9%] py-2">

              <div
                className="relative aspect-[5/6] overflow-hidden rounded-[2.5rem] bg-[#DDE8F3] shadow-[0_18px_42px_rgba(23,52,90,0.16)]"
                style={{
                  transform: "skewX(-10deg)",
                }}
              >

                <div
                  className="absolute inset-y-0 -inset-x-[13%]"
                  style={{
                    transform: "skewX(10deg)",
                  }}
                >

                  <Image
                    src="/images/hero.png"
                    alt="Business professionals managing warehouse and business operations"
                    fill
                    priority
                    sizes="(min-width: 1280px) 42vw, (min-width: 1024px) 55vw, 100vw"
                    className="boom-hero-image object-cover object-center"
                  />

                </div>

              </div>

            </div>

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
            transform: translateY(20px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: no-preference) {

          .boom-hero-content {
            animation: boomHeroReveal 0.65s ease-out both;
          }

          .boom-hero-visual {
            animation: boomHeroReveal 0.8s ease-out both;
          }

          .boom-hero-image {
            transition: transform 0.7s ease;
          }

          .boom-hero-image:hover {
            transform: scale(1.025);
          }

        }
      `}</style>

    </section>
  );
}