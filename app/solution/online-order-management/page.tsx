import ProductDetails from "../../../components/ProductDetails";

import {
  ShoppingCart,
  MapPin,
  Users,
  CreditCard,
  Truck,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Order Creation",
    description:
      "Create and manage online customer orders through a centralized platform.",
    icon: ShoppingCart,
  },
  {
    title: "Order Tracking",
    description:
      "Track order status from order placement to final delivery.",
    icon: MapPin,
  },
  {
    title: "Customer Management",
    description:
      "Maintain customer details, order history and customer information.",
    icon: Users,
  },
  {
    title: "Payment Management",
    description:
      "Manage payment records, payment methods and transaction status.",
    icon: CreditCard,
  },
  {
    title: "Shipping & Delivery",
    description:
      "Manage order shipments, dispatch activities and delivery operations.",
    icon: Truck,
  },
  {
    title: "Order Analytics",
    description:
      "Monitor order performance, sales trends and delivery reports.",
    icon: BarChart3,
  },
];

const benefits = [
  "Simplify online order processing",
  "Improve order tracking and visibility",
  "Reduce manual order management errors",
  "Improve customer experience",
  "Streamline shipping and delivery operations",
  "Monitor orders and sales performance",
];

export default function OnlineOrderManagementPage() {
  return (
    <ProductDetails
      productName="Online Order Management"
      heading="Simplify Online Orders and Deliver Better Customer Experiences."
      description="Manage your complete online order lifecycle through an integrated solution for order creation, customer management, payment tracking, shipping and delivery."
      image="/images/hero.png"
      imageAlt="Business professionals reviewing warehouse operations"
      features={features}
      benefits={benefits}
    />
  );
}