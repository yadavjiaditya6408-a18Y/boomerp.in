import ProductDetails from "../../../components/ProductDetails";

import {
  Store,
  ShoppingCart,
  Boxes,
  Users,
  Truck,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Retail & POS Management",
    description:
      "Manage retail billing, store transactions and checkout operations.",
    icon: Store,
  },
  {
    title: "Online Order Management",
    description:
      "Track online customer orders and manage e-commerce operations.",
    icon: ShoppingCart,
  },
  {
    title: "Inventory Management",
    description:
      "Monitor product availability and stock across stores and warehouses.",
    icon: Boxes,
  },
  {
    title: "Customer Management",
    description:
      "Maintain customer profiles, purchase history and loyalty information.",
    icon: Users,
  },
  {
    title: "Delivery Management",
    description:
      "Manage product dispatch, shipping and customer deliveries.",
    icon: Truck,
  },
  {
    title: "Retail Analytics",
    description:
      "Analyze sales performance, customer trends and product demand.",
    icon: BarChart3,
  },
];

const benefits = [
  "Simplify retail and online operations",
  "Improve customer shopping experience",
  "Monitor inventory across sales channels",
  "Improve order fulfillment",
  "Reduce manual business activities",
  "Support retail business growth",
];

export default function RetailEcommercePage() {
  return (
    <ProductDetails
      productName="Retail & E-Commerce"
      heading="Connect Your Stores and Online Business."
      description="Manage retail stores, online orders, inventory, customer relationships and deliveries through one integrated ERP platform designed for modern retail businesses."
      image="/images/hero.png"
      imageAlt="Business professionals reviewing warehouse operations"
      features={features}
      benefits={benefits}
    />
  );
}