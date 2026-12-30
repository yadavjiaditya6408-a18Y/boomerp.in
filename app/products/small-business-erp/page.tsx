import ProductDetails from "../../../components/ProductDetails";

import {
  Calculator,
  Receipt,
  Boxes,
  ShoppingBag,
  Users,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Accounting Management",
    description:
      "Manage expenses, income and financial records.",
    icon: Calculator,
  },
  {
    title: "Billing & Invoicing",
    description:
      "Create invoices and manage customer billing.",
    icon: Receipt,
  },
  {
    title: "Inventory Management",
    description:
      "Monitor stock levels and product availability.",
    icon: Boxes,
  },
  {
    title: "Purchase Management",
    description:
      "Manage suppliers and purchase orders.",
    icon: ShoppingBag,
  },
  {
    title: "Customer Management",
    description:
      "Maintain customer details and sales records.",
    icon: Users,
  },
  {
    title: "Business Reports",
    description:
      "Understand business performance through reports.",
    icon: BarChart3,
  },
];

const benefits = [
  "Simplify daily business operations",
  "Reduce repetitive manual work",
  "Improve stock management",
  "Access centralized business information",
  "Manage sales and purchasing together",
  "Support future business growth",
];

export default function SmallBusinessERPPage() {
  return (
    <ProductDetails
      productName="Small Business ERP"
      heading="Simple ERP for Growing Businesses."
      description="Manage accounting, billing, purchases, inventory and customer information through one integrated ERP solution designed for small businesses."
      image="/images/hero.png"
      imageAlt="Business professionals reviewing warehouse operations"
      features={features}
      benefits={benefits}
    />
  );
}