import CustomerLogoStrip from "../components/CustomerLogoStrip";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import DashboardPreview from "../components/DashboardPreview";
import BusinessSolutions from "../components/BusinessSolutions";
import ERPModules from "../components/ERPModules";
import IndustrySolutions from "../components/IndustrySolutions";
import WhyChooseUs from "../components/WhyChooseUs";
import Marketplace from "../components/Marketplace";
import AboutUs from "../components/AboutUs";
import CustomerStories from "../components/CustomerStories";
import Resources from "../components/Resources";
import DemoForm from "../components/DemoForm";
import ContactUs from "../components/ContactUs";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div
      id="top"
      className="min-h-screen bg-white text-slate-900"
    >

      <Navbar />

      <main>

        <Hero />

        <DashboardPreview />
<CustomerLogoStrip />

        <BusinessSolutions />

        <ERPModules />

        <IndustrySolutions />

        <WhyChooseUs />

        <Marketplace />

        <AboutUs />

        <CustomerStories />

        <Resources />

        <DemoForm />

        <ContactUs />

      </main>

      <Footer />

    </div>
  );
}