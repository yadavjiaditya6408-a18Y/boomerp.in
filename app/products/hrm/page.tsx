import ProductDetails from "../../../components/ProductDetails";

import {
  Users,
  Clock,
  CalendarDays,
  Wallet,
  UserPlus,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Employee Management",
    description:
      "Manage employee profiles, personal details and employment records.",
    icon: Users,
  },
  {
    title: "Attendance Management",
    description:
      "Track employee attendance, working hours and shift schedules.",
    icon: Clock,
  },
  {
    title: "Leave Management",
    description:
      "Manage leave requests, approvals and employee leave balances.",
    icon: CalendarDays,
  },
  {
    title: "Payroll Management",
    description:
      "Simplify salary processing, allowances and deductions.",
    icon: Wallet,
  },
  {
    title: "Recruitment Management",
    description:
      "Manage job openings, candidates and employee onboarding.",
    icon: UserPlus,
  },
  {
    title: "Performance Management",
    description:
      "Track employee performance, goals and development activities.",
    icon: BarChart3,
  },
];

const benefits = [
  "Centralize employee information",
  "Simplify attendance and leave management",
  "Reduce manual HR activities",
  "Improve payroll management",
  "Streamline employee recruitment",
  "Support employee performance and growth",
];

export default function HRMPage() {
  return (
    <ProductDetails
      productName="Human Resource Management"
      heading="Manage Your People with Smarter HR Solutions."
      description="Simplify employee management, attendance, payroll, recruitment and human resource operations through one integrated HR management platform."
      image="/images/hero.png"
      imageAlt="Business professionals reviewing warehouse operations"
      features={features}
      benefits={benefits}
    />
  );
}