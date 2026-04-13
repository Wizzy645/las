import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Properties from "./components/Properties";
import Services from "./components/Services";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Team from "./components/Team";
import ConversionBanner from "./components/ConversionBanner";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

export default function App() {
  return (
    <div className="bg-[#08080f] min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <Properties />
      <Services />
      <About />
      <Testimonials />
      <Team />
      <ConversionBanner />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
