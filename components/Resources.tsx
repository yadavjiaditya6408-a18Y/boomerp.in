import {
  BookOpen,
  ClipboardList,
  Boxes,
  ChevronDown,
} from "lucide-react";

const articles = [
  {
    category: "ERP Guide",
    title: "What is ERP and Why Does Your Business Need It?",
    description:
      "Understand how ERP connects different departments and simplifies business operations.",
    content:
      "Enterprise Resource Planning (ERP) is a software system that brings finance, sales, procurement, inventory and human resources together in one platform. It helps businesses manage information, reduce manual work and improve coordination between departments.",
    icon: BookOpen,
  },
  {
    category: "Procurement",
    title: "Understanding the Procurement Process",
    description:
      "Learn how businesses manage suppliers, purchasing and procurement activities.",
    content:
      "The procurement process typically starts with a purchase requisition, followed by a request for quotation, supplier evaluation, purchase order, goods receipt and supplier invoice verification. An ERP system can help manage and track these activities.",
    icon: ClipboardList,
  },
  {
    category: "Inventory",
    title: "Benefits of Inventory Management",
    description:
      "Discover how inventory management helps businesses track and control stock.",
    content:
      "Inventory management helps businesses monitor available stock, track incoming and outgoing products, identify low-stock items and plan future purchases. It can help reduce unnecessary stock and improve order fulfillment.",
    icon: Boxes,
  },
];

export default function Resources() {
  return (
    <section
      id="resources"
      className="scroll-mt-28 bg-teal-50 px-6 py-20"
    >

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <div className="mb-14 text-center">

          <h2 className="text-3xl font-bold text-slate-900 md:text-5xl">

            Resources & Insights

          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">

            Explore helpful articles, business guides and insights
            to understand ERP and improve your business knowledge.

          </p>

        </div>

        {/* Article Cards */}

        <div className="space-y-6">

          {articles.map((article) => {

            const Icon = article.icon;

            return (

              <article
                key={article.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-teal-500 hover:shadow-md md:p-8"
              >

                <div className="flex flex-col items-start gap-6 sm:flex-row">

                  {/* Article Icon */}

                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-teal-100 text-teal-700">

                    <Icon size={36} />

                  </div>

                  {/* Article Information */}

                  <div className="flex-1">

                    <p className="mb-3 font-semibold text-teal-700">

                      {article.category}

                    </p>

                    <h3 className="mb-3 text-2xl font-bold text-slate-900">

                      {article.title}

                    </h3>

                    <p className="mb-5 text-lg leading-7 text-slate-600">

                      {article.description}

                    </p>

                    {/* Read Article Functionality */}

                    <details className="group">

                      <summary className="flex w-fit cursor-pointer list-none items-center gap-2 font-semibold text-teal-800 hover:text-teal-600">

                        Read Article

                        <ChevronDown
                          size={20}
                          className="transition group-open:rotate-180"
                        />

                      </summary>

                      <p className="mt-5 rounded-xl bg-slate-50 p-5 text-lg leading-8 text-slate-700">

                        {article.content}

                      </p>

                    </details>

                  </div>

                </div>

              </article>

            );
          })}

        </div>

      </div>

    </section>
  );
}