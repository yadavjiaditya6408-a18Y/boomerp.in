import ProductDetails from "../../../components/ProductDetails";

import {
  ClipboardList,
  Wrench,
  Users,
  Package,
  CalendarDays,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Job Card Management",
    description:
      "Create and manage job cards for workshop services and repair activities.",
    icon: ClipboardList,
  },
  {
    title: "Service & Repair Management",
    description:
      "Manage equipment servicing, repair requests and maintenance activities.",
    icon: Wrench,
  },
  {
    title: "Technician Management",
    description:
      "Assign technicians, manage workloads and track service activities.",
    icon: Users,
  },
  {
    title: "Spare Parts Management",
    description:
      "Track spare parts availability, usage and inventory requirements.",
    icon: Package,
  },
  {
    title: "Service Scheduling",
    description:
      "Schedule maintenance tasks, service appointments and workshop activities.",
    icon: CalendarDays,
  },
  {
    title: "Workshop Analytics",
    description:
      "Monitor repair costs, technician performance and workshop efficiency.",
    icon: BarChart3,
  },
];

const benefits = [
  "Simplify workshop operations",
  "Improve technician productivity",
  "Reduce equipment downtime",
  "Improve spare parts management",
  "Monitor service and repair costs",
  "Improve customer service experience",
];

export default function WorkshopManagementPage() {
  return (
    <ProductDetails
      productName="Workshop Management"
      heading="Manage Workshop Operations with Greater Efficiency."
      description="Streamline workshop operations through an integrated solution for job cards, equipment servicing, technician management, spare parts and maintenance scheduling."
      image="/images/hero.png"
      imageAlt="Business professionals reviewing warehouse operations"
      features={features}
      benefits={benefits}
    />
  );
}