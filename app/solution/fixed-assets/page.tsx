import ProductDetails from "../../../components/ProductDetails";

import {
  ClipboardList,
  MapPin,
  Calculator,
  Wrench,
  ArrowLeftRight,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Asset Registration",
    description:
      "Create and maintain fixed asset records, categories and asset information.",
    icon: ClipboardList,
  },
  {
    title: "Asset Tracking",
    description:
      "Track asset locations, assigned departments and current asset status.",
    icon: MapPin,
  },
  {
    title: "Depreciation Management",
    description:
      "Calculate asset depreciation and monitor changes in asset book value.",
    icon: Calculator,
  },
  {
    title: "Asset Maintenance",
    description:
      "Manage asset maintenance schedules, repair activities and service records.",
    icon: Wrench,
  },
  {
    title: "Asset Transfer",
    description:
      "Manage asset transfers between departments, branches and business locations.",
    icon: ArrowLeftRight,
  },
  {
    title: "Asset Reporting",
    description:
      "Monitor asset information, maintenance costs and depreciation through reports.",
    icon: BarChart3,
  },
];

const benefits = [
  "Centralize fixed asset information",
  "Improve asset tracking and visibility",
  "Simplify depreciation management",
  "Reduce unnecessary maintenance costs",
  "Monitor asset lifecycle and utilization",
  "Support better asset management decisions",
];

export default function FixedAssetsPage() {
  return (
    <ProductDetails
      productName="Fixed Assets Management"
      heading="Manage Your Business Assets with Confidence."
      description="Manage the complete lifecycle of your business assets through an integrated solution for asset registration, tracking, depreciation, maintenance and reporting."
      image="/images/hero.png"
      imageAlt="Business professionals reviewing warehouse operations"
      features={features}
      benefits={benefits}
    />
  );
}