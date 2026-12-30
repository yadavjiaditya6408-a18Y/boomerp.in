import ProductDetails from "../../../components/ProductDetails";

import {
  BookOpen,
  CreditCard,
  Receipt,
  Landmark,
  Wallet,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "General Ledger",
    description:
      "Maintain financial transactions, account balances and accounting records.",
    icon: BookOpen,
  },
  {
    title: "Accounts Payable",
    description:
      "Manage supplier invoices, outstanding payments and payment schedules.",
    icon: CreditCard,
  },
  {
    title: "Accounts Receivable",
    description:
      "Track customer invoices, outstanding balances and received payments.",
    icon: Receipt,
  },
  {
    title: "Cash & Bank Management",
    description:
      "Monitor cash flow, bank transactions and bank reconciliation.",
    icon: Landmark,
  },
  {
    title: "Budget Management",
    description:
      "Plan business budgets and monitor expenses against financial targets.",
    icon: Wallet,
  },
  {
    title: "Financial Reporting",
    description:
      "Review balance sheets, profit and loss statements and financial reports.",
    icon: BarChart3,
  },
];

const benefits = [
  "Improve financial accuracy",
  "Simplify accounting operations",
  "Monitor business cash flow",
  "Reduce manual accounting errors",
  "Improve financial planning",
  "Support informed business decisions",
];

export default function FinanceAccountingPage() {
  return (
    <ProductDetails
      productName="Finance & Accounting"
      heading="Take Control of Your Business Finances."
      description="Simplify financial operations with an integrated accounting solution for managing transactions, payments, budgets and business financial reports."
      image="/images/hero.png"
      imageAlt="Business professionals reviewing business operations"
      features={features}
      benefits={benefits}
    />
  );
}