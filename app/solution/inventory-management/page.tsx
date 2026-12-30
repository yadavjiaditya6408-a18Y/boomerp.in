import ProductDetails from "../../../components/ProductDetails";

import {
  Boxes,
  Package,
  ArrowLeftRight,
  ScanBarcode,
  Bell,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Stock Management",
    description:
      "Monitor available stock, inventory levels and product quantities.",
    icon: Boxes,
  },
  {
    title: "Item Management",
    description:
      "Maintain product details, item categories and inventory records.",
    icon: Package,
  },
  {
    title: "Stock Transfer",
    description:
      "Manage inventory transfers between warehouses and business locations.",
    icon: ArrowLeftRight,
  },
  {
    title: "Barcode Management",
    description:
      "Simplify product identification and inventory tracking using barcodes.",
    icon: ScanBarcode,
  },
  {
    title: "Stock Alerts",
    description:
      "Monitor low-stock items and identify inventory replenishment requirements.",
    icon: Bell,
  },
  {
    title: "Inventory Reports",
    description:
      "Analyze stock movements, inventory valuation and product availability.",
    icon: BarChart3,
  },
];

const benefits = [
  "Improve inventory accuracy",
  "Reduce excess stock and stock shortages",
  "Improve product availability",
  "Simplify stock tracking",
  "Reduce manual inventory errors",
  "Support better inventory planning",
];

export default function InventoryManagementPage() {
  return (
    <ProductDetails
      productName="Inventory Management"
      heading="Take Control of Your Inventory."
      description="Manage your stock efficiently with an integrated inventory management solution designed for product tracking, stock transfers, inventory control and business reporting."
      image="/images/hero.png"
      imageAlt="Business professionals reviewing warehouse inventory"
      features={features}
      benefits={benefits}
    />
  );
}