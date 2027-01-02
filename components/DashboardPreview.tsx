import type { ReactNode } from "react";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

const ageLabels = [
  "0–30 days",
  "31–60 days",
  "61–90 days",
  "91–120 days",
  "120+ days",
];

const overdueLabels = [
  "1–30 days",
  "31–60 days",
  "61–90 days",
  "91–120 days",
  "120+ days",
];

const colors = [
  "#17345A",
  "#2786BC",
  "#F4B83F",
  "#7D9EBB",
  "#D96D62",
];

type ChartProps = {
  title: string;
  children: ReactNode;
};

function Panel({ title, children }: ChartProps) {
  return (
    <div className="min-w-0 bg-white p-5 sm:p-6">
      <h3 className="mb-5 text-sm font-semibold text-[#17345A]">
        {title}
      </h3>
      {children}
    </div>
  );
}

function Bars({
  first,
  second,
  max,
  labels,
  unit,
}: {
  first: number[];
  second: number[];
  max: number;
  labels: [string, string];
  unit: string;
}) {
  return (
    <>
      <div className="relative h-40 border-b border-l border-slate-200">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex flex-col justify-between"
        >
          {[0, 1, 2, 3, 4].map((line) => (
            <div
              key={line}
              className="border-t border-slate-100"
            />
          ))}
        </div>

        <div className="relative flex h-full items-end justify-around gap-2 px-2">

          {months.map((month, i) => (
            <div
              key={month}
              className="flex h-full flex-1 items-end justify-center gap-1"
              role="img"
              aria-label={`${month}: ${labels[0]} ${first[i]} ${unit}, ${labels[1]} ${second[i]} ${unit}`}
              title={`${month}: ${first[i]} / ${second[i]} ${unit}`}
            >
              <div
                className="w-full max-w-4 rounded-t bg-[#17345A]"
                style={{
                  height: `${first[i] / max * 100}%`,
                }}
              />

              <div
                className="w-full max-w-4 rounded-t bg-[#F4B83F]"
                style={{
                  height: `${second[i] / max * 100}%`,
                }}
              />
            </div>
          ))}

        </div>
      </div>

      <div className="mt-2 grid grid-cols-6 text-center text-[11px] text-slate-500">
        {months.map((month) => (
          <span key={month}>{month}</span>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-600">
        {labels.map((label, i) => (
          <span
            key={label}
            className="inline-flex items-center gap-2"
          >
            <span
              className="size-2.5 rounded-sm"
              style={{
                background:
                  i === 0 ? "#17345A" : "#F4B83F",
              }}
            />
            {label}
          </span>
        ))}
      </div>
    </>
  );
}

function Aging({
  values,
  overdue = false,
}: {
  values: number[];
  overdue?: boolean;
}) {
  const total = values.reduce(
    (sum, value) => sum + value,
    0
  );

  const labels = overdue ? overdueLabels : ageLabels;

  const gradient = values
    .map((value, i) => {
      const start =
        (values
          .slice(0, i)
          .reduce((sum, n) => sum + n, 0) /
          total) *
        100;

      return `${colors[i]} ${start}% ${
        start + (value / total) * 100
      }%`;
    })
    .join(", ");

  return (
    <div className="flex flex-col items-center gap-5">

      <div
        className="relative grid size-36 place-items-center rounded-full sm:size-40"
        role="img"
        aria-label={`Total ₹${total} lakh. ${values
          .map(
            (value, i) =>
              `${labels[i]}: ₹${value} lakh`
          )
          .join(", ")}`}
        style={{
          background: total
            ? `conic-gradient(${gradient})`
            : "#E2E8F0",
        }}
      >
        <div className="grid size-[65%] place-content-center rounded-full bg-white text-center">

          <span className="text-xl font-bold text-[#17345A]">
            ₹{total}L
          </span>

          <span className="text-[10px] uppercase tracking-wide text-slate-500">
            Total
          </span>

        </div>
      </div>

      <ul className="grid w-full grid-cols-2 gap-x-3 gap-y-2 text-[11px] text-slate-600">

        {labels.map((label, i) => (
          <li
            key={label}
            className="flex items-center gap-1.5"
          >
            <span
              className="size-2 shrink-0 rounded-full"
              style={{ background: colors[i] }}
            />

            <span>{label}</span>

            <span className="ml-auto font-semibold tabular-nums">
              {total
                ? Math.round((values[i] / total) * 100)
                : 0}
              %
            </span>
          </li>
        ))}

      </ul>

    </div>
  );
}

export default function DashboardPreview() {
  return (
    <section
      aria-label="Boom ERP finance dashboard preview"
      className="bg-white px-4 py-12 sm:px-8 lg:py-16"
    >

      {/* SINGLE DASHBOARD FRAME */}

      <div className="mx-auto max-w-[1200px] overflow-hidden rounded-2xl border border-[#DAE5EF] bg-[#EAF1F7] p-2 shadow-[0_12px_40px_rgba(23,52,90,0.09)] sm:p-3">

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">

          {/* DASHBOARD HEADER */}

          <header className="flex flex-wrap items-center justify-between gap-3 bg-[#17345A] px-5 py-4 text-white sm:px-7">

            <div>
              <p className="text-lg font-bold">
                Boom{" "}
                <span className="text-[#FFD447]">
                  ERP
                </span>
              </p>

              <h2 className="text-sm font-medium text-blue-100">
                Finance Dashboard
              </h2>
            </div>

            <span className="rounded-md bg-white/10 px-3 py-2 text-xs">
              Illustrative data · INR lakh
            </span>

          </header>

          {/* SIX CHARTS INSIDE ONE BOX */}

          <div className="grid grid-cols-1 gap-px bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">

            <Panel title="Actual Revenue vs Budget (₹ lakh)">
              <Bars
                first={[42, 61, 53, 82, 69, 91]}
                second={[48, 55, 60, 65, 74, 85]}
                max={100}
                labels={["Actual", "Budget"]}
                unit="lakh"
              />
            </Panel>

            <Panel title="Gross & Net Profit Margin (%)">
              <Bars
                first={[31, 34, 29, 38, 35, 42]}
                second={[14, 18, 12, 21, 19, 24]}
                max={50}
                labels={[
                  "Gross margin",
                  "Net margin",
                ]}
                unit="percent"
              />
            </Panel>

            <Panel title="Receivables Age Analysis">
              <Aging values={[42, 23, 15, 12, 8]} />
            </Panel>

            <Panel title="Payables Age Analysis">
              <Aging values={[35, 19, 12, 9, 5]} />
            </Panel>

            <Panel title="Overdue Receivables">
              <Aging
                values={[16, 10, 6, 4, 2]}
                overdue
              />
            </Panel>

            <Panel title="Overdue Payables">
              <Aging
                values={[10, 7, 4, 3, 1]}
                overdue
              />
            </Panel>

          </div>

        </div>

      </div>

    </section>
  );
}