import {
  Target,
  Eye,
  CircleCheck,
} from "lucide-react";

const values = [
  "Simplified Business Operations",
  "Customer-Focused Approach",
  "Continuous Innovation",
  "Flexible and Scalable Solutions",
];

export default function AboutUs() {
  return (
    <section
      id="about"
      className="scroll-mt-28 bg-white px-6 py-24"
    >

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

        {/* Left Side */}

        <div>

          <p className="mb-4 text-lg font-semibold text-teal-700">
            About ERP Studio
          </p>

          <h2 className="text-4xl font-bold leading-tight text-slate-900 md:text-5xl">

            Building Smarter Businesses

            <span className="text-teal-700">
              {" "}Together.
            </span>

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">

            ERP Studio is built around the idea of simplifying
            business management through connected technology
            and integrated ERP solutions.

          </p>

          <p className="mt-4 text-lg leading-8 text-slate-600">

            Our goal is to bring finance, procurement, inventory,
            sales and other essential business operations together
            in one platform.

          </p>

          {/* Company Values */}

          <div className="mt-8 space-y-5">

            {values.map((value) => (

              <div
                key={value}
                className="flex items-center gap-3"
              >

                <CircleCheck
                  size={24}
                  className="shrink-0 text-teal-700"
                />

                <p className="text-lg font-medium text-slate-700">

                  {value}

                </p>

              </div>

            ))}

          </div>

        </div>

        {/* Right Side */}

        <div className="rounded-3xl bg-teal-800 p-8 text-white shadow-xl md:p-12">

          {/* Mission */}

          <div>

            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">

              <Target size={32} />

            </div>

            <h3 className="mb-4 text-3xl font-bold">
              Our Mission
            </h3>

            <p className="text-lg leading-8 text-teal-50">

              To simplify business operations through accessible,
              reliable and integrated technology that helps
              organizations work more efficiently.

            </p>

          </div>

          {/* Divider */}

          <div className="my-10 border-t border-white/30" />

          {/* Vision */}

          <div>

            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">

              <Eye size={32} />

            </div>

            <h3 className="mb-4 text-3xl font-bold">
              Our Vision
            </h3>

            <p className="text-lg leading-8 text-teal-50">

              To create a future where businesses of every size
              can grow, innovate and succeed through connected
              digital solutions.

            </p>

          </div>

        </div>

      </div>

    </section>
  );
}