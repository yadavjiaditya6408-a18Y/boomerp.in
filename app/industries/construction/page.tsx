import ProductDetails from "../../../components/ProductDetails";

import {
  HardHat,
  ClipboardList,
  Boxes,
  Users,
  Calculator,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Project Management",
    description:
      "Plan construction projects, manage schedules and monitor project progress.",
    icon: HardHat,
  },
  {
    title: "Contract Management",
    description:
      "Manage contractors, subcontractors and construction agreements.",
    icon: ClipboardList,
  },
  {
    title: "Material Management",
    description:
      "Track construction materials, inventory levels and material consumption.",
    icon: Boxes,
  },
  {
    title: "Workforce Management",
    description:
      "Manage workers, attendance, resource allocation and labour activities.",
    icon: Users,
  },
  {
    title: "Project Cost Management",
    description:
      "Monitor project budgets, construction expenses and operational costs.",
    icon: Calculator,
  },
  {
    title: "Construction Analytics",
    description:
      "Analyze project performance, resource utilization and construction reports.",
    icon: BarChart3,
  },
];

const benefits = [
  "Improve construction project planning",
  "Monitor project budgets and expenses",
  "Optimize construction material usage",
  "Improve workforce coordination",
  "Reduce project delays",
  "Improve operational efficiency",
];

export default function ConstructionIndustryPage() {
  return (
    <ProductDetails
      productName="Construction Industry"
      heading="Build Better with Integrated Construction ERP."
      description="Manage construction projects, materials, contractors, workforce and project finances through one integrated ERP solution designed for construction businesses."
      image="/images/hero.png"
      imageAlt="Business professionals reviewing warehouse operations"
      features={features}
      benefits={benefits}
    />
  );
}