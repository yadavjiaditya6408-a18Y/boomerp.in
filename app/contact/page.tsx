import type { Metadata } from "next";

import Navbar from "@/components/Navbar";
import ContactUs from "@/components/ContactUs";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact Us | Boom ERP",
  description:
    "Connect with Boom ERP for product enquiries, ERP solutions, customer support and business partnership opportunities.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main>
        <ContactUs standalone />
      </main>

      <Footer />
    </>
  );
}