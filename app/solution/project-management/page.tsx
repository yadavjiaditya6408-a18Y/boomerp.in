import ProductDetails from "../../../components/ProductDetails";

import {
  ClipboardList,
  CalendarDays,
  Users,
  Wallet,
  ListChecks,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Project Planning",
    description:
      "Create project plans, define objectives and organize project activities.",
    icon: ClipboardList,
  },
  {
    title: "Project Scheduling",
    description:
      "Manage project timelines, milestones and important deadlines.",
    icon: CalendarDays,
  },
  {
    title: "Resource Management",
    description:
      "Assign team members, equipment and resources to project activities.",
    icon: Users,
  },
  {
    title: "Budget Management",
    description:
      "Manage project budgets, expenses and estimated costs.",
    icon: Wallet,
  },
  {
    title: "Task & Progress Tracking",
    description:
      "Track assigned tasks, project status and completion progress.",
    icon: ListChecks,
  },
  {
    title: "Project Reporting",
    description:
      "Analyze project performance, costs and resource utilization.",
    icon: BarChart3,
  },
];

const benefits = [
  "Simplify project planning and execution",
  "Improve team collaboration",
  "Monitor project timelines and deadlines",
  "Improve project budget management",
  "Optimize resource utilization",
  "Improve visibility of project progress",
];

export default function ProjectManagementPage() {
  return (
    <ProductDetails
      productName="Project Management"
      heading="Plan, Manage and Deliver Projects with Confidence."
      description="Manage the complete project lifecycle through an integrated solution for project planning, scheduling, resource allocation, budget management and progress tracking."
      image="/images/hero.png"
      imageAlt="Business professionals reviewing warehouse operations"
      features={features}
      benefits={benefits}
    />
  );
}