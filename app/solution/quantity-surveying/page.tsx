import ProductDetails from "../../../components/ProductDetails";

import {
  Ruler,
  ClipboardList,
  Calculator,
  Wallet,
  Receipt,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Quantity Estimation",
    description:
      "Estimate material quantities and construction resource requirements.",
    icon: Ruler,
  },
  {
    title: "Bill of Quantities (BOQ)",
    description:
      "Create and manage detailed bills of quantities for construction projects.",
    icon: ClipboardList,
  },
  {
    title: "Cost Estimation",
    description:
      "Estimate material, labour and equipment costs for project activities.",
    icon: Calculator,
  },
  {
    title: "Budget & Cost Control",
    description:
      "Monitor project budgets, actual expenses and cost variations.",
    icon: Wallet,
  },
  {
    title: "Measurement & Billing",
    description:
      "Maintain measurement records and manage construction billing activities.",
    icon: Receipt,
  },
  {
    title: "Quantity Surveying Reports",
    description:
      "Analyze material quantities, estimated costs and project expenses.",
    icon: BarChart3,
  },
];

const benefits = [
  "Improve accuracy of quantity estimation",
  "Simplify bill of quantities preparation",
  "Improve construction cost management",
  "Reduce material wastage",
  "Monitor project budgets and expenses",
  "Support better construction project planning",
];

export default function QuantitySurveyingPage() {
  return (
    <ProductDetails
      productName="Quantity Surveying"
      heading="Improve Construction Cost Planning and Quantity Management."
      description="Manage construction quantities, project estimates, bills of quantities, measurement records and project costs through an integrated ERP solution."
      image="/images/hero.png"
      imageAlt="Business professionals reviewing warehouse operations"
      features={features}
      benefits={benefits}
    />
  );
}