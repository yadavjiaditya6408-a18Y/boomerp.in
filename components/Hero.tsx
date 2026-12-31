import Image from "next/image";

import {
  ArrowRight,
  CircleCheck,
  Layers3,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0F172A]">

      {/* Background Gradient */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-[#0B1224] via-[#14244A] to-[#25205A]"
      />

      {/* Blue Glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]"
      />

      {/* Violet Glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 -z-10 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]"
      />

      {/* Main Container */}

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">

        {/* Left Side Content */}

        <div>

          {/* Product Category */}

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-400/10 px-4 py-2 text-sm font-medium text-blue-200">

            <Layers3
              size={18}
              className="text-orange-400"
              aria-hidden="true"
            />

            Integrated Cloud ERP

          </div>

          {/* Main Heading */}

          <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">

            One Platform.

            <span className="mt-2 block bg-linear-to-r from-blue-400 via-blue-300 to-violet-300 bg-clip-text text-transparent">

              Every Operation.

            </span>

            <span className="mt-2 block text-white">

              Endless Possibilities
              <span className="text-orange-400">.</span>

            </span>

          </h1>

          {/* Description */}

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">

            Connect your finance, inventory, procurement,
            sales and workforce through one integrated
            cloud ERP platform designed to simplify
            business operations.

          </p>

          {/* Action Buttons */}

          <div className="mt-8 flex flex-wrap gap-4">

            <a
              href="#demo"
              className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[#2563EB] px-7 py-4 font-semibold text-white shadow-lg shadow-blue-500/25 transition duration-300 hover:bg-blue-700 motion-safe:hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
            >

              Request Free Demo

              <ArrowRight
                size={20}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />

            </a>

            <a
              href="#solutions"
              className="group inline-flex items-center justify-center gap-3 rounded-xl border border-slate-500 bg-white/5 px-7 py-4 font-semibold text-white transition duration-300 hover:border-blue-400 hover:bg-blue-500/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >

              Explore Solutions

              <ArrowRight
                size={20}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />

            </a>

          </div>

          {/* ERP Features */}

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4">

            <div className="flex items-center gap-2 text-sm font-medium text-slate-300">

              <CircleCheck
                size={20}
                className="text-emerald-400"
                aria-hidden="true"
              />

              Scalable

            </div>

            <div className="flex items-center gap-2 text-sm font-medium text-slate-300">

              <CircleCheck
                size={20}
                className="text-blue-400"
                aria-hidden="true"
              />

              User-Friendly

            </div>

            <div className="flex items-center gap-2 text-sm font-medium text-slate-300">

              <CircleCheck
                size={20}
                className="text-orange-400"
                aria-hidden="true"
              />

              Integrated

            </div>

          </div>

        </div>

        {/* Right Side Image */}

        <div className="relative">

          {/* Image Glow */}

          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-3xl bg-linear-to-r from-blue-600/25 to-violet-600/25 blur-2xl"
          />

          {/* Premium Gradient Frame */}

          <div className="relative rounded-3xl bg-linear-to-br from-blue-400/50 via-white/10 to-violet-400/50 p-px shadow-2xl">

            <div className="rounded-3xl bg-[#17233E] p-3">

              <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl">

                <Image
                  src="/images/hero.png"
                  alt="Business operations team using a tablet in a warehouse"
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                />

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Accent Line */}

      <div
        aria-hidden="true"
        className="h-1 bg-linear-to-r from-blue-600 via-violet-500 to-orange-400"
      />

    </section>
  );
}