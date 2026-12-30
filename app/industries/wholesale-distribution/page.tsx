import ProductDetails from "../../../components/ProductDetails";

import {
  ShoppingCart,
  Warehouse,
  Boxes,
  Users,
  Truck,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Bulk Order Management",
    description:
      "Manage wholesale orders, bulk purchases and customer requirements.",
    icon: ShoppingCart,
  },
  {
    title: "Warehouse Management",
    description:
      "Manage warehouse operations, product storage and stock movements.",
    icon: Warehouse,
  },
  {
    title: "Inventory Management",
    description:
      "Monitor inventory levels and product availability across locations.",
    icon: Boxes,
  },
  {
    title: "Distributor Management",
    description:
      "Maintain distributor profiles, business relationships and sales records.",
    icon: Users,
  },
  {
    title: "Distribution & Logistics",
    description:
      "Manage product dispatch, transportation and delivery operations.",
    icon: Truck,
  },
  {
    title: "Distribution Analytics",
    description:
      "Analyze distribution performance, sales activities and operational costs.",
    icon: BarChart3,
  },
];

const benefits = [
  "Simplify wholesale operations",
  "Improve distribution efficiency",
  "Maintain accurate inventory records",
  "Improve supplier and distributor relationships",
  "Reduce order processing delays",
  "Support business expansion",
];

export default function WholesaleDistributionPage() {
  return (
    <ProductDetails
      productName="Wholesale & Distribution"
      heading="Connect Your Distribution Network."
      description="Simplify wholesale and distribution operations with an integrated ERP solution for bulk orders, inventory, warehouse management, logistics and distributor relationships."
      image="/images/hero.png"
      imageAlt="Business professionals reviewing warehouse operations"
      features={features}
      benefits={benefits}
    />
  );
}   