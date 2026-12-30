import ProductDetails from "../../../components/ProductDetails";

import {
  ClipboardList,
  Users,
  Flag,
  CalendarDays,
  ListChecks,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Task Creation",
    description:
      "Create and organize tasks with detailed work requirements.",
    icon: ClipboardList,
  },
  {
    title: "Task Assignment",
    description:
      "Assign tasks to employees, teams and responsible departments.",
    icon: Users,
  },
  {
    title: "Priority Management",
    description:
      "Set task priorities based on importance and urgency.",
    icon: Flag,
  },
  {
    title: "Deadline Management",
    description:
      "Manage task deadlines, schedules and completion dates.",
    icon: CalendarDays,
  },
  {
    title: "Task Progress Tracking",
    description:
      "Monitor pending, in-progress and completed tasks.",
    icon: ListChecks,
  },
  {
    title: "Task Reporting",
    description:
      "Analyze task completion, employee productivity and work performance.",
    icon: BarChart3,
  },
];

const benefits = [
  "Simplify daily task management",
  "Improve employee productivity",
  "Improve team collaboration",
  "Monitor task deadlines",
  "Reduce delays in work completion",
  "Improve visibility of work progress",
];

export default function TaskManagementPage() {
  return (
    <ProductDetails
      productName="Task Management"
      heading="Organize Tasks and Improve Team Productivity."
      description="Manage daily business activities through an integrated solution for task creation, assignment, priority management, deadline tracking and performance reporting."
      image="/images/hero.png"
      imageAlt="Business professionals reviewing warehouse operations"
      features={features}
      benefits={benefits}
    />
  );
}