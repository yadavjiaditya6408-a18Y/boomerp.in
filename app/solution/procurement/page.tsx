import ProductDetails from "../../../components/ProductDetails";

import {
  ClipboardList,
  FileText,
  Users,
  ShoppingCart,
  PackageCheck,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Purchase Requisition",
    description:
      "Create and manage internal purchase requests and approvals.",
    icon: ClipboardList,
  },
  {
    title: "Request for Quotation",
    description:
      "Request quotations from suppliers and compare pricing and terms.",
    icon: FileText,
  },
  {
    title: "Supplier Management",
    description:
      "Maintain supplier information, performance and business relationships.",
    icon: Users,
  },
  {
    title: "Purchase Order Management",
    description:
      "Create, track and manage purchase orders efficiently.",
    icon: ShoppingCart,
  },
  {
    title: "Goods Receiving",
    description:
      "Manage incoming goods, delivery verification and purchase receipts.",
    icon: PackageCheck,
  },
  {
    title: "Procurement Analytics",
    description:
      "Monitor purchasing costs, supplier performance and procurement activities.",
    icon: BarChart3,
  },
];

const benefits = [
  "Simplify the purchasing process",
  "Improve supplier management",
  "Reduce manual procurement errors",
  "Improve visibility of purchasing costs",
  "Streamline purchase approvals",
  "Improve procurement efficiency",
];

export default function ProcurementPage() {
  return (
    <ProductDetails
      productName="Procurement Management"
      heading="Simplify Purchasing and Strengthen Supplier Relationships."
      description="Manage your entire procurement process through an integrated solution for purchase requisitions, supplier management, quotations, purchase orders and goods receiving."
      image="/images/hero.png"
      imageAlt="Business professionals reviewing warehouse operations"
      features={features}
      benefits={benefits}
    />
  );
}