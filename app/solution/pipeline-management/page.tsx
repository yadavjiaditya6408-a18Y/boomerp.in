import ProductDetails from "../../../components/ProductDetails";

import {
  UserPlus,
  Filter,
  Target,
  CalendarDays,
  Handshake,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Lead Management",
    description:
      "Capture, organize and manage potential customer leads.",
    icon: UserPlus,
  },
  {
    title: "Lead Qualification",
    description:
      "Evaluate customer requirements and identify suitable sales opportunities.",
    icon: Filter,
  },
  {
    title: "Opportunity Management",
    description:
      "Create and track sales opportunities across different pipeline stages.",
    icon: Target,
  },
  {
    title: "Follow-up Management",
    description:
      "Schedule customer meetings, follow-ups and sales activities.",
    icon: CalendarDays,
  },
  {
    title: "Deal Management",
    description:
      "Manage negotiations, deal progress and successful sales closures.",
    icon: Handshake,
  },
  {
    title: "Pipeline Analytics",
    description:
      "Monitor conversion rates, sales forecasts and pipeline performance.",
    icon: BarChart3,
  },
];

const benefits = [
  "Improve visibility of sales opportunities",
  "Simplify lead and opportunity management",
  "Improve customer follow-up activities",
  "Support better sales forecasting",
  "Improve sales team productivity",
  "Identify opportunities for revenue growth",
];

export default function PipelineManagementPage() {
  return (
    <ProductDetails
      productName="Pipeline Management"
      heading="Turn Sales Opportunities into Business Growth."
      description="Manage your complete sales pipeline through an integrated solution for lead management, opportunity tracking, customer follow-ups, deal management and sales analytics."
      image="/images/hero.png"
      imageAlt="Business professionals reviewing warehouse operations"
      features={features}
      benefits={benefits}
    />
  );
}