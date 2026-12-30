import ProductDetails from "../../../components/ProductDetails";

import {
  Factory,
  Boxes,
  ShoppingCart,
  Calculator,
  ShieldCheck,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Production Management",
    description:
      "Manage manufacturing schedules, production processes and work orders.",
    icon: Factory,
  },
  {
    title: "Inventory Management",
    description:
      "Track raw materials, finished products and inventory movements.",
    icon: Boxes,
  },
  {
    title: "Procurement Management",
    description:
      "Manage suppliers, purchasing activities and material requirements.",
    icon: ShoppingCart,
  },
  {
    title: "Financial Management",
    description:
      "Monitor production expenses, manufacturing costs and financial records.",
    icon: Calculator,
  },
  {
    title: "Quality Management",
    description:
      "Manage product inspections and manufacturing quality processes.",
    icon: ShieldCheck,
  },
  {
    title: "Business Analytics",
    description:
      "Monitor production performance, operational efficiency and business reports.",
    icon: BarChart3,
  },
];

const benefits = [
  "Connect manufacturing and business operations",
  "Improve production efficiency",
  "Optimize raw material consumption",
  "Monitor manufacturing expenses",
  "Improve product quality",
  "Support sustainable business growth",
];

export default function ManufacturingIndustryPage() {
  return (
    <ProductDetails
      productName="Manufacturing Industry"
      heading="Integrated ERP Solutions for Modern Manufacturing."
      description="Connect production, inventory, procurement, finance and quality management through one integrated ERP platform designed for manufacturing businesses."
      image="/images/hero.png"
      imageAlt="Business professionals reviewing warehouse operations"
      features={features}
      benefits={benefits}
    />
  );
}