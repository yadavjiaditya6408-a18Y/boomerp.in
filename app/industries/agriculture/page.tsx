import ProductDetails from "../../../components/ProductDetails";

import {
  Sprout,
  Tractor,
  Boxes,
  ShoppingCart,
  Truck,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Crop Management",
    description:
      "Manage crop planning, cultivation activities and harvesting schedules.",
    icon: Sprout,
  },
  {
    title: "Farm Management",
    description:
      "Monitor farm operations, equipment and agricultural resources.",
    icon: Tractor,
  },
  {
    title: "Inventory Management",
    description:
      "Track seeds, fertilizers, agricultural materials and harvested products.",
    icon: Boxes,
  },
  {
    title: "Procurement Management",
    description:
      "Manage agricultural suppliers, purchases and material requirements.",
    icon: ShoppingCart,
  },
  {
    title: "Supply Chain Management",
    description:
      "Manage agricultural product storage, transportation and distribution.",
    icon: Truck,
  },
  {
    title: "Agricultural Analytics",
    description:
      "Monitor crop yields, operational expenses and agricultural business performance.",
    icon: BarChart3,
  },
];

const benefits = [
  "Improve agricultural planning",
  "Optimize farm resource utilization",
  "Maintain accurate inventory records",
  "Simplify agricultural procurement",
  "Improve supply chain visibility",
  "Monitor agricultural business performance",
];

export default function AgricultureIndustryPage() {
  return (
    <ProductDetails
      productName="Agriculture Industry"
      heading="Grow Smarter with Integrated Agriculture ERP."
      description="Connect farming operations, crop management, inventory, procurement and agricultural distribution through one integrated ERP platform."
      image="/images/hero.png"
      imageAlt="Business professionals reviewing warehouse operations"
      features={features}
      benefits={benefits}
    />
  );
}