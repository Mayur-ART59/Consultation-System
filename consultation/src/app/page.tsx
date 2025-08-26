import Navbar from "./pages/Navbar";
import Hero from "./pages/Hero";
import Features from "./pages/Features";
import CTASection from "./pages/CTASection";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <CTASection />
    </main>
  );
}
