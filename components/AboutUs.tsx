import Link from "next/link";

import {
  Target,
  Eye,
  Layers3,
  Users,
  Lightbulb,
  TrendingUp,
  ArrowRight,
  Building2,
} from "lucide-react";

const values = [
  {
    title: "Simplified Business Operations",
    icon: Layers3,
    style: "bg-blue-100 text-blue-700",
  },
  {
    title: "Customer-Focused Approach",
    icon: Users,
    style: "bg-orange-100 text-orange-700",
  },
  {
    title: "Continuous Innovation",
    icon: Lightbulb,
    style: "bg-violet-100 text-violet-700",
  },
  {
    title: "Flexible and Scalable Solutions",
    icon: TrendingUp,
    style: "bg-emerald-100 text-emerald-700",
  },
];

export default function AboutUs() {

  return (
    <section
      id="about"
      className="relative isolate scroll-mt-28 overflow-hidden bg-white px-6 py-20 lg:py-28"
    >

      {/* Background Glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 -z-10 h-96 w-96 rounded-full bg-blue-100/70 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-violet-100/60 blur-[120px]"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">

        {/* Left Side - Company Introduction */}

        <div>

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">

            <Building2 size={18} aria-hidden="true" />

            About Boom ERP

          </div>

          {/* Main Heading */}

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">

            Building Smarter Businesses.

            <span className="mt-2 block bg-linear-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">

              Growing Together.

            </span>

          </h2>

          {/* Company Information */}

          <p className="mt-6 text-lg leading-8 text-slate-600">

            Boom ERP is built around the idea of simplifying
            business management through connected technology
            and integrated ERP solutions.

          </p>

          <p className="mt-4 text-lg leading-8 text-slate-600">

            Our goal is to bring finance, procurement, inventory,
            sales and other essential business operations together
            in one connected platform.

          </p>

          {/* Company Values */}

          <div className="mt-8 grid gap-4 sm:grid-cols-2">

            {values.map((value) => {

              const Icon = value.icon;

              return (

                <div
                  key={value.title}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 transition-colors hover:border-blue-200 hover:bg-blue-50/50"
                >

                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${value.style}`}
                  >

                    <Icon
                      size={22}
                      aria-hidden="true"
                    />

                  </div>

                  <p className="text-sm font-semibold leading-6 text-slate-700">

                    {value.title}

                  </p>

                </div>

              );

            })}

          </div>

          {/* Action Button */}

          <Link
            href="/#demo"
            className="group mt-9 inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >

            Discover Our Solutions

            <ArrowRight
              size={20}
              aria-hidden="true"
              className="transition-transform motion-safe:group-hover:translate-x-1"
            />

          </Link>

        </div>

        {/* Right Side - Mission & Vision */}

        <div className="space-y-6">

          {/* Mission Card */}

          <article className="group relative isolate overflow-hidden rounded-3xl border border-blue-900 bg-linear-to-br from-slate-950 via-blue-950 to-blue-800 p-8 text-white shadow-xl shadow-blue-950/10 md:p-10">

            {/* Glow */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full bg-blue-400/25 blur-3xl"
            />

            {/* Background Icon */}

            <Target
              size={180}
              strokeWidth={0.7}
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -right-8 -z-10 text-white/5"
            />

            {/* Mission Icon */}

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-blue-200 backdrop-blur-sm transition-transform duration-300 motion-safe:group-hover:scale-110">

              <Target size={34} aria-hidden="true" />

            </div>

            {/* Mission Content */}

            <h3 className="mt-6 text-3xl font-bold tracking-tight">

              Our Mission

            </h3>

            <div
              aria-hidden="true"
              className="mb-5 mt-4 h-1 w-14 rounded-full bg-blue-400"
            />

            <p className="text-lg leading-8 text-slate-200">

              To simplify business operations through accessible,
              reliable and integrated technology that helps
              organizations work more efficiently.

            </p>

          </article>

          {/* Vision Card */}

          <article className="group relative isolate overflow-hidden rounded-3xl border border-violet-200 bg-linear-to-br from-violet-50 to-blue-50 p-8 shadow-sm md:p-10">

            {/* Background Icon */}

            <Eye
              size={180}
              strokeWidth={0.7}
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -right-8 -z-10 text-violet-600/5"
            />

            {/* Vision Icon */}

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 transition-transform duration-300 motion-safe:group-hover:scale-110">

              <Eye size={34} aria-hidden="true" />

            </div>

            {/* Vision Content */}

            <h3 className="mt-6 text-3xl font-bold tracking-tight text-slate-900">

              Our Vision

            </h3>

            <div
              aria-hidden="true"
              className="mb-5 mt-4 h-1 w-14 rounded-full bg-violet-500"
            />

            <p className="text-lg leading-8 text-slate-600">

              To create a future where businesses of every size
              can grow, innovate and succeed through connected
              digital solutions.

            </p>

          </article>

        </div>

      </div>

    </section>
  );
}