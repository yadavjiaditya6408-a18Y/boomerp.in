import Link from "next/link";
import Image from "next/image";

import {
  ArrowRight,
  CircleCheck,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import Navbar from "./Navbar";
import Footer from "./Footer";

type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

type ProductDetailsProps = {
  productName: string;
  heading: string;
  description: string;
  image: string;
  imageAlt: string;
  features: Feature[];
  benefits: string[];
};

export default function ProductDetails({
  productName,
  heading,
  description,
  image,
  imageAlt,
  features,
  benefits,
}: ProductDetailsProps) {
  return (
    <div className="min-h-screen bg-white text-slate-900">

      <Navbar />

      <main>

        {/* Product Hero */}

        <section className="bg-teal-50 px-6 py-20">

          <div className="mx-auto max-w-7xl">

            {/* Breadcrumb */}

            <nav aria-label="Breadcrumb" className="mb-10 flex flex-wrap gap-3 text-sm text-slate-600">

              <Link href="/">Home</Link>

              <span>/</span>

              <Link href="/#products">Products</Link>

              <span>/</span>

              <span className="font-semibold text-teal-700">
                {productName}
              </span>

            </nav>

            <div className="grid items-center gap-12 lg:grid-cols-2">

              <div>

                <p className="mb-5 font-semibold text-teal-700">
                  {productName}
                </p>

                <h1 className="text-4xl font-bold leading-tight md:text-6xl">

                  {heading}

                </h1>

                <p className="mt-6 text-lg leading-8 text-slate-600">

                  {description}

                </p>

                <div className="mt-8 flex flex-wrap gap-4">

                  <Link
                    href="/#demo"
                    className="rounded-lg bg-teal-800 px-6 py-4 font-semibold text-white hover:bg-teal-900"
                  >

                    Request Free Demo

                  </Link>

                  <a
                    href="#product-features"
                    className="flex items-center gap-2 rounded-lg border border-teal-700 px-6 py-4 font-semibold text-teal-800 hover:bg-teal-100"
                  >

                    Explore Features

                    <ArrowRight size={20} />

                  </a>

                </div>

              </div>

              <Image
                src={image}
                alt={imageAlt}
                width={800}
                height={600}
                className="h-auto w-full rounded-3xl shadow-xl"
              />

            </div>

          </div>

        </section>

        {/* Features Section */}

        <section
          id="product-features"
          className="scroll-mt-28 px-6 py-20"
        >

          <div className="mx-auto max-w-7xl">

            <h2 className="mb-5 text-center text-3xl font-bold md:text-5xl">

              {productName} Features

            </h2>

            <p className="mb-12 text-center text-lg text-slate-600">

              Explore capabilities designed for your business.

            </p>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

              {features.map((feature) => {

                const Icon = feature.icon;

                return (

                  <article
                    key={feature.title}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-8 transition hover:border-teal-500 hover:shadow-lg"
                  >

                    <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-xl bg-teal-100 text-teal-700">

                      <Icon size={32} />

                    </div>

                    <h3 className="mb-3 text-2xl font-bold">

                      {feature.title}

                    </h3>

                    <p className="leading-7 text-slate-600">

                      {feature.description}

                    </p>

                  </article>

                );
              })}

            </div>

          </div>

        </section>

        {/* Benefits Section */}

        <section className="bg-teal-50 px-6 py-20">

          <div className="mx-auto max-w-7xl">

            <h2 className="mb-12 text-center text-3xl font-bold md:text-5xl">

              Benefits for Your Business

            </h2>

            <div className="grid gap-6 md:grid-cols-2">

              {benefits.map((benefit) => (

                <div
                  key={benefit}
                  className="flex items-center gap-4 rounded-xl bg-white p-6 shadow-sm"
                >

                  <CircleCheck
                    size={28}
                    className="shrink-0 text-teal-700"
                  />

                  <p className="text-lg font-medium">

                    {benefit}

                  </p>

                </div>

              ))}

            </div>

          </div>

        </section>

        {/* Call to Action */}

        <section className="bg-teal-800 px-6 py-16 text-center text-white">

          <h2 className="mb-6 text-3xl font-bold">

            Ready to Explore {productName}?

          </h2>

          <Link
            href="/#demo"
            className="inline-block rounded-lg bg-white px-6 py-4 font-semibold text-teal-800 hover:bg-teal-100"
          >

            Request Free Demo

          </Link>

        </section>

      </main>

      <Footer />

    </div>
  );
}