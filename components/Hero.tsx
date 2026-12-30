import Image from "next/image";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-linear-to-br from-teal-50 via-white to-slate-100">

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">

        {/* Left Side Content */}

        <div>

          <p className="mb-5 font-semibold text-teal-700">
            Cloud ERP Solutions
          </p>

          <h1 className="text-4xl font-bold leading-tight text-slate-900 md:text-5xl lg:text-6xl">
            Manage Your Business
            <span className="text-teal-700">
              {" "}with Confidence.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            Connect your finance, inventory, procurement,
            sales and business operations through one
            integrated cloud ERP platform.
          </p>

          {/* Action Buttons */}

          <div className="mt-8 flex flex-wrap gap-4">

            <a
              href="#demo"
              className="rounded-xl bg-teal-800 px-7 py-4 font-semibold text-white transition hover:bg-teal-900"
            >
              Request Free Demo
            </a>

            <a
              href="#solutions"
              className="rounded-xl border border-teal-800 px-7 py-4 font-semibold text-teal-800 transition hover:bg-teal-50"
            >
              Explore Solutions →
            </a>

          </div>

          {/* ERP Features */}

          <div className="mt-8 flex flex-wrap gap-5 text-sm font-medium text-slate-600">

            <span>✓ Scalable</span>
            <span>✓ User-Friendly</span>
            <span>✓ Integrated</span>

          </div>

        </div>

        {/* Right Side Image */}

        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-teal-100 shadow-xl">

          <Image
            src="/images/hero.png"
            alt="Business operations team using a tablet in a warehouse"
            fill
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover"
          />

        </div>

      </div>

    </section>
  );
}