import ProductDetails from "../../../components/ProductDetails";

import {
  Boxes,
  PackageCheck,
  Warehouse,
  ScanBarcode,
  Truck,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Inventory Management",
    description:
      "Monitor stock levels, product availability and inventory movements.",
    icon: Boxes,
  },
  {
    title: "Stock Receiving",
    description:
      "Manage incoming goods, product receipts and stock verification.",
    icon: PackageCheck,
  },
  {
    title: "Storage Management",
    description:
      "Organize warehouse locations, storage areas and product placement.",
    icon: Warehouse,
  },
  {
    title: "Barcode Scanning",
    description:
      "Simplify product identification and inventory tracking using barcodes.",
    icon: ScanBarcode,
  },
  {
    title: "Order Fulfillment",
    description:
      "Manage order picking, packing and product dispatch operations.",
    icon: Truck,
  },
  {
    title: "Warehouse Reports",
    description:
      "Monitor inventory performance and warehouse activities through reports.",
    icon: BarChart3,
  },
];

const benefits = [
  "Improve inventory accuracy",
  "Optimize warehouse storage space",
  "Reduce manual inventory errors",
  "Simplify receiving and dispatch operations",
  "Improve order fulfillment efficiency",
  "Monitor warehouse activities",
];

export default function WarehouseManagementPage() {
  return (
    <ProductDetails
      productName="Warehouse Management System"
      heading="Manage Your Warehouse with Greater Efficiency."
      description="Simplify warehouse operations with an integrated solution for inventory tracking, stock receiving, storage, order fulfillment and product dispatch."
      image="/images/hero.png"
      imageAlt="Business professionals managing warehouse inventory"
      features={features}
      benefits={benefits}
    />
  );
}