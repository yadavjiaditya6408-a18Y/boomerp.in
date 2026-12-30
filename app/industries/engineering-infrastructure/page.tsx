import ProductDetails from "../../../components/ProductDetails";

import {
  ClipboardList,
  Settings,
  ShoppingCart,
  Users,
  Calculator,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Engineering Project Management",
    description:
      "Manage engineering projects, schedules, milestones and project activities.",
    icon: ClipboardList,
  },
  {
    title: "Equipment Management",
    description:
      "Monitor machinery, equipment utilization and maintenance activities.",
    icon: Settings,
  },
  {
    title: "Procurement Management",
    description:
      "Manage suppliers, engineering materials and purchasing operations.",
    icon: ShoppingCart,
  },
  {
    title: "Resource Management",
    description:
      "Coordinate engineering teams, workforce and project resources.",
    icon: Users,
  },
  {
    title: "Project Cost Management",
    description:
      "Track project budgets, engineering expenses and infrastructure costs.",
    icon: Calculator,
  },
  {
    title: "Project Analytics",
    description:
      "Monitor project progress, resource performance and operational reports.",
    icon: BarChart3,
  },
];

const benefits = [
  "Improve engineering project planning",
  "Optimize equipment and resource utilization",
  "Monitor project budgets and expenses",
  "Improve team coordination",
  "Reduce operational delays",
  "Support infrastructure project efficiency",
];

export default function EngineeringInfrastructurePage() {
  return (
    <ProductDetails
      productName="Engineering & Infrastructure"
      heading="Build the Future with Connected ERP Solutions."
      description="Manage engineering projects, equipment, procurement, resources and project costs through one integrated ERP platform designed for engineering and infrastructure businesses."
      image="/images/hero.png"
      imageAlt="Business professionals reviewing warehouse operations"
      features={features}
      benefits={benefits}
    />
  );
}