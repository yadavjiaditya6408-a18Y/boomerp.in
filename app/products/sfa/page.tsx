import ProductDetails from "../../../components/ProductDetails";

import {
  UserPlus,
  Users,
  ShoppingCart,
  TrendingUp,
  MapPin,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Lead Management",
    description:
      "Capture potential customers and manage sales opportunities.",
    icon: UserPlus,
  },
  {
    title: "Customer Management",
    description:
      "Maintain customer profiles, communication and purchase history.",
    icon: Users,
  },
  {
    title: "Sales Order Management",
    description:
      "Create and manage customer orders and sales transactions.",
    icon: ShoppingCart,
  },
  {
    title: "Sales Team Management",
    description:
      "Monitor sales targets, team activities and individual performance.",
    icon: TrendingUp,
  },
  {
    title: "Visit Planning",
    description:
      "Plan customer visits, sales routes and field sales activities.",
    icon: MapPin,
  },
  {
    title: "Sales Analytics",
    description:
      "Analyze sales performance, revenue and business opportunities.",
    icon: BarChart3,
  },
];

const benefits = [
  "Improve sales team productivity",
  "Simplify customer relationship management",
  "Reduce repetitive manual sales activities",
  "Improve sales order management",
  "Monitor sales targets and performance",
  "Support business revenue growth",
];

export default function SFAPage() {
  return (
    <ProductDetails
      productName="Sales Force Automation"
      heading="Empower Your Sales Team to Achieve More."
      description="Streamline your sales operations with an integrated sales force automation solution designed for customer management, lead tracking, sales orders and field sales activities."
      image="/images/hero.png"
      imageAlt="Business professionals reviewing warehouse operations"
      features={features}
      benefits={benefits}
    />
  );
}