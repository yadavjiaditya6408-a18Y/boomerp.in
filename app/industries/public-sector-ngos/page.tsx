import ProductDetails from "../../../components/ProductDetails";

import {
  Wallet,
  ShoppingCart,
  ClipboardList,
  Users,
  FileText,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Budget & Fund Management",
    description:
      "Manage organizational budgets, funding allocations and expenditure.",
    icon: Wallet,
  },
  {
    title: "Procurement Management",
    description:
      "Manage purchasing activities, suppliers and procurement approvals.",
    icon: ShoppingCart,
  },
  {
    title: "Project Management",
    description:
      "Plan public projects, community programs and organizational activities.",
    icon: ClipboardList,
  },
  {
    title: "Human Resource Management",
    description:
      "Manage employee records, attendance and workforce activities.",
    icon: Users,
  },
  {
    title: "Compliance & Documentation",
    description:
      "Maintain organizational documents, approval records and compliance information.",
    icon: FileText,
  },
  {
    title: "Reporting & Analytics",
    description:
      "Monitor program performance, financial activities and organizational reports.",
    icon: BarChart3,
  },
];

const benefits = [
  "Improve organizational transparency",
  "Monitor budgets and fund utilization",
  "Simplify procurement operations",
  "Improve project coordination",
  "Maintain centralized organizational records",
  "Support accountable resource management",
];

export default function PublicSectorNGOsPage() {
  return (
    <ProductDetails
      productName="Public Sector & NGOs"
      heading="Empowering Organizations to Create Greater Impact."
      description="Improve organizational efficiency through integrated ERP solutions for budget management, procurement, public projects, human resources and reporting."
      image="/images/hero.png"
      imageAlt="Business professionals reviewing warehouse operations"
      features={features}
      benefits={benefits}
    />
  );
}