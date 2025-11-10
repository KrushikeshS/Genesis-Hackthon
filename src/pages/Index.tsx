import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Sponsors } from "@/components/Sponsors";
import { Countdown } from "@/components/Countdown";
import { Footer } from "@/components/Footer";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <About />
      <Sponsors />
      <Countdown />
      <Footer />
    </div>
  );
};

export default Index;
