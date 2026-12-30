import ProductDetails from "../../../components/ProductDetails";

import {
  Factory,
  ClipboardList,
  Boxes,
  Settings,
  ShieldCheck,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Production Planning",
    description:
      "Plan production schedules, manufacturing activities and resource requirements.",
    icon: Factory,
  },
  {
    title: "Bill of Materials",
    description:
      "Manage raw materials, components and quantities required for production.",
    icon: ClipboardList,
  },
  {
    title: "Material Management",
    description:
      "Track raw material availability, consumption and inventory requirements.",
    icon: Boxes,
  },
  {
    title: "Work Order Management",
    description:
      "Create and monitor manufacturing work orders and production progress.",
    icon: Settings,
  },
  {
    title: "Quality Control",
    description:
      "Manage product inspections and monitor manufacturing quality standards.",
    icon: ShieldCheck,
  },
  {
    title: "Production Reports",
    description:
      "Analyze production costs, manufacturing efficiency and business performance.",
    icon: BarChart3,
  },
];

const benefits = [
  "Improve manufacturing productivity",
  "Optimize raw material utilization",
  "Reduce production delays",
  "Improve product quality",
  "Monitor manufacturing costs",
  "Simplify production planning",
];

export default function ManufacturingPage() {
  return (
    <ProductDetails
      productName="Manufacturing Management"
      heading="Build Smarter. Manufacture Better."
      description="Streamline your manufacturing operations with an integrated ERP solution designed for production planning, material management, work orders, quality control and production reporting."
      image="/images/hero.png"
      imageAlt="Business professionals reviewing warehouse operations"
      features={features}
      benefits={benefits}
    />
  );
}