import ProductDetails from "../../../components/ProductDetails";

import {
  Users,
  FileText,
  ShoppingCart,
  Truck,
  Receipt,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Customer Management",
    description:
      "Maintain customer profiles, contact information and purchase history.",
    icon: Users,
  },
  {
    title: "Sales Quotation",
    description:
      "Create and manage customer quotations, product pricing and discounts.",
    icon: FileText,
  },
  {
    title: "Sales Order Management",
    description:
      "Create, track and manage customer sales orders efficiently.",
    icon: ShoppingCart,
  },
  {
    title: "Delivery Management",
    description:
      "Monitor product deliveries, dispatch activities and order fulfillment.",
    icon: Truck,
  },
  {
    title: "Invoicing & Payments",
    description:
      "Generate sales invoices and track customer payments and outstanding balances.",
    icon: Receipt,
  },
  {
    title: "Sales Analytics",
    description:
      "Analyze sales revenue, customer trends and business performance.",
    icon: BarChart3,
  },
];

const benefits = [
  "Simplify the complete sales process",
  "Improve customer relationships",
  "Reduce manual sales errors",
  "Improve order and delivery management",
  "Monitor sales revenue and payments",
  "Support business sales growth",
];

export default function SalesManagementPage() {
  return (
    <ProductDetails
      productName="Sales Management"
      heading="Simplify Your Sales and Grow Your Business."
      description="Manage your complete sales process through an integrated ERP solution designed for customer management, quotations, sales orders, deliveries, invoicing and sales reporting."
      image="/images/hero.png"
      imageAlt="Business professionals reviewing warehouse operations"
      features={features}
      benefits={benefits}
    />
  );
}