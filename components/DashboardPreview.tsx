export default function DashboardPreview() {

  const stats = [
    {
      title: "Total Revenue",
      value: "₹3.41 Cr",
    },
    {
      title: "Total Orders",
      value: "1,248",
    },
    {
      title: "Inventory Items",
      value: "860",
    },
  ];

  const sales = [
    { month: "Jan", value: 42 },
    { month: "Feb", value: 55 },
    { month: "Mar", value: 48 },
    { month: "Apr", value: 66 },
    { month: "May", value: 58 },
    { month: "Jun", value: 72 },
  ];

  const inventory = [
    {
      name: "In Stock",
      value: 72,
      color: "bg-teal-600",
    },
    {
      name: "Low Stock",
      value: 20,
      color: "bg-amber-500",
    },
    {
      name: "Out of Stock",
      value: 8,
      color: "bg-red-500",
    },
  ];

  return (
    <section className="bg-white px-6 py-20">

      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}

        <div className="mb-12 text-center">

          <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Your Entire Business at a Glance
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Explore how an integrated ERP dashboard brings
            your business information together.
          </p>

        </div>

        {/* Dashboard Container */}

        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-xl md:p-8">

          {/* Dashboard Header */}

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-5">

            <h3 className="text-xl font-bold text-teal-800">
              ERP Studio Dashboard
            </h3>

            <span className="rounded-full bg-teal-100 px-4 py-2 text-sm font-medium text-teal-800">
              Demo Data
            </span>

          </div>

          {/* Statistics Cards */}

          <div className="grid gap-5 sm:grid-cols-3">

            {stats.map((stat) => (

              <div
                key={stat.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >

                <p className="text-sm text-slate-600">
                  {stat.title}
                </p>

                <h4 className="mt-3 text-3xl font-bold text-slate-900">
                  {stat.value}
                </h4>

              </div>

            ))}

          </div>

          {/* Charts Section */}

          <div className="mt-6 grid gap-6 lg:grid-cols-2">

            {/* Sales Chart */}

            <div className="rounded-2xl border border-slate-200 bg-white p-5">

              <h4 className="text-lg font-bold text-slate-800">
                Sales Overview
              </h4>

              <p className="mt-1 text-sm text-slate-500">
                Monthly revenue in ₹ lakh
              </p>

              <div className="mt-8 grid grid-cols-6 items-end gap-2">

                {sales.map((item) => (

                  <div
                    key={item.month}
                    className="flex flex-col items-center"
                  >

                    <span className="mb-2 text-xs font-medium text-slate-600">
                      {item.value}
                    </span>

                    <div
                      className="w-full max-w-10 rounded-t-lg bg-teal-600 transition-colors hover:bg-teal-800"
                      style={{
                        height: `${item.value * 2}px`,
                      }}
                    />

                    <span className="mt-3 text-xs text-slate-600">
                      {item.month}
                    </span>

                  </div>

                ))}

              </div>

            </div>

            {/* Inventory Chart */}

            <div className="rounded-2xl border border-slate-200 bg-white p-5">

              <h4 className="text-lg font-bold text-slate-800">
                Inventory Overview
              </h4>

              <div className="mt-8 space-y-6">

                {inventory.map((item) => (

                  <div key={item.name}>

                    <div className="mb-2 flex justify-between text-sm font-medium text-slate-700">

                      <span>{item.name}</span>

                      <span>{item.value}%</span>

                    </div>

                    <div className="h-3 overflow-hidden rounded-full bg-slate-200">

                      <div
                        className={`h-full rounded-full ${item.color}`}
                        style={{
                          width: `${item.value}%`,
                        }}
                      />

                    </div>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}