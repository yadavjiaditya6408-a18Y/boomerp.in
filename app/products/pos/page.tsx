import ProductDetails from "../../../components/ProductDetails";

import {
  Receipt,
  CreditCard,
  Boxes,
  Users,
  RefreshCcw,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Billing & Invoicing",
    description:
      "Create customer bills and invoices quickly and efficiently.",
    icon: Receipt,
  },
  {
    title: "Payment Management",
    description:
      "Manage cash, card and digital payment transactions.",
    icon: CreditCard,
  },
  {
    title: "Inventory Tracking",
    description:
      "Monitor product availability and stock movements.",
    icon: Boxes,
  },
  {
    title: "Customer Management",
    description:
      "Maintain customer information and purchase history.",
    icon: Users,
  },
  {
    title: "Returns & Refunds",
    description:
      "Manage product returns, exchanges and customer refunds.",
    icon: RefreshCcw,
  },
  {
    title: "Sales Reports",
    description:
      "Monitor daily sales and understand retail business performance.",
    icon: BarChart3,
  },
];

const benefits = [
  "Simplify daily billing operations",
  "Reduce manual billing errors",
  "Improve customer checkout experience",
  "Monitor inventory and product availability",
  "Manage multiple payment methods",
  "Understand sales performance",
];

export default function POSPage() {
  return (
    <ProductDetails
      productName="Point of Sale (POS)"
      heading="Smarter Billing for Modern Retail Businesses."
      description="Simplify retail operations with an integrated point of sale solution designed for billing, payments, inventory and customer management."
      image="/images/hero.png"
      imageAlt="Business professionals reviewing warehouse operations"
      features={features}
      benefits={benefits}
    />
  );
}