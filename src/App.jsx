import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsBar from "./components/StatsBar";
import Product from "./components/Product";
import Benefits from "./components/Benefits";
import HowToApply from "./components/HowToApply";
import Aliado from "./components/Aliado";
import WhyAgroLink from "./components/WhyAgroLink";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <StatsBar />
      <Product />
      <Benefits />
      <HowToApply />
      <Aliado />
      <WhyAgroLink />
      <Contact />
      <Footer />
    </>
  );
}
